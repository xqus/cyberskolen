#!/usr/bin/env node
// Sync course pages and lessons from content/ to Ghost.
//
//   node scripts/sync.mjs --files-from changed.txt   only the files listed (one path per line, e.g. from git diff)
//   node scripts/sync.mjs --all                      every course and lesson (unchanged ones are still skipped)
//   --dry-run          show what would happen, change nothing
//   --offline          with --dry-run: only parse and render, no Ghost calls (no secrets needed)
//   --update-published also update posts/pages that are already published in Ghost
//
// Rules:
//   * New posts and pages are created as drafts. The one exception is a news post in content/posts/
//     with `publish: true`: it is created as published, or moved from draft to published. Ghost
//     does not e-mail it (no newsletter is passed). Nothing is ever unpublished.
//   * Each synced item carries a content hash (in its code injection footer). If the hash in
//     Ghost matches the repo, the item is skipped, so only real changes are sent.
//   * Items already published in Ghost are left alone unless --update-published is given.
//   * Lessons are only synced once their status is drafting, review or published.
//   * Deleted files are reported, never deleted in Ghost.
//   * Pictures are uploaded to Ghost and attached as feature_image / og_image / twitter_image:
//     the sharing picture (made here from the item's own picture, see lib/share.mjs), the course
//     cover, a local `image:`. The upload's file name holds
//     the picture's hash, so a picture Ghost already has is reused, not uploaded again.
import { readFileSync, appendFileSync } from 'node:fs';
import {
  loadCourses, loadPages, loadPosts, renderLesson, renderCourse, renderPage, renderPost, readHash, targetsFor, allTargets, uploadName, SYNC_STATUSES,
} from './lib/content.mjs';
import { GhostAdmin } from './lib/ghost.mjs';
import { openRenderer } from './lib/share.mjs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name) => { const i = args.indexOf(name); return i > -1 ? args[i + 1] : undefined; };

const dryRun = flag('--dry-run');
const offline = flag('--offline');
const updatePublished = flag('--update-published');
const filesFrom = opt('--files-from');
if (!flag('--all') && !filesFrom) {
  console.error('Pass --all or --files-from <file>.');
  process.exit(2);
}
if (offline && !dryRun) { console.error('--offline only works with --dry-run.'); process.exit(2); }

const summary = [];
const log = (state, what, note = '') => {
  summary.push({ state, what, note });
  console.log(`${state.padEnd(10)} ${what}${note ? `  (${note})` : ''}`);
};

async function main() {
  const courses = loadCourses();
  const pages = loadPages();
  const posts = loadPosts();
  let targets;
  if (filesFrom) {
    const files = readFileSync(filesFrom, 'utf8').split('\n').map((s) => s.trim()).filter(Boolean);
    const r = targetsFor(courses, files, pages, posts);
    targets = r.targets;
    for (const f of r.missing) log('removed', f, 'file deleted in the repo; delete or unpublish it in Ghost by hand if needed');
  } else {
    targets = allTargets(courses, pages, posts);
  }

  // Render everything first so a broken file fails before anything is sent.
  const jobs = { pages: [], posts: [] };
  for (const t of targets) {
    if (t.kind === 'page') {
      jobs.pages.push({ label: t.page.path, ...renderPage(t.page) });
    } else if (t.kind === 'post') {
      jobs.posts.push({ label: t.post.path, news: true, ...renderPost(t.post) });
    } else if (t.kind === 'course') {
      jobs.pages.push({ label: `${t.course.path}`, ...renderCourse(t.course) });
    } else {
      const l = t.lesson;
      if (!SYNC_STATUSES.includes(l.status)) { log('not ready', l.path, `status ${l.status}; syncs from drafting`); continue; }
      jobs.posts.push({ label: l.path, ...renderLesson(l) });
    }
  }

  if (offline) {
    for (const [res, list] of Object.entries(jobs)) {
      for (const j of list) log('ok', j.label, res === 'pages' ? `page → /${j.payload.slug}/` : j.news ? `post → /${j.payload.slug}/${j.publish ? ' (publish)' : ''}` : `${j.slides} slides → /${j.payload.tags[0].slug}/${j.payload.slug}/`);
    }
    return finish();
  }

  const ghost = new GhostAdmin(process.env.GHOST_ADMIN_API_URL, process.env.GHOST_ADMIN_API_KEY);
  const TYPES = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', svg: 'image/svg+xml', webp: 'image/webp' };
  const uploaded = new Map();
  const shareDir = join(tmpdir(), 'cyberskolen-share');
  let renderer = null; // opened on the first sharing picture that Ghost doesn't have yet
  // Turn j.images (field -> local file) into Ghost URLs on the payload, uploading only new pictures.
  async function withImages(j, cur) {
    const out = { ...j.payload };
    for (const [field, file] of Object.entries(j.images || {})) {
      const name = uploadName(file);
      const stem = name.replace(/\.[^.]+$/, '');
      const have = [cur?.[field], cur?.twitter_image, cur?.og_image, cur?.feature_image].find((u) => u && u.includes(stem));
      let url = have || uploaded.get(name);
      if (!url) {
        if (dryRun) url = `(upload ${name})`;
        else {
          let path = file;
          if (typeof file === 'object') {
            renderer ||= await openRenderer();
            path = await renderer.render({ ...file, name: name.replace(/\.jpg$/, '') }, shareDir);
          }
          url = await ghost.uploadImage(readFileSync(path), name, TYPES[name.split('.').pop()] || 'application/octet-stream');
          uploaded.set(name, url);
        }
      }
      out[field] = url;
      if (field === 'og_image') out.twitter_image = url;
    }
    return out;
  }
  for (const [resource, list] of Object.entries(jobs)) {
    if (!list.length) continue;
    const existing = await ghost.findBySlugs(resource, list.map((j) => j.payload.slug));
    for (const j of list) {
      const cur = existing.get(j.payload.slug);
      const kind = resource === 'pages' ? 'page' : j.news ? 'post' : 'lesson';
      if (!cur) {
        const status = j.publish ? 'published' : 'draft';
        const doc = await withImages(j, null);
        if (!dryRun) await ghost.create(resource, { ...doc, ...(j.createOnly || {}), status });
        log(dryRun ? 'would add' : 'added', j.label, `new ${kind} ${status === 'published' ? 'published' : 'draft'} /${j.payload.slug}/${j.createOnly?.visibility ? ` (${j.createOnly.visibility} only)` : ''}`);
      } else if (j.publish && cur.status === 'draft') {
        // A news post marked `publish: true` that is still a draft in Ghost: send it and publish it.
        const doc = await withImages(j, cur);
        if (!dryRun) await ghost.update(resource, cur.id, { ...doc, status: 'published', updated_at: cur.updated_at });
        log(dryRun ? 'would publish' : 'published', j.label, `post /${j.payload.slug}/`);
      } else if (readHash(cur.codeinjection_foot) === j.hash) {
        log('unchanged', j.label);
      } else if (cur.status !== 'draft' && !updatePublished) {
        log('held', j.label, `${kind} is ${cur.status} in Ghost; run the workflow with "update published" to push the change`);
      } else {
        // Never send status, so a published item stays published and a draft stays a draft.
        const doc = await withImages(j, cur);
        if (!dryRun) await ghost.update(resource, cur.id, { ...doc, updated_at: cur.updated_at });
        log(dryRun ? 'would edit' : 'updated', j.label, `${cur.status} /${j.payload.slug}/`);
      }
    }
  }
  if (renderer) await renderer.close();
  return finish();
}

function finish() {
  const counts = summary.reduce((a, s) => ((a[s.state] = (a[s.state] || 0) + 1), a), {});
  console.log('\n' + (Object.entries(counts).map(([k, v]) => `${v} ${k}`).join(', ') || 'Nothing to sync.'));
  if (process.env.GITHUB_STEP_SUMMARY) {
    const rows = summary.map((s) => `| ${s.state} | \`${s.what}\` | ${s.note} |`).join('\n');
    appendFileSync(process.env.GITHUB_STEP_SUMMARY,
      `## Ghost sync${dryRun ? ' (dry run)' : ''}\n\n${rows ? `| Result | File | Note |\n|---|---|---|\n${rows}\n` : 'Nothing to sync.\n'}`);
  }
}

main().catch((e) => { console.error(`\nSync failed: ${e.message}`); process.exit(1); });
