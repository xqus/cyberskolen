// Sharing pictures (og:image / twitter:image), 1200 × 630 JPEG, drawn from a picture that is
// already in the theme: the lesson's first illustration, the course cover, the page or post
// picture. Which picture is chosen is decided in content.mjs (sharePicture); this file only
// renders it, with Playwright, so the sync can make the pictures it needs on the fly (in GitHub
// Actions too). No text is added: the picture is the image (Audun, 2026-12-02).
//
// Layout: a wide picture (about 1.8:1 or wider) fills the whole card; a narrower one (a square
// lesson picture, a 4:3 scene) is shown full height in the middle, on the same dark dot grid,
// faded in at the sides, with a soft glow in the level colour behind it.
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';

export const SHARE_VERSION = 1; // bump to redraw every sharing picture

const C = { paper: '#0E1014', line: '#232832' };

function loadPlaywright() {
  const req = createRequire(import.meta.url);
  try { return req('playwright'); } catch {}
  // A globally installed copy (as in the Claude cloud sandbox).
  const globalRoot = execSync('npm root -g').toString().trim();
  return createRequire(join(globalRoot, 'noop.js'))('playwright');
}

function page(src, color) {
  return `<!doctype html><html lang="nb"><head><meta charset="utf-8"><style>
*{margin:0;padding:0}html,body{width:1200px;height:630px;overflow:hidden;background:${C.paper}}
.c{position:relative;width:1200px;height:630px;background:
  radial-gradient(circle at 50% 55%, ${color}22 0, transparent 48%),
  radial-gradient(${C.line} 1.6px, transparent 1.7px) 0 0/28px 28px, ${C.paper}}
img{display:block;position:absolute;top:0;height:630px}
img.wide{left:0;width:1200px;object-fit:cover}
img.narrow{-webkit-mask-image:linear-gradient(to right,transparent 0,#000 12%,#000 88%,transparent 100%);
  mask-image:linear-gradient(to right,transparent 0,#000 12%,#000 88%,transparent 100%)}
</style></head><body><div class="c"><img id="p" src="${src}" alt=""></div></body></html>`;
}

// A renderer that keeps one browser open: render({ name, src, color }, outDir) -> file path.
export async function openRenderer(root = resolve('.')) {
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch();
  const tab = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  return {
    async render(p, outDir) {
      mkdirSync(outDir, { recursive: true });
      // A page on disk, so it may load the picture from disk.
      const tmp = join(outDir, '.share.html');
      writeFileSync(tmp, page(pathToFileURL(join(root, p.src)).href, p.color || '#3DDC97'));
      await tab.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
      await tab.evaluate(() => {
        const img = document.getElementById('p');
        const r = img.naturalWidth / img.naturalHeight || 1;
        if (r >= 1.8) img.className = 'wide';
        else { img.className = 'narrow'; img.style.width = `${630 * r}px`; img.style.left = `${(1200 - 630 * r) / 2}px`; }
      });
      const file = join(outDir, `${p.name}.jpg`);
      await tab.screenshot({ path: file, type: 'jpeg', quality: 88 });
      rmSync(tmp, { force: true });
      return file;
    },
    tab, // for scripts/og-images.mjs, which also draws title cards
    close: () => browser.close(),
  };
}
