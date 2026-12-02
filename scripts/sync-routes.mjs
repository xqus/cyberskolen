#!/usr/bin/env node
// Upload ghost/routes.yaml to Ghost, but only when it differs from the routes file Ghost has now.
//   node scripts/sync-routes.mjs [--dry-run]
import { readFileSync, appendFileSync } from 'node:fs';
import YAML from 'yaml';
import { GhostAdmin } from './lib/ghost.mjs';

const FILE = 'ghost/routes.yaml';
const dryRun = process.argv.includes('--dry-run');
const norm = (s) => s.replace(/\r\n/g, '\n').trim();

function summary(line) {
  console.log(line);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Routes\n\n${line}\n`);
}

async function main() {
  const local = readFileSync(FILE, 'utf8');
  YAML.parse(local); // fail early on a broken file, before anything is sent
  const ghost = new GhostAdmin(process.env.GHOST_ADMIN_API_URL, process.env.GHOST_ADMIN_API_KEY);
  const current = await ghost.getRoutes();
  if (norm(current) === norm(local)) return summary(`unchanged  ${FILE} already matches Ghost`);
  if (dryRun) return summary(`would upload  ${FILE} (differs from Ghost)`);
  await ghost.uploadRoutes(local);
  summary(`uploaded  ${FILE}`);
}

main().catch((e) => { console.error(`\nRoutes sync failed: ${e.message}`); process.exit(1); });
