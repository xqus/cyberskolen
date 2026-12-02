// Export ./svg/*.svg to ./png/ at 2x of the size they are shown in the email.
// Usage: node render.mjs   (needs Playwright with Chromium)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
// Shown width in the email (px). PNG is rendered at twice this for sharp retina screens.
const shown = { 'velkommen': 600, 'forste-leksjon': 600, 'dette-laerer-du': 600, 'piggen-hilsen': 120 };
fs.mkdirSync(path.join(dir, 'png'), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 2 });
for (const [name, width] of Object.entries(shown)) {
  const svg = fs.readFileSync(path.join(dir, 'svg', `${name}.svg`), 'utf8');
  const [, vw, vh] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const height = Math.round(width * vh / vw);
  await page.setViewportSize({ width, height });
  await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${width}px;height:${height}px}</style>${svg}`);
  await page.screenshot({ path: path.join(dir, 'png', `${name}.png`), omitBackground: true });
  console.log(`${name}.png ${width * 2}x${height * 2}`);
}
await browser.close();
