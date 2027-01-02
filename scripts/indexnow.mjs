// Tells Bing and the other IndexNow search engines which pages a deploy changed. https://www.indexnow.org
// The IndexNow workflow runs this after each push to main. Use --all to send every page, or --dry-run to only list them.
// Uses only Node, so that the workflow does not install the packages.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';

const publicDir = new URL('../public/', import.meta.url);
const DEPLOY_TIMEOUT_MS = 10 * 60 * 1000;
const POLL_MS = 20 * 1000;
const SUBMIT_TRIES = 4;
const SUBMIT_RETRY_MS = 5 * 60 * 1000;

const sitemap = fs.readFileSync(new URL('sitemap.xml', publicDir), 'utf8');
const SITE_URL = new URL(sitemap.match(/<loc>(.*?)<\/loc>/)[1]).origin;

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

/** The text of a live file. The query gets past a cached copy. */
async function readLive(file) {
  const res = await fetch(`${SITE_URL}/${file}?t=${Date.now()}`, { cache: 'no-store' }).catch(() => undefined);
  return res?.ok ? res.text() : undefined;
}

/** A search engine reads the page right away, so wait until the new version is live. */
async function waitForDeploy() {
  const deadline = Date.now() + DEPLOY_TIMEOUT_MS;
  while (Date.now() < deadline) {
    if ((await readLive('sitemap.xml').catch(() => undefined)) === sitemap) return;
    await sleep(POLL_MS);
  }
  throw new Error(`${SITE_URL} does not serve this sitemap after ${DEPLOY_TIMEOUT_MS / 60000} minutes. Did the deploy fail?`);
}

/** IndexNow answers 403 while it still checks a key, so try again later. */
async function submit(body) {
  for (let attempt = 1; ; attempt += 1) {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(body),
    });
    if (res.ok) return res.status;
    const answer = await res.text();
    const notReady = res.status === 403 && answer.includes('SiteVerificationNotCompleted');
    if (!notReady || attempt === SUBMIT_TRIES) throw new Error(`IndexNow answered ${res.status}: ${answer}`);
    console.log(`IndexNow has not checked the key yet. Try ${attempt + 1} of ${SUBMIT_TRIES} in ${SUBMIT_RETRY_MS / 60000} minutes.`);
    await sleep(SUBMIT_RETRY_MS);
  }
}

const urlList = changedPages();
console.log(`${urlList.length} changed pages`);
if (urlList.length > 0 && process.argv.includes('--dry-run')) {
  console.log(urlList.join('\n'));
} else if (urlList.length > 0) {
  await waitForDeploy();
  // The key is public. It only proves that the sender can publish files on this site.
  const keyFile = fs.readdirSync(publicDir).find((name) => /^[0-9a-f]{32}\.txt$/.test(name));
  const key = keyFile.replace('.txt', '');
  if ((await readLive(keyFile))?.trim() !== key) throw new Error(`${SITE_URL}/${keyFile} does not serve the key`);
  console.log(`IndexNow accepted them (${await submit({ host: new URL(SITE_URL).host, key, urlList })})`);
}
