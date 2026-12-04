#!/usr/bin/env node
// Local preview of every theme page without Ghost: renders the real templates in theme/ with the
// course and lesson files in content/, using small stand-ins for Ghost's helpers.
//   npm run preview:site            → preview/site/*.html (open index.html)
// It is a design aid, not a Ghost emulator: members forms do nothing and filters cover only what
// the theme uses (tag:x, tag:-x, tag:[a,b], slug:x joined with +).
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, basename, resolve, relative } from 'node:path';
import Handlebars from 'handlebars';
import { loadCourses, loadPages, loadPosts, renderCourse, renderPost, renderLesson, renderPage, splitSlides, renderMarkdown, coursePlanHtml, SYNC_STATUSES } from './lib/content.mjs';

const THEME = 'theme';
const OUT = resolve(process.argv[2] || 'preview/site');
mkdirSync(OUT, { recursive: true });
const ASSETS = relative(OUT, resolve(THEME, 'assets'));
const hb = Handlebars.create();
const safe = (s) => new hb.SafeString(s);
const read = (f) => readFileSync(join(THEME, f), 'utf8');

// ---------- data ----------
const tagOf = (t) => {
  const internal = t.name.startsWith('#');
  return { name: t.name, slug: t.slug || (internal ? 'hash-' + t.name.slice(1) : t.name).toLowerCase(), visibility: internal ? 'internal' : 'public' };
};
const courses = [...loadCourses().values()];
const pages = [], posts = [];
for (const c of courses) {
  const p = renderCourse(c).payload;
  const intro = renderMarkdown(c.body || '') + (Array.isArray(c.data.goals) && c.data.goals.length
    ? `<h2>Dette lærer du</h2><ul class="learn">${c.data.goals.map((g) => `<li>${g}</li>`).join('')}</ul>` : '');
  const tags = p.tags.map(tagOf);
  pages.push({ id: c.slug, slug: c.slug, title: p.title, url: `/${c.slug}/`, custom_excerpt: p.custom_excerpt, tags, primary_tag: tags[0], html: intro + coursePlanHtml(c), order: Number(c.data.order) || 99 });
  for (const l of c.lessons) {
    if (!SYNC_STATUSES.includes(l.status)) continue;
    const lp = renderLesson(l).payload;
    const lt = lp.tags.map(tagOf);
    const html = splitSlides(l.body).map(renderMarkdown).map((h) => `<!--kg-card-begin: html-->\n${h}\n<!--kg-card-end: html-->`).join('\n<hr>\n').replace(/(src|href)="\/assets\//g, `$1="${ASSETS}/`);
    posts.push({ id: l.slug, slug: l.slug, title: lp.title, url: `/${c.slug}/${l.slug}/`, custom_excerpt: lp.custom_excerpt, tags: lt, primary_tag: lt[0], html, published_at: '2026-12-01' });
  }
}
pages.sort((a, b) => a.order - b.order);
const about = loadPages().map((pg) => { const p = renderPage(pg).payload; return { slug: pg.slug, title: p.title, url: `/${pg.slug}/`, custom_excerpt: p.custom_excerpt, tags: [], html: renderMarkdown(pg.body || '') }; });
// News: the real posts in content/posts/, newest first, plus a stand-in so the list has more than one.
const news = loadPosts().map((pp) => {
  const p = renderPost(pp).payload;
  const html = renderMarkdown(pp.body || '').replace(/(src|href)="\/assets\//g, `$1="${ASSETS}/`);
  return { slug: pp.slug, title: p.title, url: `/${pp.slug}/`, excerpt: p.custom_excerpt, custom_excerpt: p.custom_excerpt, published_at: String(pp.data.date || '2026-12-02'), tags: p.tags.map(tagOf), html };
});
news.push({ slug: 'cyberhygiene-er-ute', title: 'Nytt kurs: Cyberhygiene er ute', url: '/cyberhygiene-er-ute/', excerpt: 'Åtte korte leksjoner om vanene som holder deg trygg hver dag: mobilen, hjemmenettet, personvern og hva du gjør når noe går galt.', custom_excerpt: 'Åtte korte leksjoner om vanene som holder deg trygg hver dag.', published_at: '2026-12-01', tags: [tagOf({ name: 'Nytt' })], html: '<p>Cyberhygiene er det andre kurset på nivå 1.</p>' });
news.forEach((n) => { n.primary_tag = n.tags[0]; });
const pkg = JSON.parse(read('package.json'));
const custom = Object.fromEntries(Object.entries(pkg.config.custom).map(([k, v]) => [k, v.default ?? '']));
const site = { url: '', title: 'Cyberskolen', locale: 'nb', description: '', navigation: null, secondary_navigation: null, members_enabled: true };

// ---------- helpers (stand-ins for Ghost's) ----------
const MONTHS = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'];
function matches(item, filter) {
  return filter.split('+').every((part) => {
    const m = /^(tag|slug):(-?)(\[[^\]]+\]|[^+]+)$/.exec(part.trim());
    if (!m) return true;
    const want = m[3].replace(/^\[|\]$/g, '').split(',');
    const have = m[1] === 'slug' ? [item.slug] : (item.tags || []).map((t) => t.slug);
    const hit = want.some((w) => have.includes(w));
    return m[2] ? !hit : hit;
  });
}
hb.registerHelper('get', function (resource, options) {
  const filter = String(options.hash.filter || '').replace(/\{\{\s*([\w./]+)\s*\}\}/g, (_, k) => this[k.replace('../', '')] ?? '');
  const pool = resource === 'pages' ? pages : posts;
  const found = pool.filter((x) => matches(x, filter)).slice(0, Number(options.hash.limit) || 15);
  if (!found.length) return options.inverse(this);
  return options.fn({ [resource]: found, pagination: { total: found.length } }, { data: options.data });
});
hb.registerHelper('foreach', function (items, options) {
  let list = Array.isArray(items) ? items : [];
  if (options.hash.visibility) list = list.filter((x) => options.hash.visibility === 'all' || x.visibility === options.hash.visibility);
  if (options.hash.limit) list = list.slice(0, Number(options.hash.limit));
  if (!list.length) return options.inverse(this);
  return list.map((x, i) => options.fn(x, { data: { ...options.data, index: i, first: i === 0, last: i === list.length - 1 } })).join('');
});
hb.registerHelper('has', function (options) {
  const want = String(options.hash.tag || '').split(',').map((s) => s.trim().toLowerCase());
  const ok = (this.tags || []).some((t) => want.includes(t.name.toLowerCase()));
  return ok ? options.fn(this) : options.inverse(this);
});
hb.registerHelper('match', function (...args) {
  const options = args.pop();
  const ok = args.length > 1 ? String(args[0]) === String(args[1]) : Boolean(args[0]);
  return ok ? options.fn(this) : options.inverse(this);
});
hb.registerHelper('plural', (n, o) => (n === 0 || n == null ? o.hash.empty : n === 1 ? o.hash.singular : o.hash.plural).replace('%', n));
hb.registerHelper('asset', (p) => `${ASSETS}/${p}`);
hb.registerHelper('img_url', (u) => u);
hb.registerHelper('date', function (...args) {
  const o = args.pop();
  const d = new Date(args[0] || this.published_at || '2026-12-02');
  return (o.hash.format || 'D. MMMM YYYY').replace('YYYY', d.getFullYear()).replace('MMMM', MONTHS[d.getMonth()]).replace('MM', String(d.getMonth() + 1).padStart(2, '0')).replace('DD', String(d.getDate()).padStart(2, '0')).replace('D', d.getDate());
});
hb.registerHelper('content', function () { return safe(this.html || ''); });
hb.registerHelper('excerpt', function () { return this.excerpt || this.custom_excerpt || ''; });
hb.registerHelper('url', function () { return this.url || '#'; });
hb.registerHelper('reading_time', () => '2 min');
hb.registerHelper('post_class', () => 'post');
hb.registerHelper('body_class', () => '');
hb.registerHelper('ghost_head', () => '');
hb.registerHelper('ghost_foot', () => '');
hb.registerHelper('meta_title', function () { return 'Cyberskolen'; });
hb.registerHelper('navigation', () => '');
// Ghost's layout blocks: a template fills {{#contentFor "x"}}, the layout prints {{{block "x"}}}.
const blocks = {};
hb.registerHelper('contentFor', function (name, options) { (blocks[name] ||= []).push(options.fn(this)); return ''; });
hb.registerHelper('block', (name) => { const v = (blocks[name] || []).join('\n'); blocks[name] = []; return safe(v); });
hb.registerHelper('is', function (ctx, options) { return options.inverse(this); });
hb.registerHelper('page_url', (n) => `#side-${n}`);
hb.registerHelper('pagination', function () { return this.pagination && this.pagination.pages > 1 ? safe(hb.partials.pagination(this.pagination)) : ''; });
for (const f of readdirSync(join(THEME, 'partials'))) hb.registerPartial(basename(f, '.hbs'), hb.compile(read(`partials/${f}`)));

// ---------- render ----------
const HEAD_FIX = '<style>:root{--font-display:"Erode","Fraunces",Georgia,serif}</style>';
function render(template, context, { member = null, storage = null, theme = '' } = {}) {
  const src = read(`${template}.hbs`);
  const data = { site, custom, member, page: { show_title_and_feature_image: true } };
  let html = hb.compile(src)(context, { data });
  if (/\{\{!<\s*default\s*\}\}/.test(src)) html = hb.compile(read('default.hbs'))({ ...context, body: html }, { data });
  html = html.replace('</head>', `${HEAD_FIX}</head>`).replace(/href="\/(?=[a-z#"])/g, 'href="#/');
  if (theme) html = html.replace('<html ', `<html data-theme="${theme}" `);
  if (storage) html = html.replace(/<script src="[^"]*site\.js"><\/script>/, (m) => `<script>try{${Object.entries(storage).map(([k, v]) => `localStorage.setItem(${JSON.stringify(k)},${JSON.stringify(JSON.stringify(v))})`).join(';')}}catch(e){}</script>${m}`);
  else html = html.replace(/<script src="[^"]*site\.js"><\/script>/, (m) => `<script>try{localStorage.removeItem('cs-done');localStorage.removeItem('cs-pos')}catch(e){}</script>${m}`);
  return html;
}
const course = (slug) => ({ post: pages.find((p) => p.slug === slug) });
const g = posts.filter((p) => p.primary_tag.slug === 'grunnleggende');
const ws = posts.filter((p) => p.primary_tag.slug === 'passordbehandler-pa-en-kveld');
const progress = g.length > 2 ? { 'cs-done': { [g[0].slug]: 1, [g[1].slug]: 1 }, 'cs-pos': { [g[2].slug]: { i: 4, n: 11 } } } : null;
// Every lesson of the first course done, one lesson of cyberhygiene done: a completed card next to one in progress.
const h = posts.filter((p) => p.primary_tag.slug === 'cyberhygiene');
const complete = g.length ? { 'cs-done': Object.fromEntries([...g, ...h.slice(0, 1)].map((p) => [p.slug, 1])) } : null;
const member = { name: 'Kari', email: 'kari@example.com', created_at: '2026-11-20' };
const out = {
  'index': render('home', { posts: news }),
  'home-progress': render('home', { posts: news }, { storage: progress }),
  'home-light': render('home', { posts: news }, { theme: 'light' }),
  'kurs': render('kurs', {}),
  'kurs-progress': render('kurs', {}, { storage: progress }),
  'kurs-complete': render('kurs', {}, { storage: complete }),
  'home-complete': render('home', { posts: news }, { storage: complete }),
  'course-complete': render('custom-course', course('grunnleggende'), { storage: complete }),
  'workshops': render('workshops', {}),
  'workshop': render('custom-course', course('passordbehandler-pa-en-kveld')),
  'workshop-ctf': render('custom-course', course('din-forste-ctf')),
  'course': render('custom-course', course('grunnleggende')),
  'course-progress': render('custom-course', course('grunnleggende'), { storage: progress }),
  'course-light': render('custom-course', course('grunnleggende'), { storage: progress, theme: 'light' }),
  'course-coming': render('custom-course', course('viderekommen')),
  'course-level3': render('custom-course', course('hackerteknikker')),
  'lesson': g[0] ? render('custom-lesson', { post: { ...g[0], access: true } }) : '',
  'lesson-phishing': g[4] ? render('custom-lesson', { post: { ...g[4], access: true } }) : '',
  'lesson-gate': g[0] ? render('custom-lesson', { post: g[0] }) : '',
  'workshop-step': ws[1] ? render('custom-lesson', { post: { ...ws[1], access: true } }) : '',
  'about': about[0] ? render('custom-about', { post: about[0] }) : '',
  'signup': render('members-signup', {}),
  'signin': render('members-signin', {}),
  'account': render('members-account', {}, { member }),
  'account-out': render('members-account', {}),
  '404': render('error-404', {}),
  'news': render('index', { posts: news, pagination: { page: 1, pages: 1 } }),
  'news-empty': render('index', { posts: [] }),
  'post': render('post', { post: news[0] }),
  'tag': render('tag', { tag: { name: 'Nytt', slug: 'nytt', description: 'Nyheter fra Cyberskolen.' }, posts: news }),
};
for (const [name, html] of Object.entries(out)) if (html) writeFileSync(join(OUT, `${name}.html`), html);
console.log(`Wrote ${Object.keys(out).length} pages to ${relative('.', OUT)}`);
