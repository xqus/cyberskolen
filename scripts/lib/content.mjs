// Reads course and lesson files from content/ and renders them to what Ghost stores.
// No network access here, so it is shared by the sync, the dry run and the local preview.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, basename, relative, sep } from 'node:path';
import { createHash } from 'node:crypto';
import { Marked } from 'marked';
import YAML from 'yaml';
import { SHARE_VERSION } from './share.mjs';

export const CONTENT_DIR = 'content';
// content/pages/*.md: standalone Ghost pages (about, privacy …), not courses.
export const PAGES_DIR = 'pages';
// content/posts/*.md: news posts (shown under "Siste nytt" on the front page).
export const POSTS_DIR = 'posts';
// Bump when the rendering below changes in a way that should re-sync everything.
export const RENDER_VERSION = 2;
// Sharing pictures (og_image / twitter_image) are made from each item's own picture by the sync
// itself (sharePicture below, rendered by lib/share.mjs), so new lessons, pages and posts get one
// with no extra step.
const LEVEL_COLOR = { 1: '#3DDC97', 2: '#A894FF', 3: '#FFC857', workshop: '#FF7AC6' };
const SHARE_DEFAULT = { page: 'theme/assets/img/posts/velkommen-til-cyberskolen/piggen-vinker.svg', post: 'theme/assets/img/scenes/news.svg' };
const SITE = 'Cyberskolen';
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
  const ws = course.level === 'workshop';
  const ordered = [...course.lessons].sort((a, b) => a.order - b.order);
  const pos = ordered.indexOf(lesson) + 1;
  const where = `${ws ? 'Steg' : 'Leksjon'} ${pos} av ${ordered.length} i ${ws ? 'workshopen' : 'kurset'} ${course.data.title}`;
  const goals = Array.isArray(data.goals) ? data.goals.map(String) : [];
  const learn = goals.length ? `Du ${ws ? 'skal' : 'lærer å'} ${lowerFirst(goals[0])}${goals[1] ? ` og ${lowerFirst(goals[1])}` : ''}.` : '';
  const learn1 = goals.length ? `Du ${ws ? 'skal' : 'lærer å'} ${lowerFirst(goals[0])}.` : '';
  const tail = `${where}. Gratis${ws ? ' for medlemmer' : ''}${data.minutes ? `, ca. ${data.minutes} min` : ''}.`;
  let desc = [learn, learn1, data.excerpt].filter(Boolean).map((l) => `${l} ${tail}`).find((d) => d.length <= 160);
  if (!desc && learn1 && `${learn1} ${where}.`.length <= 160) desc = `${learn1} ${where}.`;
  if (!desc && learn1) {
    // A long goal: cut it at a word so the whole description still fits.
    const room = 160 - tail.length - 2;
    desc = `${learn1.slice(0, room).replace(/[\s,;:]+\S*$/, '')} … ${tail}`;
  }
  desc = desc || tail;
  Object.assign(payload, seoFields(`${data.title} – ${course.data.title}`, desc));
  const ogCard = sharePicture(`lesson-${course.slug}-${lesson.slug}`, [localImage(data.image), firstPicture(lesson.body, true), courseCover(course)], LEVEL_COLOR[course.level]);
  const images = { og_image: ogCard, feature_image: data.image ? null : ogCard };
  if (data.image) payload.feature_image = data.image;
  else payload.feature_image_alt = `Delingsbilde for «${data.title}», ${ws ? 'steg' : 'leksjon'} ${pos} i ${course.data.title}`.slice(0, 191);
  const out = withHash(payload, slides.length, images);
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
    ...seoFields(data.title, String(data.excerpt || '')),
  };
  const ogCard = sharePicture(`page-${page.slug}`, [localImage(data.image), firstPicture(page.body), SHARE_DEFAULT.page], LEVEL_COLOR[1]);
  const images = { og_image: ogCard, feature_image: localImage(data.image) || (data.image ? null : ogCard) };
  if (data.image && !images.feature_image) payload.feature_image = data.image;
  payload.feature_image_alt = String(data.image_alt || `Delingsbilde for «${data.title}»`).slice(0, 191);
  return withHash(payload, 1, images);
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
    ...seoFields(data.title, String(data.excerpt || '')),
  };
  const ogCard = sharePicture(`post-${post.slug}`, [localImage(data.image), firstPicture(post.body), SHARE_DEFAULT.post], LEVEL_COLOR[1]);
  const images = { og_image: ogCard, feature_image: localImage(data.image) || (data.image ? null : ogCard) };
  if (data.image && !images.feature_image) payload.feature_image = data.image;
  if (data.image_alt) payload.feature_image_alt = String(data.image_alt).slice(0, 191);
  // `publish` is not part of the payload or the hash: it only decides the status on create, or
  // moves a draft to published. The sync never unpublishes.
  return { ...withHash(payload, 1, images), publish: post.publish };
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
  const ws = course.level === 'workshop';
  const n = course.lessons.length;
  const minutes = course.lessons.reduce((sum, l) => sum + (Number(l.data.minutes) || 0), 0);
  const summary = String(data.summary || '').replace(/^Nivå \d\.\s*/, '');
  const facts = `${ws ? 'Gratis workshop' : `Gratis kurs på nivå ${course.level}`}: ${n} ${ws ? 'steg' : n === 1 ? 'leksjon' : 'leksjoner'}${minutes ? `, ${hoursText(minutes)}` : ''}.`;
  const desc = `${summary} ${facts}`.length <= 160 ? `${summary} ${facts}` : summary;
  Object.assign(payload, seoFields(`${data.title} – gratis ${ws ? 'workshop' : 'kurs'}`, desc));
  // The cover drawn for the course is its feature image (the course cards show it); the card
  // with the title on it is for sharing.
  const cover = join('theme/assets/img/courses', `${course.slug}.svg`);
  const images = {
    og_image: sharePicture(`course-${course.slug}`, [localImage(data.image), courseCover(course), SHARE_DEFAULT.page], LEVEL_COLOR[course.level]),
    feature_image: localImage(data.image) || (data.image ? null : existsSync(cover) ? cover : null),
  };
  if (data.image && !images.feature_image) payload.feature_image = data.image;
  if (images.feature_image) payload.feature_image_alt = String(data.image_alt || coverAlt(images.feature_image) || data.title).slice(0, 191);
  return withHash(payload, 1, images);
}

// ---- SEO and sharing ----

function lowerFirst(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
function hoursText(min) {
  if (min < 60) return `ca. ${min} min`;
  return `ca. ${String(Math.round(min / 30) / 2).replace('.', ',')} timer`;
}

// meta_title is the <title> (with " | Cyberskolen" when it still fits in 60 characters, which is
// what search results show); og/twitter titles leave the site name out, since the card shows it.
export function seoFields(title, description) {
  const t = String(title);
  const d = String(description || '').slice(0, 300);
  const full = `${t} | ${SITE}`;
  return {
    meta_title: (full.length <= 60 && !t.includes(SITE) ? full : t).slice(0, 300),
    meta_description: d || null,
    og_title: t.slice(0, 300),
    og_description: d || null,
    twitter_title: t.slice(0, 300),
    twitter_description: d || null,
  };
}

// The sharing picture for an item: the first of `candidates` (repo paths) that exists.
// Returns { name, src, color }; the sync renders it to a 1200 × 630 JPEG (lib/share.mjs).
export function sharePicture(name, candidates, color) {
  const src = candidates.find((f) => f && existsSync(f));
  return src ? { name, src, color } : null;
}

// The first picture from the theme in a body (`/assets/img/….svg|png|webp`). For lessons only
// the lesson illustrations count, not Piggen poses.
function firstPicture(body, lessonsOnly = false) {
  const re = lessonsOnly ? /\/assets\/img\/(lessons\/[^"')\s]+\.(?:svg|png|webp|jpe?g))/ : /\/assets\/img\/([^"')\s]+\.(?:svg|png|webp|jpe?g))/;
  const m = re.exec(body || '');
  return m ? join('theme/assets/img', m[1]) : null;
}

function courseCover(course) {
  const f = join('theme/assets/img/courses', `${course.slug}.svg`);
  return existsSync(f) ? f : join('theme/assets/img/courses', course.level === 'workshop' ? 'workshop.svg' : 'grunnleggende.svg');
}

// `image: /assets/img/…` in front matter points at a picture in the theme: upload that file.
function localImage(src) {
  if (!src || !String(src).startsWith('/assets/')) return null;
  const f = join('theme', String(src));
  return existsSync(f) ? f : null;
}

function coverAlt(file) {
  if (!file.endsWith('.svg')) return '';
  const m = /aria-label="([^"]+)"/.exec(readFileSync(file, 'utf8').slice(0, 2000));
  return m ? m[1] : '';
}

// Ghost file name for an uploaded picture: <name>-<content hash>.<ext>. The hash in the name lets
// the sync see that Ghost already has this exact picture, so it is uploaded only once.
// A sharing picture ({ name, src, color }) is named after its source picture and SHARE_VERSION,
// so it is only drawn and uploaded again when the picture behind it changes.
export function uploadName(file) {
  if (typeof file === 'object') {
    const h = createHash('sha256').update(`${SHARE_VERSION}|${file.color}|`).update(readFileSync(file.src)).digest('hex').slice(0, 10);
    return `${file.name}-${h}.jpg`;
  }
  const h = createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 10);
  const base = basename(file).replace(/\.[^.]+$/, '');
  const ext = file.slice(file.lastIndexOf('.') + 1).toLowerCase();
  return `${base}-${h}.${ext}`;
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

// images: { field: local file } to upload and attach (og_image is also used as twitter_image).
// Their content goes into the hash, so a new picture is sent even when the text is the same.
function withHash(payload, slides, images = {}) {
  const imgs = Object.fromEntries(Object.entries(images).filter(([, f]) => f));
  const h = hash({ v: RENDER_VERSION, payload, images: Object.fromEntries(Object.entries(imgs).map(([k, f]) => [k, uploadName(f)])) });
  return { payload: { ...payload, codeinjection_foot: `<!-- cyberskolen-sync ${h} -->` }, hash: h, slides, images: imgs };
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
  // A changed course cover re-sends its course page (the hash check skips it otherwise).
  for (const c of courses.values()) byPath.set(`theme/assets/img/courses/${c.slug}.svg`, { kind: 'course', course: c });
  const targets = [], missing = [], courseTargets = new Map(), seenKeys = new Set();
  // A lesson added, changed or deleted also changes its course's lesson count and time,
  // so the course page is checked too (the hash check skips it if nothing differs).
  const addCourse = (c) => { if (c && !courseTargets.has(c.slug)) courseTargets.set(c.slug, { kind: 'course', course: c }); };
  for (const f of files) {
    const t = byPath.get(norm(f));
    if (t?.kind === 'course') addCourse(t.course);
    else if (t) {
      const key = t.kind === 'lesson' ? t.lesson.path : (t.page || t.post).path;
      if (!seenKeys.has(key)) { seenKeys.add(key); targets.push(t); }
      if (t.kind === 'lesson') addCourse(t.lesson.course);
    }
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
