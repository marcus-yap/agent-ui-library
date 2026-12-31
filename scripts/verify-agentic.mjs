import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const SITE_URL = 'https://agent-ui-library-three.vercel.app';

const errors = [];
function check(label, fn) {
  try {
    fn();
    console.log(`PASS: ${label}`);
  } catch (err) {
    errors.push(`${label}: ${err.message}`);
    console.error(`FAIL: ${label} — ${err.message}`);
  }
}

function stripHtmlText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

// 1. Validate index.html metadata, pre-rendered #root HTML, and JSON-LD
const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

check('index.html metadata completeness', () => {
  assert.match(indexHtml, /<html\s+lang="en"/i);
  assert.match(indexHtml, /<link\s+rel="canonical"\s+href="https:\/\/agent-ui-library-three\.vercel\.app\/"/i);
  assert.match(indexHtml, /<meta\s+property="og:type"\s+content="website"/i);
  assert.match(indexHtml, /<meta\s+property="og:image"\s+content="https:\/\/agent-ui-library-three\.vercel\.app\/api\/og"/i);
  assert.match(indexHtml, /<meta\s+name="twitter:card"\s+content="summary_large_image"/i);
  assert.match(indexHtml, /<meta\s+name="keywords"[^>]*content="[^"]*Agent UI Library[^"]*"/i);
});

check('index.html non-JS #root content & trust links', () => {
  const rootMatch = indexHtml.match(/<div\s+id="root">([\s\S]*?)<\/div>\s*<script/i);
  assert.ok(rootMatch, 'Missing pre-rendered content inside <div id="root">');
  const inner = rootMatch[1];
  const text = stripHtmlText(inner);
  assert.ok(text.length >= 800, `Expected >= 800 chars inside #root, got ${text.length}`);
  assert.match(inner, /<h1>[\s\S]+?<\/h1>/i);
  assert.match(inner, /<h2>[\s\S]+?<\/h2>/i);
  assert.doesNotMatch(inner, /<h3>/i, 'Should not skip heading levels before h3');
  for (const href of ['/about', '/contact', '/privacy']) {
    assert.ok(inner.includes(`href="${href}"`), `Missing link to ${href} inside #root`);
  }
});

check('index.html JSON-LD Organization, SoftwareApplication, WebSite, Dataset', () => {
  const ldMatch = indexHtml.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i);
  assert.ok(ldMatch, 'Missing JSON-LD block');
  const ld = JSON.parse(ldMatch[1]);
  assert.ok(Array.isArray(ld['@graph']), 'Expected @graph array');
  const byType = new Map(ld['@graph'].map((node) => [node['@type'], node]));

  const org = byType.get('Organization');
  assert.ok(org, 'Missing Organization node');
  assert.equal(org.email, 'marcus-yap@users.noreply.github.com');
  assert.equal(org.contactPoint?.email, 'marcus-yap@users.noreply.github.com');
  assert.ok(org.contactPoint?.contactType, 'Missing contactPoint.contactType');
  assert.equal(org.address?.['@type'], 'PostalAddress');
  assert.equal(org.address?.addressLocality, 'Singapore');
  assert.equal(org.address?.addressCountry, 'SG');

  const app = byType.get('SoftwareApplication');
  assert.ok(app, 'Missing SoftwareApplication node');
  assert.ok(app.offers, 'Missing SoftwareApplication.offers');
  assert.ok(Array.isArray(app.sameAs) && app.sameAs.length > 0, 'Missing SoftwareApplication.sameAs');
  assert.ok(app.author, 'Missing SoftwareApplication.author');

  assert.ok(byType.get('WebSite'), 'Missing WebSite node');
  assert.ok(byType.get('Dataset'), 'Missing Dataset node');
});

// 2. Validate trust anchor static HTML pages
for (const slug of ['about', 'contact', 'privacy']) {
  check(`public/${slug}.html content & metadata`, () => {
    const htmlPath = path.join(publicDir, `${slug}.html`);
    assert.ok(fs.existsSync(htmlPath), `Missing ${htmlPath}`);
    const html = fs.readFileSync(htmlPath, 'utf8');
    assert.match(html, /<html\s+lang="en"/i);
    assert.ok(html.includes(`rel="canonical" href="${SITE_URL}/${slug}"`), `Bad canonical on ${slug}`);
    assert.match(html, /<meta\s+property="og:type"\s+content="website"/i);
    assert.ok(html.includes(`content="${SITE_URL}/api/og"`), `Missing og:image on ${slug}`);
    assert.match(html, /<h1>[\s\S]+?<\/h1>/i);
    assert.match(html, /<h2>[\s\S]+?<\/h2>/i);
    const text = stripHtmlText(html);
    assert.ok(text.length >= 800, `Expected >= 800 chars in ${slug}.html, got ${text.length}`);
    assert.doesNotMatch(html, /yap\.marcus@yahoo\.com\.sg/i, 'Must not expose personal email');
  });
}

// 3. Validate proxy.ts routing and Markdown negotiation
const proxySrc = fs.readFileSync(path.join(rootDir, 'proxy.ts'), 'utf8');
const proxyMocked = proxySrc
  .replace(
    /import\s*\{\s*next\s*,\s*rewrite\s*\}\s*from\s*'@vercel\/functions';/,
    `const next = (opts) => new Response('__NEXT__', { status: 200, headers: { 'x-mock': 'next', ...(opts?.headers ?? {}) } });
const rewrite = (url) => new Response(String(url), { status: 200, headers: { 'x-mock': 'rewrite', 'x-rewrite-url': String(url) } });`,
  )
  .replace(/\(acceptHeader:\s*string\s*\|\s*null\):\s*boolean/, '(acceptHeader)')
  .replace(/\(request:\s*Request\):\s*Response/, '(request)')
  .replace(/:\s*Record<string,\s*string>/g, '');

const tmpProxy = path.join(rootDir, '.tmp-verify-proxy.mjs');
fs.writeFileSync(tmpProxy, proxyMocked, 'utf8');
try {
  const { default: proxy } = await import(`file://${tmpProxy.replace(/\\/g, '/')}`);

  check('proxy.ts GET / Accept: text/markdown -> rewrite /api/md', () => {
    const res = proxy(new Request(`${SITE_URL}/`, { headers: { Accept: 'text/markdown' } }));
    assert.equal(res.headers.get('x-mock'), 'rewrite');
    assert.equal(res.headers.get('x-rewrite-url'), `${SITE_URL}/api/md`);
  });

  check('proxy.ts GET / Accept: text/html -> next with Vary: Accept', () => {
    const res = proxy(new Request(`${SITE_URL}/`, { headers: { Accept: 'text/html' } }));
    assert.equal(res.headers.get('x-mock'), 'next');
    assert.equal(res.headers.get('vary'), 'Accept');
  });

  for (const slug of ['/about', '/contact', '/privacy']) {
    const mdRes = proxy(new Request(`${SITE_URL}${slug}`, { headers: { Accept: 'text/markdown' } }));
    const mdBody = await mdRes.text();
    check(`proxy.ts GET ${slug} Accept: text/markdown -> 200 Markdown`, () => {
      assert.equal(mdRes.status, 200);
      assert.match(mdRes.headers.get('content-type') ?? '', /^text\/markdown/i);
      assert.equal(mdRes.headers.get('vary'), 'Accept');
      assert.ok(mdBody.length >= 400, `Expected >= 400 chars for ${slug} md, got ${mdBody.length}`);
      assert.doesNotMatch(mdBody, /yap\.marcus@yahoo\.com\.sg/i, 'Must not expose personal email');
    });

    check(`proxy.ts GET ${slug} Accept: text/html -> next with Vary: Accept`, () => {
      const htmlRes = proxy(new Request(`${SITE_URL}${slug}`, { headers: { Accept: 'text/html' } }));
      assert.equal(htmlRes.headers.get('x-mock'), 'next');
      assert.equal(htmlRes.headers.get('vary'), 'Accept');
    });
  }

  const notFoundMdRes = proxy(
    new Request(`${SITE_URL}/__ora-404-probe-test`, { headers: { Accept: 'text/markdown' } }),
  );
  const notFoundBody = await notFoundMdRes.text();
  check('proxy.ts GET /__ora-404-probe-test Accept: text/markdown -> 404 Markdown', () => {
    assert.equal(notFoundMdRes.status, 404);
    assert.match(notFoundMdRes.headers.get('content-type') ?? '', /^text\/markdown/i);
    assert.equal(notFoundMdRes.headers.get('vary'), 'Accept');
    assert.ok(notFoundBody.length >= 100, `Expected >= 100 chars for 404 md, got ${notFoundBody.length}`);
    assert.ok(notFoundBody.includes('/llms.txt'), '404 Markdown missing /llms.txt link');
    assert.ok(notFoundBody.includes('/sitemap.xml'), '404 Markdown missing /sitemap.xml link');
  });

  check('proxy.ts GET /__ora-404-probe-test Accept: text/html -> next with Vary: Accept', () => {
    const res = proxy(new Request(`${SITE_URL}/__ora-404-probe-test`, { headers: { Accept: 'text/html' } }));
    assert.equal(res.headers.get('x-mock'), 'next');
    assert.equal(res.headers.get('vary'), 'Accept');
  });
} finally {
  fs.rmSync(tmpProxy, { force: true });
}

// 4. Validate sitemap.xml, robots.txt, llms.txt, llms-full.txt, .well-known
check('public/sitemap.xml prioritizes HTML trust anchor pages', () => {
  const xml = fs.readFileSync(path.join(publicDir, 'sitemap.xml'), 'utf8');
  const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(locs.slice(0, 4), [
    `${SITE_URL}/`,
    `${SITE_URL}/about`,
    `${SITE_URL}/contact`,
    `${SITE_URL}/privacy`,
  ]);
});

check('public/robots.txt and llms files exist and include key refs', () => {
  const robots = fs.readFileSync(path.join(publicDir, 'robots.txt'), 'utf8');
  assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`));
  const llms = fs.readFileSync(path.join(publicDir, 'llms.txt'), 'utf8');
  assert.ok(llms.includes(`${SITE_URL}/about`));
  assert.ok(llms.includes(`${SITE_URL}/contact`));
  assert.ok(llms.includes(`${SITE_URL}/privacy`));
  const llmsFull = fs.readFileSync(path.join(publicDir, 'llms-full.txt'), 'utf8');
  assert.ok(llmsFull.length > 5000);
  const manifest = JSON.parse(
    fs.readFileSync(path.join(publicDir, '.well-known', 'agent-skills', 'index.json'), 'utf8'),
  );
  assert.ok(Array.isArray(manifest.skills) && manifest.skills.length > 0);
});

if (errors.length > 0) {
  console.error(`\nAgentic verification FAILED (${errors.length} errors).`);
  process.exit(1);
}
console.log('\nAll Is Agentic local checks PASSED.');
