import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const publicDir = path.join(rootDir, 'public');
export const SITE_URL = (process.env.SITE_URL || 'https://uimd.dev').replace(/\/$/, '');
export const REPO_URL = 'https://github.com/marcus-yap/agent-ui-library';
export const ISSUES_URL = `${REPO_URL}/issues`;
export const SECURITY_REPORT_URL = `${REPO_URL}/security/advisories/new`;
// package.json is the only place the version is set; the API, OpenAPI spec, and JSON-LD follow it.
export const APP_VERSION = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8')).version;
export const ORG_ID = `${SITE_URL}/#organization`;
