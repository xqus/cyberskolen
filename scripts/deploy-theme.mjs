#!/usr/bin/env node
// Upload dist/<name>.zip to Ghost and make it the active theme.
//   node scripts/deploy-theme.mjs   (run `npm run zip` first)
// Ghost only replaces the files of an uploaded theme; a newly uploaded theme is not
// active until it is activated, so this does both.
import { readFileSync, appendFileSync } from 'node:fs';
import { GhostAdmin, makeToken } from './lib/ghost.mjs';

const { name } = JSON.parse(readFileSync('theme/package.json', 'utf8'));
const zip = `dist/${name}.zip`;

async function main() {
  const ghost = new GhostAdmin(process.env.GHOST_ADMIN_API_URL, process.env.GHOST_ADMIN_API_KEY);
  const form = new FormData();
  form.append('file', new Blob([readFileSync(zip)], { type: 'application/zip' }), `${name}.zip`);
  const res = await fetch(`${ghost.base}/themes/upload/`, {
    method: 'POST',
    headers: { Authorization: `Ghost ${makeToken(ghost.key)}`, 'Accept-Version': 'v5.0' },
    body: form,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`POST /themes/upload/ -> ${res.status}: ${text}`);
  const theme = JSON.parse(text).themes?.[0] || {};
  const uploaded = theme.name || name;
  console.log(`Uploaded ${zip} as theme "${uploaded}".`);
  for (const w of theme.warnings || []) console.log(`gscan warning: ${w.rule || w.code}`);
  if (theme.active) {
    console.log('It is already the active theme, so the site uses the new files now.');
  } else {
    await ghost.request('PUT', `/themes/${encodeURIComponent(uploaded)}/activate/`);
    console.log(`Activated "${uploaded}".`);
  }
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Theme\n\nUploaded and activated \`${uploaded}\`.\n`);
}

main().catch((e) => { console.error(`\nTheme deploy failed: ${e.message}`); process.exit(1); });
