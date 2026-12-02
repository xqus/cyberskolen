#!/usr/bin/env node
// Social sharing pictures (Open Graph / X cards), 1200 × 630 JPEG, one per page on the site.
//
//   node scripts/og-images.mjs            write every card (content/_og/ and theme/assets/img/og/)
//   node scripts/og-images.mjs grunnleggende phishing-jakt   only these courses (and their lessons)
//
// Lessons and workshop steps share their own main picture (the first lesson illustration), courses
// and workshops their cover, pages and posts their picture, all without text. Only the front page
// and /kurs/ get a card with a title. Cards are drawn as HTML and screenshotted with Playwright, using the course covers, scenes and
// logo already in the theme. Fonts are in scripts/og/fonts: Fraunces 600 stands in for Erode
// (as in the logo), Source Serif 4 for Recia, JetBrains Mono for labels.
//
// The sync (scripts/lib/content.mjs, ogFields) points each lesson, course, page and news post at its
// card, so re-run this script (NODE_PATH=$(npm root -g) if Playwright is installed globally) after adding or renaming a course, lesson, page or post.
import { mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { loadCourses, loadPages, loadPosts, SYNC_STATUSES } from './lib/content.mjs';

// Playwright is not a dependency of the repo (CI never runs this); use any installed copy.
const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = resolve('.');
const IMG = join(ROOT, 'theme/assets/img');
// Cards for Ghost items (lessons, courses, pages, posts) are uploaded by the sync and attached to
// the item. The three for routes without a Ghost item (front page, /kurs/, /workshops/) are
// theme assets, used by partials/head.hbs.
const OUT = join(ROOT, 'content/_og');
const THEME_OUT = join(IMG, 'og');
const THEME_CARDS = ['site', 'kurs', 'workshops'];
const FONTS = join(ROOT, 'scripts/og/fonts');
const only = process.argv.slice(2);

const C = {
  paper: '#0E1014', raised: '#161920', ink: '#ECEEF3', muted: '#9BA3B4', line: '#232832',
  brand: '#3DDC97', violet: '#A894FF', pink: '#FF7AC6', amber: '#FFC857', accent: '#FF7A59',
};
const LEVEL = {
  1: { c: C.brand, label: 'Nivå 1', dots: 1 },
  2: { c: C.violet, label: 'Nivå 2', dots: 2 },
  3: { c: C.amber, label: 'Nivå 3', dots: 3 },
  workshop: { c: C.pink, label: 'Workshop' },
};
const WS_DIFF = { 1: 'For alle', 2: 'Viderekommen', 3: 'Avansert' };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const file = (p) => pathToFileURL(join(IMG, p)).href;

function hours(min) {
  if (min < 60) return `ca. ${min} min`;
  const h = Math.round(min / 30) / 2;
  return `ca. ${String(h).replace('.', ',')} t`;
}

// One card. art: { src, w, h } shown on the right, faded into the background on its left edge.
function card({ eyebrow, color, dots, title, sub, art, badge }) {
  const dotHtml = dots ? `<span class="dots">${[1, 2, 3].map((i) => `<i class="${i <= dots ? 'on' : ''}"></i>`).join('')}</span>` : '';
  return `<!doctype html><html lang="nb"><head><meta charset="utf-8"><style>
@font-face{font-family:D;src:url(${pathToFileURL(join(FONTS, 'fraunces-600.ttf')).href});font-weight:600}
@font-face{font-family:B;src:url(${pathToFileURL(join(FONTS, 'source-serif-4-400.ttf')).href});font-weight:400}
@font-face{font-family:M;src:url(${pathToFileURL(join(FONTS, 'jetbrains-mono-600.ttf')).href});font-weight:600}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden;background:${C.paper}}
.c{position:relative;width:1200px;height:630px;background:
  radial-gradient(circle at 78% 50%, ${color}26 0, transparent 52%),
  radial-gradient(${C.line} 1.6px, transparent 1.7px) 0 0/28px 28px, ${C.paper};color:${C.ink}}
.c::after{content:"";position:absolute;inset:0;border-top:8px solid ${color}}
.art{position:absolute;right:-40px;top:50%;transform:translateY(-50%);width:${art.w}px;height:${art.h}px;
  -webkit-mask-image:linear-gradient(to right,transparent 0,#000 30%),linear-gradient(to bottom,transparent 0,#000 16%,#000 84%,transparent 100%);
  -webkit-mask-composite:source-in;mask-composite:intersect;
  mask-image:linear-gradient(to right,transparent 0,#000 30%),linear-gradient(to bottom,transparent 0,#000 16%,#000 84%,transparent 100%)}
.art img{width:100%;height:100%;display:block}
.txt{position:absolute;left:72px;top:64px;bottom:58px;width:${art.textW || 600}px;display:flex;flex-direction:column}
.logo{height:46px;align-self:flex-start}
.eyebrow{margin-top:auto;display:inline-flex;align-items:center;gap:12px;align-self:flex-start;font:600 22px/1 M;letter-spacing:.06em;text-transform:uppercase;color:${color};
  border:2px solid ${color}88;background:${color}1a;border-radius:999px;padding:10px 20px}
.dots{display:inline-flex;gap:6px}.dots i{width:12px;height:12px;border-radius:50%;border:2px solid ${color}}.dots i.on{background:${color}}
h1{font:600 var(--fs,68px)/1.06 D;letter-spacing:-.01em;margin-top:22px;text-wrap:balance}
p{font:400 27px/1.3 B;color:${C.muted};margin-top:18px}
.badge{display:inline-block;margin-top:auto;padding-top:18px;font:600 20px/1 M;color:${C.muted};letter-spacing:.04em}
.badge b{color:${color};font-weight:600}
</style></head><body><div class="c">
<div class="art">${art.stack ? art.stack.map((src, i) => `<img src="${src}" alt="" style="position:absolute;width:${art.w * 0.62}px;height:${art.w * 0.31}px;left:${30 + i * 0.17 * art.w}px;top:${20 + i * 0.27 * art.h}px;border-radius:18px;border:2px solid ${C.line};box-shadow:0 18px 40px #000a">`).join('') : `<img src="${art.src}" alt="">`}</div>
<div class="txt">
  <img class="logo" src="${file('logo/logo-on-dark.svg')}" alt="">
  <span class="eyebrow">${dotHtml}${esc(eyebrow)}</span>
  <h1 id="t">${esc(title)}</h1>
  ${sub ? `<p>${esc(sub)}</p>` : ''}
  <span class="badge">${badge || 'cyberskolen.no'}</span>
</div></div></body></html>`;
}

// The picture itself as the sharing image, no text (Audun, 2026-12-02): a wide picture fills the
// card; a square lesson picture sits in the middle on the same dot grid, faded in at the sides.
function picture({ src, color, square }) {
  return `<!doctype html><html lang="nb"><head><meta charset="utf-8"><style>
*{margin:0;padding:0}html,body{width:1200px;height:630px;overflow:hidden;background:${C.paper}}
.c{position:relative;width:1200px;height:630px;background:
  radial-gradient(circle at 50% 55%, ${color}22 0, transparent 48%),
  radial-gradient(${C.line} 1.6px, transparent 1.7px) 0 0/28px 28px, ${C.paper}}
img{display:block;position:absolute}
.wide{left:-30px;top:0;width:1260px;height:630px}
.sq{left:285px;top:0;width:630px;height:630px;
  -webkit-mask-image:linear-gradient(to right,transparent 0,#000 12%,#000 88%,transparent 100%);
  mask-image:linear-gradient(to right,transparent 0,#000 12%,#000 88%,transparent 100%)}
</style></head><body><div class="c"><img class="${square ? 'sq' : 'wide'}" src="${src}" alt=""></div></body></html>`;
}

// The lesson's main picture: the first lesson illustration in it (not a Piggen pose).
function lessonPicture(lesson) {
  const m = /\/assets\/img\/(lessons\/[^"')\s]+\.svg)/.exec(lesson.body || '');
  return m && existsSync(join(IMG, m[1])) ? file(m[1]) : null;
}

const cover = (slug) => ({ src: file(`courses/${existsSync(join(IMG, 'courses', slug + '.svg')) ? slug : 'workshop'}.svg`), w: 720, h: 360, textW: 540 });

function cards() {
  const courses = loadCourses();
  const list = [];
  const add = (name, opts) => list.push({ name, opts });

  if (!only.length) {
    add('site', { eyebrow: 'Gratis nettkurs', color: C.brand, title: 'Lær å kjenne igjen svindel og sikre deg på nett', sub: 'Fra første passord til hvordan angrep faktisk skjer.', art: { src: file('scenes/hero-spot.svg'), w: 600, h: 450, textW: 620 } });
    add('kurs', { eyebrow: 'Alle kurs', color: C.violet, title: 'Fra første passord til hackerteknikker', sub: 'Tre nivåer som bygger på hverandre. Gratis.', art: { stack: ['grunnleggende', 'viderekommen', 'hackerteknikker'].map((c) => file(`courses/${c}.svg`)), w: 700, h: 560, textW: 560 } });
    add('workshops', { picture: { src: cover('workshop').src, color: C.pink } });
    for (const p of loadPages()) {
      add(`page-${p.slug}`, { picture: { src: file('posts/velkommen-til-cyberskolen/piggen-vinker.svg'), color: C.brand } });
    }
    for (const p of loadPosts()) {
      // The post's own picture (`image: /assets/img/….svg`), else the news scene.
      const img = String(p.data.image || '');
      const vb = img.startsWith('/assets/img/') && /viewBox="0 0 (\d+) (\d+)"/.exec(readFileSync(join(IMG, img.slice(12)), 'utf8'));
      const wide = vb && Number(vb[1]) >= Number(vb[2]) * 1.5;
      const art = vb ? { src: file(img.slice(12)), w: wide ? 720 : 520, h: wide ? 360 : 520, textW: 540 } : { src: file('scenes/news.svg'), w: 640, h: 360, textW: 540 };
      if (vb) add(`post-${p.slug}`, { picture: { src: art.src, color: C.brand, square: !wide } });
      else add(`post-${p.slug}`, { eyebrow: (p.data.tags || ['Nytt'])[0], color: C.brand, title: p.data.title, art });
    }
  }

  for (const c of courses.values()) {
    if (only.length && !only.includes(c.slug)) continue;
    const L = LEVEL[c.level];
    const ws = c.level === 'workshop';
    const d = Number(c.data.difficulty) || 0;
    const n = c.lessons.length;
    const min = c.lessons.reduce((s, l) => s + (Number(l.data.minutes) || 0), 0);
    const meta = [`${n} ${ws ? 'steg' : n === 1 ? 'leksjon' : 'leksjoner'}`, min ? hours(min) : '', 'gratis'].filter(Boolean).join(' · ');
    const eyebrow = ws ? `Workshop · ${WS_DIFF[d] || ''}`.replace(/ · $/, '') : `${L.label} · Kurs`;
    add(`course-${c.slug}`, { picture: { src: cover(c.slug).src, color: L.c } });
    const lessons = [...c.lessons].sort((a, b) => a.order - b.order);
    lessons.forEach((l, i) => {
      if (!SYNC_STATUSES.includes(l.status)) return;
      const pic = lessonPicture(l);
      // No picture of its own: the course or workshop cover.
      return add(`lesson-${c.slug}-${l.slug}`, { picture: pic ? { src: pic, color: L.c, square: true } : { src: cover(c.slug).src, color: L.c } });
      add(`lesson-${c.slug}-${l.slug}`, {
        eyebrow: `${ws ? 'Steg' : 'Leksjon'} ${i + 1} av ${n}`, color: L.c, dots: ws ? d : L.dots,
        title: l.data.title, sub: `${ws ? 'Workshop' : 'Kurs'}: ${c.data.title}`, art: cover(c.slug),
        badge: ws ? 'cyberskolen.no · <b>gratis for medlemmer</b>' : `cyberskolen.no${l.data.minutes ? ` · ca. ${l.data.minutes} min` : ''}`,
      });
    });
  }
  return list;
}

// File name on disk for a card name (see ogPath in lib/content.mjs, which must agree).
function outPath(name) { return join(THEME_CARDS.includes(name) ? THEME_OUT : OUT, `${name}.jpg`); }

async function main() {
  const list = cards();
  mkdirSync(OUT, { recursive: true });
  mkdirSync(THEME_OUT, { recursive: true });
  const tmp = join(ROOT, '.og-tmp.html');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const { name, opts } of list) {
    writeFileSync(tmp, opts.picture ? picture(opts.picture) : card(opts));
    await page.goto(pathToFileURL(tmp).href);
    await page.evaluate(() => document.fonts.ready);
    // Shrink the title until it fits in three lines and leaves room for the rest.
    if (!opts.picture) await page.evaluate(() => {
      const t = document.getElementById('t');
      const box = t.parentElement;
      for (let fs = 68; fs >= 40; fs -= 2) {
        t.style.setProperty('--fs', fs + 'px');
        const lines = Math.round(t.getBoundingClientRect().height / (fs * 1.06));
        if (lines <= 3 && box.scrollHeight <= box.clientHeight) break;
      }
    });
    await page.screenshot({ path: outPath(name), type: 'jpeg', quality: 88 });
    console.log('wrote', outPath(name).slice(ROOT.length + 1));
  }
  await browser.close();
  rmSync(tmp, { force: true });
}

main().catch((e) => { console.error(e); process.exit(1); });
