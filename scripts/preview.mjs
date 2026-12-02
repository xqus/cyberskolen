#!/usr/bin/env node
// Local preview of one lesson as the theme will show it, without Ghost.
//   npm run preview -- content/grunnleggende/01-hvorfor-akkurat-deg.md
// Writes preview/<slug>.html (open it in a browser). Theme fonts load from Fontshare as on the site.
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve, relative, basename } from 'node:path';
import { parseFile, splitSlides, renderMarkdown } from './lib/content.mjs';

const file = process.argv[2];
if (!file || !existsSync(file)) { console.error('Usage: npm run preview -- <lesson.md>'); process.exit(2); }
const { data, body } = parseFile(file);
const courseFile = join(dirname(file), 'course.md');
const course = existsSync(courseFile) ? parseFile(courseFile).data : { title: 'Eksempel' };
const slides = splitSlides(body).map(renderMarkdown);
const out = resolve('preview');
mkdirSync(out, { recursive: true });
const assets = relative(out, resolve('theme/assets'));
// Ghost renders each HTML card raw and each divider as <hr>.
const content = slides.map((h) => `<!--kg-card-begin: html-->\n${h}\n<!--kg-card-end: html-->`).join('\n<hr>\n')
  .replace(/(src|href)="\/assets\//g, `$1="${assets}/`);
const slug = data.slug || basename(file, '.md').replace(/^\d+-/, '');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const html = `<!DOCTYPE html>
<html lang="nb" class="is-lesson"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(data.title)} · forhåndsvisning</title>
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=erode@600&f[]=recia@400&display=swap">
<link rel="stylesheet" href="${assets}/css/screen.css">
</head><body>
<div class="cs-root lesson-app" data-lesson="preview-${esc(slug)}" data-course-url="#" data-cheer="${assets}/img/piggen/piggen-cheer.svg">
  <header class="lbar">
    <a class="x" href="#" aria-label="Lukk leksjonen">×</a>
    <div class="titles"><span class="t1">${esc(course.title)} · <span data-lesson-pos>Forhåndsvisning</span></span><span class="t2">${esc(data.title)}</span></div>
    <button class="notes-toggle" id="notes-toggle" type="button" aria-pressed="false"><span class="sw-ui" aria-hidden="true"></span><span class="lbl">Les mer</span></button>
    <span class="count" id="count" aria-live="polite">1 / 1</span>
    <div class="cs-progress" role="progressbar" aria-label="Fremdrift i leksjonen" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="cs-progress__bar" id="bar" style="width:0%"></div></div>
  </header>
  <main class="stage" id="stage" tabindex="0" aria-roledescription="lysbildefremvisning" aria-label="Leksjon">
    <article class="gh-content" id="src">
${content}
    </article>
  </main>
  <footer class="lnav">
    <button class="cs-btn cs-btn--secondary" id="prev" type="button" aria-label="Forrige lysbilde">←<span class="lbl">Forrige</span></button>
    <div style="display:grid;gap:8px;justify-items:center;min-width:0"><nav class="cs-dots" id="dots" aria-label="Lysbilder"></nav><span class="kbd-hint"><span class="cs-kbd">←</span><span class="cs-kbd">→</span> for å bla</span></div>
    <button class="cs-btn cs-btn--primary" id="next" type="button" aria-label="Neste lysbilde"><span class="lbl">Neste</span>→</button>
  </footer>
</div>
<script src="${assets}/js/site.js"></script>
<script src="${assets}/js/slides.js"></script>
<script src="${assets}/js/lesson.js"></script>
</body></html>
`;
const target = join(out, `${slug}.html`);
writeFileSync(target, html);
console.log(`Wrote ${relative('.', target)} (${slides.length} slides)`);
