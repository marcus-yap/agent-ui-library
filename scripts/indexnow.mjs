// Tells Bing and the other IndexNow search engines which pages a deploy changed. https://www.indexnow.org
// The IndexNow workflow runs this after each push to main. Use --all to send every page, or --dry-run to only list them.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { SITE_URL, publicDir } from './generate/config.mjs';

const DEPLOY_TIMEOUT_MS = 10 * 60 * 1000;
const POLL_MS = 20 * 1000;

const sitemap = fs.readFileSync(path.join(publicDir, 'sitemap.xml'), 'utf8');

/** Page URL to date. Leaves out the files for agents, such as /llms.txt, which are not search results. */
function pagesIn(xml) {
  const entries = [...xml.matchAll(/<loc>(.*?)<\/loc><lastmod>(.*?)<\/lastmod>/g)].map((m) => [m[1], m[2]]);
  return new Map(entries.filter(([url]) => !new URL(url).pathname.includes('.')));
}

/** Pages that the last commit added, changed, or removed. */
function changedPages() {
  const now = pagesIn(sitemap);
  if (process.argv.includes('--all')) return [...now.keys()];
  const before = pagesIn(execFileSync('git', ['show', 'HEAD^:public/sitemap.xml'], { encoding: 'utf8' }));
  return [...new Set([...now.keys(), ...before.keys()])].filter((url) => now.get(url) !== before.get(url));
}

/** A search engine reads the page right away, so wait until the new version is live. */
async function waitForDeploy() {
  const deadline = Date.now() + DEPLOY_TIMEOUT_MS;
  while (Date.now() < deadline) {
    const res = await fetch(`${SITE_URL}/sitemap.xml`, { cache: 'no-store' }).catch(() => undefined);
    if (res?.ok && (await res.text()) === sitemap) return;
    await sleep(POLL_MS);
  }
  throw new Error(`${SITE_URL} does not serve this sitemap after ${DEPLOY_TIMEOUT_MS / 60000} minutes. Did the deploy fail?`);
}

const urlList = changedPages();
console.log(`${urlList.length} changed pages`);
if (urlList.length > 0 && process.argv.includes('--dry-run')) {
  console.log(urlList.join('\n'));
} else if (urlList.length > 0) {
  await waitForDeploy();
  // The key is public. It only proves that the sender can publish files on this site.
  const key = fs.readdirSync(publicDir).find((name) => /^[0-9a-f]{32}\.txt$/.test(name)).replace('.txt', '');
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(SITE_URL).host, key, urlList }),
  });
  if (!res.ok) throw new Error(`IndexNow answered ${res.status}: ${await res.text()}`);
  console.log(`IndexNow accepted them (${res.status})`);
}
