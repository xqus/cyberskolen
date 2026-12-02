#!/usr/bin/env node
// Zip theme/ to dist/cyberskolen.zip (the file the deploy action uploads, or you can upload by hand).
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const { name } = JSON.parse(readFileSync('theme/package.json', 'utf8'));
const out = resolve('dist', `${name}.zip`);
mkdirSync('dist', { recursive: true });
rmSync(out, { force: true });
execFileSync('zip', ['-r', '-q', '-X', out, '.', '-x', '.*', '-x', '*/.*', '-x', 'node_modules/*'], { cwd: 'theme', stdio: 'inherit' });
console.log(`Wrote dist/${name}.zip`);
