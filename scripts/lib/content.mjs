// Reads course and lesson files from content/ and renders them to what Ghost stores.
// No network access here, so it is shared by the sync, the dry run and the local preview.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, basename, relative, sep } from 'node:path';
import { createHash } from 'node:crypto';
import { Marked } from 'marked';
import YAML from 'yaml';

export const CONTENT_DIR = 'content';
// content/pages/*.md: standalone Ghost pages (about, privacy …), not courses.
export const PAGES_DIR = 'pages';
// content/posts/*.md: news posts (shown under "Siste nytt" on the front page).
export const POSTS_DIR = 'posts';
// Bump when the rendering below changes in a way that should re-sync everything.
export const RENDER_VERSION = 1;
// Editorial statuses (same as the kursplan tracker). Only these are sent to Ghost.
export const STATUSES = ['idea', 'outlined', 'drafting', 'review', 'published'];
export const SYNC_STATUSES = ['drafting', 'review', 'published'];
const LEVELS = ['1', '2', '3', 'workshop'];

const marked = new Marked({ gfm: true, breaks: false });

export function parseFile(path) {
  const raw = readFileSync(path, 'utf8').replace(/\r\n/g, '\n');
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(raw);
  if (!m) throw new Error(`${path}: missing YAML frontmatter (start the file with ---)`);
  const data = YAML.parse(m[1]) || {};
  return { data, body: m[2] };
}

// Split a lesson body into slides at lines that are exactly "---" (outside code fences).
export function splitSlides(body) {
  const slides = [[]];
  let fence = false;
  for (const line of body.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    if (!fence && /^---\s*$/.test(line)) { slides.push([]); continue; }
    slides[slides.length - 1].push(line);
  }
  return slides.map((l) => l.join('\n').trim()).filter(Boolean);
}

// Markdown (with raw HTML allowed) to HTML, plus a few Cyberskolen shorthands:
//   :::notes ... :::      -> <aside class="cs-notes"> ("Les mer" panel)
//   ==word==              -> <span class="cs-mark">word</span> (highlighted word in a heading)
//   ![alt](src) alone     -> <figure>, with class "piggen" when the image is a Piggen pose
export function renderMarkdown(md) {
  const pre = md
    .replace(/^:::\s*notes\s*$/gm, '\n<aside class="cs-notes">\n')
    .replace(/^:::\s*$/gm, '\n</aside>\n');
  let html = marked.parse(pre);
  html = html.replace(/==(\S|\S[^=\n<>]*?\S)==/g, '<span class="cs-mark">$1</span>');
  html = html.replace(/<p>\s*(<img [^>]*>)\s*<\/p>/g, (_, img) => {
    const cls = /\/piggen\//.test(img) ? ' class="piggen"' : '';
    return `<figure${cls}>${img}</figure>`;
  });
  return html.trim();
}

function pad(n) { return String(n).padStart(2, '0'); }
function hash(obj) { return createHash('sha256').update(JSON.stringify(obj)).digest('hex').slice(0, 16); }

// Ghost Lexical document: one HTML card per slide, a divider card between slides.
export function toLexical(blocks) {
  const children = [];
  blocks.forEach((html, i) => {
    if (i > 0) children.push({ type: 'horizontalrule', version: 1 });
    children.push({ type: 'html', version: 1, html });
  });
  // Ghost rejects a document whose root has no children (Lexical error #38), e.g. a course
  // page with no intro and no goals. Use one empty paragraph instead.
  if (!children.length) children.push({ type: 'paragraph', version: 1, children: [], direction: null, format: '', indent: 0 });
  return JSON.stringify({ root: { children, direction: null, format: '', indent: 0, type: 'root', version: 1 } });
}

export function loadCourses(root = CONTENT_DIR) {
  const courses = new Map();
  if (!existsSync(root)) return courses;
  for (const dir of readdirSync(root).sort()) {
    const full = join(root, dir);
    if (dir === PAGES_DIR || dir === POSTS_DIR || dir.startsWith('_') || dir.startsWith('.') || !statSync(full).isDirectory()) continue;
    const coursePath = join(full, 'course.md');
    if (!existsSync(coursePath)) throw new Error(`${full}: missing course.md`);
    const { data, body } = parseFile(coursePath);
    const slug = data.slug || dir;
    const level = String(data.level ?? '');
    const errors = [];
    if (!data.title) errors.push('title is required');
    if (!LEVELS.includes(level)) errors.push(`level must be one of ${LEVELS.join(', ')}`);
    if (data.difficulty != null && ![1, 2, 3].includes(Number(data.difficulty))) errors.push('difficulty must be 1, 2 or 3');
    if (slug !== dir) errors.push(`slug "${slug}" must match the folder name "${dir}"`);
    if (errors.length) throw new Error(`${coursePath}: ${errors.join('; ')}`);
    courses.set(slug, { slug, dir: full, path: coursePath, data, body, level, lessons: [] });
  }
  for (const course of courses.values()) {
    for (const f of readdirSync(course.dir).sort()) {
      if (!f.endsWith('.md') || f === 'course.md' || f.startsWith('_')) continue;
      course.lessons.push(loadLesson(join(course.dir, f), course));
    }
    const seen = new Map();
    for (const l of course.lessons) {
      if (seen.has(l.order)) throw new Error(`${l.path}: order ${l.order} is also used by ${seen.get(l.order)}`);
      seen.set(l.order, l.path);
    }
  }
  return courses;
}

function loadLesson(path, course) {
  const { data, body } = parseFile(path);
  const m = /^(\d+)-(.+)\.md$/.exec(basename(path));
  const order = Number(data.order ?? (m && m[1]));
  const slug = data.slug || (m ? m[2] : basename(path, '.md'));
  const status = data.status || 'idea';
  const errors = [];
  if (!data.title) errors.push('title is required');
  if (!Number.isInteger(order) || order < 1) errors.push('order must be a whole number (or start the file name with it, like 03-name.md)');
  if (!STATUSES.includes(status)) errors.push(`status must be one of ${STATUSES.join(', ')}`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) errors.push(`slug "${slug}" may only use a-z, 0-9 and dashes`);
  if (errors.length) throw new Error(`${path}: ${errors.join('; ')}`);
  return { kind: 'lesson', path, data, body, order, slug, status, course };
}

export function renderLesson(lesson) {
  const { data, course } = lesson;
  const slides = splitSlides(lesson.body).map(renderMarkdown);
  const minutes = data.minutes ? ` · ca. ${data.minutes} min` : '';
  const payload = {
    title: data.title,
    slug: lesson.slug,
    custom_excerpt: (data.excerpt || `${slides.length} lysbilder${minutes}`).slice(0, 300),
    custom_template: 'custom-lesson',
    tags: [
      { name: course.data.title, slug: course.slug },
      { name: '#lesson' },
      { name: `#order-${pad(lesson.order)}` },
    ],
    lexical: toLexical(slides),
  };
  if (data.image) payload.feature_image = data.image;
  const out = withHash(payload, slides.length);
  // Workshop steps are for (free) members. Only set when the post is created, so a step
  // made public by hand in Ghost stays public. Not part of the hash.
  if (course.level === 'workshop') out.createOnly = { visibility: 'members' };
  return out;
}

export function loadPages(root = CONTENT_DIR) {
  const dir = join(root, PAGES_DIR);
  if (!existsSync(dir)) return [];
  return readdirSync(dir).sort().filter((f) => f.endsWith('.md') && !f.startsWith('_')).map((f) => {
    const path = join(dir, f);
    const { data, body } = parseFile(path);
    const slug = data.slug || basename(f, '.md');
    if (!data.title) throw new Error(`${path}: title is required`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw new Error(`${path}: slug "${slug}" may only use a-z, 0-9 and dashes`);
    return { kind: 'page', path, data, body, slug };
  });
}

export function renderPage(page) {
  const { data } = page;
  const html = renderMarkdown(page.body || '');
  const payload = {
    title: data.title,
    slug: page.slug,
    custom_excerpt: String(data.excerpt || '').slice(0, 300),
    custom_template: data.template ? `custom-${String(data.template).replace(/^custom-/, '')}` : null,
    tags: [{ name: '#page' }],
    lexical: toLexical(html ? [html] : []),
  };
  if (data.image) payload.feature_image = data.image;
  return withHash(payload, 1);
}

// News posts. Front matter: title, excerpt, tags (public tag names, first one is shown above the
// title), image (+ image_alt), and `publish: true` to let the sync publish it (see sync.mjs).
export function loadPosts(root = CONTENT_DIR) {
  const dir = join(root, POSTS_DIR);
  if (!existsSync(dir)) return [];
  return readdirSync(dir).sort().filter((f) => f.endsWith('.md') && !f.startsWith('_')).map((f) => {
    const path = join(dir, f);
    const { data, body } = parseFile(path);
    const slug = data.slug || basename(f, '.md');
    const errors = [];
    if (!data.title) errors.push('title is required');
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) errors.push(`slug "${slug}" may only use a-z, 0-9 and dashes`);
    if (data.publish != null && typeof data.publish !== 'boolean') errors.push('publish must be true or false');
    if (data.tags != null && !Array.isArray(data.tags)) errors.push('tags must be a list');
    if (errors.length) throw new Error(`${path}: ${errors.join('; ')}`);
    return { kind: 'post', path, data, body, slug, publish: data.publish === true };
  });
}

export function renderPost(post) {
  const { data } = post;
  const html = renderMarkdown(post.body || '');
  const payload = {
    title: data.title,
    slug: post.slug,
    custom_excerpt: String(data.excerpt || '').slice(0, 300),
    tags: (data.tags || ['Nytt']).map((name) => ({ name: String(name) })),
    lexical: toLexical(html ? [html] : []),
  };
  if (data.image) payload.feature_image = data.image;
  if (data.image_alt) payload.feature_image_alt = String(data.image_alt).slice(0, 191);
  // `publish` is not part of the payload or the hash: it only decides the status on create, or
  // moves a draft to published. The sync never unpublishes.
  return { ...withHash(payload, 1), publish: post.publish };
}

export function renderCourse(course) {
  const { data } = course;
  let html = renderMarkdown(course.body || '');
  if (Array.isArray(data.goals) && data.goals.length) {
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    html += `\n<h2>${course.level === 'workshop' ? 'Dette gjør du' : 'Dette lærer du'}</h2>\n<ul class="learn">\n${data.goals.map((g) => `<li>${esc(g)}</li>`).join('\n')}\n</ul>`;
  }
  html += '\n' + coursePlanHtml(course);
  const payload = {
    title: data.title,
    slug: course.slug,
    custom_excerpt: String(data.summary || '').slice(0, 300),
    custom_template: 'custom-course',
    tags: [
      { name: data.title, slug: course.slug },
      { name: '#course' },
      { name: `#level-${course.level}` },
      ...(data.difficulty != null ? [{ name: `#difficulty-${Number(data.difficulty)}` }] : []),
      { name: `#order-${pad(Number(data.order) || 99)}` },
      ...courseStatsTags(course),
    ],
    lexical: toLexical(html.trim() ? [html.trim()] : []),
  };
  if (data.image) payload.feature_image = data.image;
  return withHash(payload, 1);
}

// The course plan: every lesson file in order, planned ones too, with time and first goal.
// The course template turns it into the lesson list; lessons not ready yet show as "Kommer".
export function coursePlanHtml(course) {
  const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const items = [...course.lessons].sort((a, b) => a.order - b.order).map((l) => {
    const goal = Array.isArray(l.data.goals) && l.data.goals.length ? String(l.data.goals[0]) : '';
    const learn = goal ? `Du lærer å ${goal.charAt(0).toLowerCase()}${goal.slice(1)}` : '';
    const ready = SYNC_STATUSES.includes(l.status) ? '1' : '0';
    return `<li data-slug="${esc(l.slug)}" data-minutes="${Number(l.data.minutes) || 0}" data-ready="${ready}"><b>${esc(l.data.title)}</b>${learn ? ` <span>${esc(learn)}</span>` : ''}</li>`;
  });
  return items.length ? `<ol class="cs-plan" data-plan>\n${items.join('\n')}\n</ol>` : '';
}

// Internal tags the front page reads (Ghost can't count draft lessons from the theme):
//   #lessons-NN   every lesson file in the course, planned ones too
//   #minutes-NNNN the sum of the lessons' `minutes`
//   #coming       no lesson is ready yet (none with status drafting, review or published)
export function courseStatsTags(course) {
  const lessons = course.lessons;
  const minutes = lessons.reduce((sum, l) => sum + (Number(l.data.minutes) || 0), 0);
  const tags = [{ name: `#lessons-${pad(lessons.length)}` }];
  if (minutes) tags.push({ name: `#minutes-${String(minutes).padStart(4, '0')}` });
  if (!lessons.some((l) => SYNC_STATUSES.includes(l.status))) tags.push({ name: '#coming' });
  return tags;
}

function withHash(payload, slides) {
  const h = hash({ v: RENDER_VERSION, payload });
  return { payload: { ...payload, codeinjection_foot: `<!-- cyberskolen-sync ${h} -->` }, hash: h, slides };
}

export function readHash(codeinjection) {
  const m = /cyberskolen-sync ([0-9a-f]{16})/.exec(codeinjection || '');
  return m ? m[1] : null;
}

// Map file paths (e.g. from git diff) to sync targets. Unknown paths are ignored.
export function targetsFor(courses, files, pages = [], posts = []) {
  const byPath = new Map();
  for (const p of pages) byPath.set(norm(p.path), { kind: 'page', page: p });
  for (const p of posts) byPath.set(norm(p.path), { kind: 'post', post: p });
  for (const c of courses.values()) {
    byPath.set(norm(c.path), { kind: 'course', course: c });
    for (const l of c.lessons) byPath.set(norm(l.path), { kind: 'lesson', lesson: l });
  }
  const targets = [], missing = [], courseTargets = new Map();
  // A lesson added, changed or deleted also changes its course's lesson count and time,
  // so the course page is checked too (the hash check skips it if nothing differs).
  const addCourse = (c) => { if (c && !courseTargets.has(c.slug)) courseTargets.set(c.slug, { kind: 'course', course: c }); };
  for (const f of files) {
    const t = byPath.get(norm(f));
    if (t?.kind === 'course') addCourse(t.course);
    else if (t) { targets.push(t); if (t.kind === 'lesson') addCourse(t.lesson.course); }
    else if (norm(f).startsWith(CONTENT_DIR + '/') && f.endsWith('.md') && !existsSync(f)) {
      missing.push(f);
      addCourse(courses.get(norm(f).split('/')[1]));
    }
  }
  return { targets: [...courseTargets.values(), ...targets], missing };
}

export function allTargets(courses, pages = [], posts = []) {
  const out = [...pages.map((p) => ({ kind: 'page', page: p })), ...posts.map((p) => ({ kind: 'post', post: p }))];
  for (const c of courses.values()) {
    out.push({ kind: 'course', course: c });
    for (const l of c.lessons) out.push({ kind: 'lesson', lesson: l });
  }
  return out;
}

function norm(p) { return relative('.', p).split(sep).join('/'); }
