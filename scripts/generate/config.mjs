import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadTs } from '../_loadTs.mjs';

export const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const publicDir = path.join(rootDir, 'public');
export const { SITE_URL, REPO_URL, ISSUES_URL } = await loadTs('src/site.ts');
// package.json is the only place the version is set; the API, OpenAPI spec, and JSON-LD follow it.
export const APP_VERSION = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8')).version;
