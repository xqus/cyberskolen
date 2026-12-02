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
//   * New posts and pages are always created as drafts. The sync never publishes anything.
//   * Each synced item carries a content hash (in its code injection footer). If the hash in
//     Ghost matches the repo, the item is skipped, so only real changes are sent.
//   * Items already published in Ghost are left alone unless --update-published is given.
//   * Lessons are only synced once their status is drafting, review or published.
//   * Deleted files are reported, never deleted in Ghost.
import { readFileSync, appendFileSync } from 'node:fs';
import {
  loadCourses, loadPages, renderLesson, renderCourse, renderPage, readHash, targetsFor, allTargets, SYNC_STATUSES,
} from './lib/content.mjs';
import { GhostAdmin } from './lib/ghost.mjs';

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
  let targets;
  if (filesFrom) {
    const files = readFileSync(filesFrom, 'utf8').split('\n').map((s) => s.trim()).filter(Boolean);
    const r = targetsFor(courses, files, pages);
    targets = r.targets;
    for (const f of r.missing) log('removed', f, 'file deleted in the repo; delete or unpublish it in Ghost by hand if needed');
  } else {
    targets = allTargets(courses, pages);
  }

  // Render everything first so a broken file fails before anything is sent.
  const jobs = { pages: [], posts: [] };
  for (const t of targets) {
    if (t.kind === 'page') {
      jobs.pages.push({ label: t.page.path, ...renderPage(t.page) });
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
      for (const j of list) log('ok', j.label, res === 'pages' ? `page → /${j.payload.slug}/` : `${j.slides} slides → /${j.payload.tags[0].slug}/${j.payload.slug}/`);
    }
    return finish();
  }

  const ghost = new GhostAdmin(process.env.GHOST_ADMIN_API_URL, process.env.GHOST_ADMIN_API_KEY);
  for (const [resource, list] of Object.entries(jobs)) {
    if (!list.length) continue;
    const existing = await ghost.findBySlugs(resource, list.map((j) => j.payload.slug));
    for (const j of list) {
      const cur = existing.get(j.payload.slug);
      const kind = resource === 'pages' ? 'page' : 'lesson';
      if (!cur) {
        if (!dryRun) await ghost.create(resource, { ...j.payload, ...(j.createOnly || {}), status: 'draft' });
        log(dryRun ? 'would add' : 'added', j.label, `new ${kind} draft /${j.payload.slug}/${j.createOnly?.visibility ? ` (${j.createOnly.visibility} only)` : ''}`);
      } else if (readHash(cur.codeinjection_foot) === j.hash) {
        log('unchanged', j.label);
      } else if (cur.status !== 'draft' && !updatePublished) {
        log('held', j.label, `${kind} is ${cur.status} in Ghost; run the workflow with "update published" to push the change`);
      } else {
        // Never send status, so a published item stays published and a draft stays a draft.
        if (!dryRun) await ghost.update(resource, cur.id, { ...j.payload, updated_at: cur.updated_at });
        log(dryRun ? 'would edit' : 'updated', j.label, `${cur.status} /${j.payload.slug}/`);
      }
    }
  }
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
