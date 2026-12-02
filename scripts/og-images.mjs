#!/usr/bin/env node
// Sharing pictures (Open Graph / X), 1200 × 630 JPEG.
//
// Lessons, workshop steps, course pages, pages and news posts need nothing from you: the sync
// makes their sharing picture from the item's own picture and attaches it in Ghost (see
// scripts/lib/share.mjs and sharePicture in scripts/lib/content.mjs).
//
// This script is for the rest and for looking:
//   node scripts/og-images.mjs                 the cards for routes without a Ghost item
//                                              (front page, /kurs/, /workshops/) in theme/assets/img/og/
//   node scripts/og-images.mjs --preview DIR   also draw every item's sharing picture into DIR
//
// The front page and /kurs/ cards have a title (there is no single picture for them), set in
// Fraunces 600 (stand-in for Erode, as in the logo), Source Serif 4 and JetBrains Mono from
// scripts/og/fonts. Needs Playwright (npm ci installs it).
import { mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadCourses, loadPages, loadPosts, renderCourse, renderLesson, renderPage, renderPost, uploadName, SYNC_STATUSES } from './lib/content.mjs';
import { openRenderer } from './lib/share.mjs';

const ROOT = resolve('.');
const IMG = join(ROOT, 'theme/assets/img');
const THEME_OUT = join(IMG, 'og');
const FONTS = join(ROOT, 'scripts/og/fonts');
const pi = process.argv.indexOf('--preview');
const previewDir = pi > -1 ? resolve(process.argv[pi + 1]) : null;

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

async function main() {
  mkdirSync(THEME_OUT, { recursive: true });
  const r = await openRenderer();
  try {
    // Title cards: the front page and /kurs/.
    const titled = [
      ['site', { eyebrow: 'Gratis nettkurs', color: C.brand, title: 'Lær å kjenne igjen svindel og sikre deg på nett', sub: 'Fra første passord til hvordan angrep faktisk skjer.', art: { src: file('scenes/hero-spot.svg'), w: 600, h: 450, textW: 620 } }],
      ['kurs', { eyebrow: 'Alle kurs', color: C.violet, title: 'Fra første passord til hackerteknikker', sub: 'Tre nivåer som bygger på hverandre. Gratis.', art: { stack: ['grunnleggende', 'viderekommen', 'hackerteknikker'].map((c) => file(`courses/${c}.svg`)), w: 700, h: 560, textW: 560 } }],
    ];
    for (const [name, opts] of titled) {
      const tmp = join(THEME_OUT, '.card.html');
      writeFileSync(tmp, card(opts));
      await r.tab.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
      await r.tab.evaluate(() => document.fonts.ready);
      // Shrink the title until it fits in three lines and leaves room for the rest.
      await r.tab.evaluate(() => {
        const t = document.getElementById('t');
        const box = t.parentElement;
        for (let fs = 68; fs >= 40; fs -= 2) {
          t.style.setProperty('--fs', fs + 'px');
          const lines = Math.round(t.getBoundingClientRect().height / (fs * 1.06));
          if (lines <= 3 && box.scrollHeight <= box.clientHeight) break;
        }
      });
      await r.tab.screenshot({ path: join(THEME_OUT, `${name}.jpg`), type: 'jpeg', quality: 88 });
      rmSync(tmp, { force: true });
      console.log(`wrote theme/assets/img/og/${name}.jpg`);
    }
    // /workshops/: the workshop hub cover, like the workshop pages.
    await r.render({ name: 'workshops', src: 'theme/assets/img/courses/workshop.svg', color: C.pink }, THEME_OUT);
    console.log('wrote theme/assets/img/og/workshops.jpg');

    if (previewDir) {
      const items = [];
      for (const p of loadPages()) items.push(renderPage(p));
      for (const p of loadPosts()) items.push(renderPost(p));
      for (const c of loadCourses().values()) {
        items.push(renderCourse(c));
        for (const l of c.lessons) if (SYNC_STATUSES.includes(l.status)) items.push(renderLesson(l));
      }
      for (const it of items) {
        const pic = it.images.og_image;
        if (!pic) continue;
        await r.render({ ...pic, name: uploadName(pic).replace(/\.jpg$/, '') }, previewDir);
      }
      console.log(`wrote ${items.length} sharing pictures to ${previewDir}`);
    }
  } finally {
    await r.close();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
