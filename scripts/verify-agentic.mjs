import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const SITE_URL = 'https://uimd.dev';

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

async function checkAsync(label, fn) {
  try {
    await fn();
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

function transpileTs(relPath, outPath, transformSource = (s) => s) {
  const raw = transformSource(fs.readFileSync(path.join(rootDir, relPath), 'utf8'));
  const result = ts.transpileModule(raw, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
    },
    fileName: relPath,
  });
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, result.outputText, 'utf8');
}

// 1. Validate index.html metadata, pre-rendered #root HTML, discovery links, and JSON-LD
const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

check('index.html metadata completeness & OpenAPI/API catalog discovery links', () => {
  assert.match(indexHtml, /<html\s+lang="en"/i);
  assert.match(indexHtml, /<link\s+rel="canonical"\s+href="https:\/\/uimd\.dev\/"/i);
  assert.match(indexHtml, /<link\s+rel="service-desc"[^>]*href="\/openapi\.json"/i);
  assert.match(indexHtml, /<link\s+rel="api-catalog"[^>]*href="\/\.well-known\/api-catalog"/i);
  assert.match(indexHtml, /<meta\s+property="og:type"\s+content="website"/i);
  assert.match(indexHtml, /<meta\s+property="og:image"\s+content="https:\/\/uimd\.dev\/api\/og"/i);
  assert.match(indexHtml, /<meta\s+name="twitter:card"\s+content="summary_large_image"/i);
  assert.match(indexHtml, /<meta\s+name="keywords"[^>]*content="[^"]*ui\.md[^"]*"/i);
  assert.match(indexHtml, /<meta\s+name="keywords"[^>]*content="[^"]*ui\.md API[^"]*"/i);
});

check('index.html non-JS #root content & trust/dev/org links', () => {
  const rootMatch = indexHtml.match(/<div\s+id="root">([\s\S]*?)<\/div>\s*<script/i);
  assert.ok(rootMatch, 'Missing pre-rendered content inside <div id="root">');
  const inner = rootMatch[1];
  const text = stripHtmlText(inner);
  assert.ok(text.length >= 800, `Expected >= 800 chars inside #root, got ${text.length}`);
  assert.match(inner, /<h1>[\s\S]+?<\/h1>/i);
  assert.match(inner, /<h2>[\s\S]+?<\/h2>/i);
  assert.doesNotMatch(inner, /<h3>/i, 'Should not skip heading levels before h3');
  for (const href of [
    '/developers',
    '/cli',
    '/openapi.json',
    '/.well-known/api-catalog',
    '/api/health',
    '/about',
    '/contact',
    '/privacy',
    'https://github.com/marcus-yap',
  ]) {
    assert.ok(inner.includes(`href="${href}"`), `Missing link to ${href} inside #root`);
  }
});

check('index.html JSON-LD Organization, SoftwareApplication, WebAPI, WebSite, Dataset', () => {
  const ldMatch = indexHtml.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i);
  assert.ok(ldMatch, 'Missing JSON-LD block');
  const ld = JSON.parse(ldMatch[1]);
  assert.ok(Array.isArray(ld['@graph']), 'Expected @graph array');
  const byType = new Map(ld['@graph'].map((node) => [node['@type'], node]));

  const org = byType.get('Organization');
  assert.ok(org, 'Missing Organization node');
  assert.equal(org.name, 'ui.md');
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

  const api = byType.get('WebAPI');
  assert.ok(api, 'Missing WebAPI node');
  assert.equal(api.documentation, `${SITE_URL}/developers`);

  assert.ok(byType.get('WebSite'), 'Missing WebSite node');
  const dataset = byType.get('Dataset');
  assert.ok(dataset, 'Missing Dataset node');
  assert.ok(
    dataset.distribution.some((d) => d.contentUrl === `${SITE_URL}/openapi.json`),
    'Dataset distribution missing openapi.json',
  );
});

// 2. Validate trust anchor & developer portal/CLI static HTML pages
for (const slug of ['about', 'contact', 'privacy', 'developers', 'cli']) {
  check(`public/${slug}.html content & metadata`, () => {
    const htmlPath = path.join(publicDir, `${slug}.html`);
    assert.ok(fs.existsSync(htmlPath), `Missing ${htmlPath}`);
    const html = fs.readFileSync(htmlPath, 'utf8');
    assert.match(html, /<html\s+lang="en"/i);
    assert.ok(html.includes(`rel="canonical" href="${SITE_URL}/${slug}"`), `Bad canonical on ${slug}`);
    assert.match(html, /<meta\s+property="og:type"\s+content="website"/i);
    assert.ok(html.includes(`content="${SITE_URL}/api/og"`), `Missing og:image on ${slug}`);
    const h1Match = html.match(/<h1>([\s\S]+?)<\/h1>/i);
    assert.ok(h1Match, `Missing h1 on ${slug}`);
    assert.match(html, /<h2>[\s\S]+?<\/h2>/i);
    const minChars = slug === 'developers' || slug === 'cli' ? 1000 : 800;
    const text = stripHtmlText(html);
    assert.ok(text.length >= minChars, `Expected >= ${minChars} chars in ${slug}.html, got ${text.length}`);
    assert.doesNotMatch(html, /yap\.marcus@yahoo\.com\.sg/i, 'Must not expose personal email');
    if (slug === 'developers') {
      assert.match(html, /<title>[^<]*ui\.md[^<]*API[^<]*<\/title>/i, 'Developers title must include ui.md and API');
      assert.match(h1Match[1], /API/i, 'Developers h1 must include API');
      assert.ok(html.includes('id="sandbox-run"'), 'Developers page missing interactive sandbox controls');
      assert.ok(html.includes('id="error-invalid_parameter"'), 'Developers page missing error anchor docs');
    }
    if (slug === 'cli') {
      assert.match(html, /<title>[^<]*ui\.md CLI[^<]*<\/title>/i, 'CLI title must include ui.md CLI');
      assert.match(h1Match[1], /CLI/i, 'CLI h1 must include CLI');
    }
  });
}

// 3. Validate OpenAPI 3.1.0 & RFC 9727 api-catalog
check('openapi.json & public/openapi.json OpenAPI 3.1.0 completeness', () => {
  const rootRaw = fs.readFileSync(path.join(rootDir, 'openapi.json'), 'utf8');
  const pubRaw = fs.readFileSync(path.join(publicDir, 'openapi.json'), 'utf8');
  assert.equal(rootRaw, pubRaw, 'root openapi.json and public/openapi.json must match');

  const spec = JSON.parse(pubRaw);
  assert.equal(spec.openapi, '3.1.0');
  assert.equal(spec.info?.title, 'ui.md API');
  assert.ok(spec.info?.version);
  assert.ok(Array.isArray(spec.servers) && spec.servers.length >= 1);
  assert.ok(spec.info?.['x-rate-limit']?.requestsPerMinute > 0, 'Missing documented rate limit');

  const problemSchema = spec.components?.schemas?.ProblemError;
  assert.ok(problemSchema, 'Missing ProblemError schema');
  for (const field of ['type', 'title', 'status', 'code', 'error', 'message', 'detail', 'resolution']) {
    assert.ok(problemSchema.required?.includes(field), `ProblemError missing required field "${field}"`);
  }

  const seenOpIds = new Set();
  let opCount = 0;
  for (const [route, pathItem] of Object.entries(spec.paths ?? {})) {
    for (const [method, op] of Object.entries(pathItem)) {
      if (!['get', 'post', 'put', 'patch', 'delete'].includes(method)) continue;
      opCount += 1;
      assert.match(op.operationId ?? '', /^[a-z][a-z0-9_]{2,63}$/, `Invalid operationId on ${method} ${route}`);
      assert.ok(!seenOpIds.has(op.operationId), `Duplicate operationId: ${op.operationId}`);
      seenOpIds.add(op.operationId);
      assert.ok(op.summary && op.summary.length >= 8, `Missing summary on ${route}`);
      assert.ok(op.description && op.description.length >= 20, `Missing description on ${route}`);
      assert.ok(op.responses?.['200'], `Missing 200 response on ${route}`);
      for (const param of op.parameters ?? []) {
        assert.ok(param.schema?.type, `Parameter ${param.name} on ${route} missing schema.type`);
        assert.ok(param.description, `Parameter ${param.name} on ${route} missing description`);
      }
      if (route.startsWith('/api/')) {
        const hasProblemRef = Object.entries(op.responses ?? {}).some(
          ([st, resp]) =>
            Number(st) >= 400 &&
            resp?.content?.['application/problem+json']?.schema?.$ref === '#/components/schemas/ProblemError',
        );
        assert.ok(hasProblemRef, `API route ${route} missing application/problem+json ProblemError ref`);
      }
    }
  }
  assert.ok(opCount >= 15, `Expected >= 15 OpenAPI operations, got ${opCount}`);
  assert.ok(seenOpIds.has('list_uiux_dictionary'), 'OpenAPI spec missing list_uiux_dictionary operation');
});

check('public/.well-known/api-catalog RFC 9727 validity', () => {
  const catalogPath = path.join(publicDir, '.well-known', 'api-catalog');
  assert.ok(fs.existsSync(catalogPath), 'Missing public/.well-known/api-catalog');
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
  const entry = catalog.linkset?.[0];
  assert.ok(entry?.anchor, 'Missing linkset[0].anchor');
  assert.ok(entry['service-desc']?.some((l) => l.href === `${SITE_URL}/openapi.json`));
  assert.ok(entry['service-doc']?.some((l) => l.href === `${SITE_URL}/developers`));
  assert.ok(entry.status?.some((l) => l.href === `${SITE_URL}/api/health`));
});

// 4. Transpile proxy.ts + API handlers and test runtime behaviors
const tmpRuntimeDir = path.join(rootDir, '.tmp-verify-runtime');
fs.rmSync(tmpRuntimeDir, { recursive: true, force: true });
fs.mkdirSync(path.join(tmpRuntimeDir, 'api'), { recursive: true });
fs.mkdirSync(path.join(tmpRuntimeDir, 'src', 'utils'), { recursive: true });

try {
  transpileTs('proxy.ts', path.join(tmpRuntimeDir, 'proxy.mjs'), (src) =>
    src.replace(
      /import\s*\{\s*next\s*,\s*rewrite\s*\}\s*from\s*'@vercel\/functions';/,
      `const next = (opts) => new Response('__NEXT__', { status: 200, headers: { 'x-mock': 'next', ...(opts?.headers ?? {}) } });
const rewrite = (url) => new Response(String(url), { status: 200, headers: { 'x-mock': 'rewrite', 'x-rewrite-url': String(url) } });`,
    ),
  );
  transpileTs('api/_data.ts', path.join(tmpRuntimeDir, 'api', '_data.js'));
  transpileTs('api/_errors.ts', path.join(tmpRuntimeDir, 'api', '_errors.js'));
  transpileTs('api/health.ts', path.join(tmpRuntimeDir, 'api', 'health.mjs'));
  transpileTs('api/preview.ts', path.join(tmpRuntimeDir, 'api', 'preview.mjs'));
  transpileTs('api/search.ts', path.join(tmpRuntimeDir, 'api', 'search.mjs'));
  transpileTs('api/pack.ts', path.join(tmpRuntimeDir, 'api', 'pack.mjs'));
  transpileTs('api/tokens.ts', path.join(tmpRuntimeDir, 'api', 'tokens.mjs'));
  transpileTs('src/utils/smartSearch.ts', path.join(tmpRuntimeDir, 'src', 'utils', 'smartSearch.js'));

  const toFileUrl = (p) => `file://${p.replace(/\\/g, '/')}`;
  const { default: proxy } = await import(toFileUrl(path.join(tmpRuntimeDir, 'proxy.mjs')));
  const healthMod = await import(toFileUrl(path.join(tmpRuntimeDir, 'api', 'health.mjs')));
  const previewMod = await import(toFileUrl(path.join(tmpRuntimeDir, 'api', 'preview.mjs')));
  const searchMod = await import(toFileUrl(path.join(tmpRuntimeDir, 'api', 'search.mjs')));
  const packMod = await import(toFileUrl(path.join(tmpRuntimeDir, 'api', 'pack.mjs')));
  const tokensMod = await import(toFileUrl(path.join(tmpRuntimeDir, 'api', 'tokens.mjs')));

  // proxy.ts checks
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

  await checkAsync('proxy.ts GET /api/nonexistent -> 404 application/problem+json', async () => {
    const res = proxy(new Request(`${SITE_URL}/api/nonexistent`));
    assert.equal(res.status, 404);
    assert.match(res.headers.get('content-type') ?? '', /^application\/problem\+json/i);
    const body = await res.json();
    assert.equal(body.code, 'endpoint_not_found');
    assert.ok(body.resolution);
    assert.ok(Array.isArray(body.available_endpoints) && body.available_endpoints.includes('/api/search'));
  });

  await checkAsync('proxy.ts POST /api/search -> 405 application/problem+json', async () => {
    const res = proxy(new Request(`${SITE_URL}/api/search`, { method: 'POST' }));
    assert.equal(res.status, 405);
    assert.match(res.headers.get('content-type') ?? '', /^application\/problem\+json/i);
    assert.match(res.headers.get('allow') ?? '', /GET/);
    const body = await res.json();
    assert.equal(body.code, 'method_not_allowed');
  });

  check('proxy.ts GET /api/search -> next passthrough', () => {
    const res = proxy(new Request(`${SITE_URL}/api/search?q=glass`));
    assert.equal(res.headers.get('x-mock'), 'next');
  });

  for (const slug of ['/about', '/contact', '/privacy', '/developers', '/cli']) {
    await checkAsync(`proxy.ts GET ${slug} Accept: text/markdown -> 200 Markdown`, async () => {
      const mdRes = proxy(new Request(`${SITE_URL}${slug}`, { headers: { Accept: 'text/markdown' } }));
      const mdBody = await mdRes.text();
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

  await checkAsync('proxy.ts GET /__ora-404-probe-test Accept: text/markdown -> 404 Markdown', async () => {
    const notFoundMdRes = proxy(
      new Request(`${SITE_URL}/__ora-404-probe-test`, { headers: { Accept: 'text/markdown' } }),
    );
    const notFoundBody = await notFoundMdRes.text();
    assert.equal(notFoundMdRes.status, 404);
    assert.match(notFoundMdRes.headers.get('content-type') ?? '', /^text\/markdown/i);
    assert.equal(notFoundMdRes.headers.get('vary'), 'Accept');
    assert.ok(notFoundBody.length >= 100);
    for (const ref of ['/llms.txt', '/sitemap.xml', '/openapi.json', '/developers']) {
      assert.ok(notFoundBody.includes(ref), `404 Markdown missing ${ref} link`);
    }
  });

  // Direct API handler tests
  await checkAsync('api/health GET -> 200 ok with totals', async () => {
    const res = await healthMod.GET();
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, 'ok');
    assert.ok(body.totals.patterns >= 165);
    assert.ok(body.totals.dictionary >= 25, `Expected >= 25 dictionary terms, got ${body.totals.dictionary}`);
  });

  await checkAsync('api/preview missing & unknown id -> 400 / 404 problem+json', async () => {
    const r400 = await previewMod.GET(new Request(`${SITE_URL}/api/preview`));
    assert.equal(r400.status, 400);
    assert.match(r400.headers.get('content-type') ?? '', /^application\/problem\+json/i);
    assert.equal((await r400.json()).code, 'missing_parameter');

    const r404 = await previewMod.GET(new Request(`${SITE_URL}/api/preview?id=unknown-xyz`));
    assert.equal(r404.status, 404);
    assert.match(r404.headers.get('content-type') ?? '', /^application\/problem\+json/i);
    assert.equal((await r404.json()).code, 'website_not_found');
  });

  await checkAsync('api/search validation & happy path', async () => {
    const rBadType = await searchMod.GET(new Request(`${SITE_URL}/api/search?type=bad`));
    assert.equal(rBadType.status, 400);
    assert.match(rBadType.headers.get('content-type') ?? '', /^application\/problem\+json/i);
    assert.equal((await rBadType.json()).code, 'invalid_parameter');

    const rBadLimit = await searchMod.GET(new Request(`${SITE_URL}/api/search?limit=999`));
    assert.equal(rBadLimit.status, 400);
    assert.equal((await rBadLimit.json()).code, 'invalid_parameter');

    const rLongQ = await searchMod.GET(new Request(`${SITE_URL}/api/search?q=${'a'.repeat(121)}`));
    assert.equal(rLongQ.status, 400);
    assert.equal((await rLongQ.json()).code, 'invalid_parameter');

    const rOk = await searchMod.GET(new Request(`${SITE_URL}/api/search?q=glass&limit=3`));
    assert.equal(rOk.status, 200);
    const okBody = await rOk.json();
    assert.ok(okBody.returned <= 3 && okBody.returned > 0);

    const rDict = await searchMod.GET(new Request(`${SITE_URL}/api/search?type=dictionary&q=make+it+pop`));
    assert.equal(rDict.status, 200);
    const dictBody = await rDict.json();
    assert.ok(dictBody.returned >= 1 && dictBody.results.some((r) => r.id === 'visual-hierarchy'));
  });

  await checkAsync('api/tokens validation & happy path', async () => {
    const rBadPreset = tokensMod.GET(new Request(`${SITE_URL}/api/tokens?preset=bad`));
    assert.equal(rBadPreset.status, 400);
    assert.match(rBadPreset.headers.get('content-type') ?? '', /^application\/problem\+json/i);
    assert.equal((await rBadPreset.json()).code, 'invalid_parameter');

    const rBadFormat = tokensMod.GET(new Request(`${SITE_URL}/api/tokens?format=yaml`));
    assert.equal(rBadFormat.status, 400);
    assert.equal((await rBadFormat.json()).code, 'invalid_parameter');

    const rOk = tokensMod.GET(new Request(`${SITE_URL}/api/tokens?preset=apple-hig&format=json`));
    assert.equal(rOk.status, 200);
    assert.equal((await rOk.json()).preset, 'apple-hig');
  });

  await checkAsync('api/pack validation, 404 missing IDs & happy path', async () => {
    const rBadFmt = await packMod.GET(new Request(`${SITE_URL}/api/pack?ids=overshoot-toggle&format=xml`));
    assert.equal(rBadFmt.status, 400);
    assert.match(rBadFmt.headers.get('content-type') ?? '', /^application\/problem\+json/i);
    assert.equal((await rBadFmt.json()).code, 'invalid_parameter');

    const rLongIds = await packMod.GET(new Request(`${SITE_URL}/api/pack?ids=${'a'.repeat(1605)}`));
    assert.equal(rLongIds.status, 400);
    assert.equal((await rLongIds.json()).code, 'invalid_parameter');

    const rBadAccent = await packMod.GET(
      new Request(`${SITE_URL}/api/pack?ids=overshoot-toggle&accent=${encodeURIComponent('javascript:alert(1)')}`),
    );
    assert.equal(rBadAccent.status, 400);
    assert.equal((await rBadAccent.json()).code, 'invalid_parameter');

    const r404 = await packMod.GET(new Request(`${SITE_URL}/api/pack?ids=nonexistent-id-xyz`));
    assert.equal(r404.status, 404);
    assert.match(r404.headers.get('content-type') ?? '', /^application\/problem\+json/i);
    const errBody = await r404.json();
    assert.equal(errBody.code, 'items_not_found');
    assert.deepEqual(errBody.missing_ids, ['nonexistent-id-xyz']);

    const rOk = await packMod.GET(new Request(`${SITE_URL}/api/pack?ids=overshoot-toggle&format=json`));
    assert.equal(rOk.status, 200);
    assert.equal((await rOk.json()).matchedCount, 1);
  });
} finally {
  fs.rmSync(tmpRuntimeDir, { recursive: true, force: true });
}

// 5. CLI smoke tests
check('CLI uimd.mjs and agent-ui-library.mjs alias --help and --version', () => {
  const cliPath = path.join(rootDir, 'bin', 'uimd.mjs');
  const aliasPath = path.join(rootDir, 'bin', 'agent-ui-library.mjs');
  const helpOut = execFileSync(process.execPath, [cliPath, '--help'], { encoding: 'utf8' });
  for (const cmd of ['health', 'search', 'pack', 'tokens', 'openapi']) {
    assert.ok(helpOut.includes(cmd), `CLI --help missing command "${cmd}"`);
  }
  const verOut = execFileSync(process.execPath, [cliPath, '--version'], { encoding: 'utf8' });
  assert.match(verOut, /^uimd v\d+\.\d+\.\d+/);
  const aliasVer = execFileSync(process.execPath, [aliasPath, '--version'], { encoding: 'utf8' });
  assert.match(aliasVer, /^uimd v\d+\.\d+\.\d+/);
});

check('no stale agent-ui-library-three.vercel.app references in public docs or metadata', () => {
  const relFiles = [
    'index.html',
    'openapi.json',
    'public/openapi.json',
    'public/.well-known/api-catalog',
    'public/.well-known/agent-skills/index.json',
    'public/llms.txt',
    'public/llms-full.txt',
    'public/sitemap.xml',
    'public/robots.txt',
    'public/developers.html',
    'public/cli.html',
    'public/about.html',
    'public/contact.html',
    'public/privacy.html',
    'README.md',
    'AGENTS.md',
    'CLAUDE.md',
    'ECOSYSTEM.md',
    'SECURITY.md',
    'CONTRIBUTING.md',
  ];
  for (const rel of relFiles) {
    const content = fs.readFileSync(path.join(rootDir, rel), 'utf8');
    assert.ok(!content.includes('agent-ui-library-three.vercel.app'), `Stale vercel.app URL found in ${rel}`);
  }
});

// 6. Validate sitemap.xml, robots.txt, llms.txt, llms-full.txt, .well-known
check('public/sitemap.xml prioritizes HTML portal, CLI, and trust pages', () => {
  const xml = fs.readFileSync(path.join(publicDir, 'sitemap.xml'), 'utf8');
  const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(locs.slice(0, 6), [
    `${SITE_URL}/`,
    `${SITE_URL}/developers`,
    `${SITE_URL}/cli`,
    `${SITE_URL}/about`,
    `${SITE_URL}/contact`,
    `${SITE_URL}/privacy`,
  ]);
  assert.ok(locs.includes(`${SITE_URL}/openapi.json`));
  assert.ok(locs.includes(`${SITE_URL}/.well-known/api-catalog`));
  assert.ok(locs.includes(`${SITE_URL}/dictionary.json`));
  assert.ok(fs.existsSync(path.join(publicDir, 'dictionary.json')), 'Missing public/dictionary.json');
});

check('public/robots.txt, llms files, and agent-skills manifest include API refs', () => {
  const robots = fs.readFileSync(path.join(publicDir, 'robots.txt'), 'utf8');
  assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`));
  const llms = fs.readFileSync(path.join(publicDir, 'llms.txt'), 'utf8');
  for (const ref of ['/openapi.json', '/.well-known/api-catalog', '/developers', '/cli', '/api/health', '/about', '/contact', '/privacy']) {
    assert.ok(llms.includes(`${SITE_URL}${ref}`), `llms.txt missing ${ref}`);
  }
  const llmsFull = fs.readFileSync(path.join(publicDir, 'llms-full.txt'), 'utf8');
  assert.ok(llmsFull.length > 5000);
  const manifest = JSON.parse(
    fs.readFileSync(path.join(publicDir, '.well-known', 'agent-skills', 'index.json'), 'utf8'),
  );
  assert.ok(Array.isArray(manifest.skills) && manifest.skills.length > 0);
  assert.equal(manifest.endpoints?.openapiJson, `${SITE_URL}/openapi.json`);
  assert.equal(manifest.endpoints?.apiCatalog, `${SITE_URL}/.well-known/api-catalog`);
  assert.equal(manifest.endpoints?.developerPortal, `${SITE_URL}/developers`);
  assert.equal(manifest.endpoints?.cliDocs, `${SITE_URL}/cli`);
  assert.equal(manifest.endpoints?.healthApi, `${SITE_URL}/api/health`);
  for (const s of manifest.skills) {
    assert.match(s.digest ?? '', /^sha256-[0-9a-f]{64}$/, `Missing/invalid digest on skill ${s.name}`);
    const filePath = path.join(rootDir, 'skills', s.name, 'SKILL.md');
    const actualDigest = `sha256-${crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex')}`;
    assert.equal(s.digest, actualDigest, `Digest mismatch for skill ${s.name}`);
  }
});

check('vercel.json security headers, CSP report-only, and API maxDuration', () => {
  const vc = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8'));
  const maxDur = vc.functions?.['api/*.ts']?.maxDuration;
  assert.ok(typeof maxDur === 'number' && maxDur > 0 && maxDur <= 30, `Expected maxDuration <= 30, got ${maxDur}`);
  const globalHeaders = vc.headers?.find((h) => h.source === '/(.*)')?.headers ?? [];
  const headerMap = new Map(globalHeaders.map((h) => [h.key.toLowerCase(), h.value]));
  assert.equal(headerMap.get('x-content-type-options'), 'nosniff');
  assert.equal(headerMap.get('x-frame-options'), 'DENY');
  assert.ok(headerMap.get('referrer-policy'), 'Missing Referrer-Policy');
  assert.ok(headerMap.get('permissions-policy'), 'Missing Permissions-Policy');
  assert.ok(headerMap.get('content-security-policy-report-only'), 'Missing Content-Security-Policy-Report-Only');
});

check('HTML pages contain zero executable inline script tags', () => {
  const htmlFiles = [
    path.join(rootDir, 'index.html'),
    ...['about', 'contact', 'privacy', 'developers', 'cli'].map((slug) => path.join(publicDir, `${slug}.html`)),
  ];
  for (const fp of htmlFiles) {
    const html = fs.readFileSync(fp, 'utf8');
    const scripts = [...html.matchAll(/<script\b([^>]*)>/gi)];
    for (const m of scripts) {
      const attrs = m[1] || '';
      const isJsonLd = /type\s*=\s*["']application\/ld\+json["']/i.test(attrs);
      const isExternal = /\bsrc\s*=\s*["'][^"']+["']/i.test(attrs);
      assert.ok(isJsonLd || isExternal, `Unexpected executable inline <script> in ${path.basename(fp)}: <script${attrs}>`);
    }
  }
});

if (errors.length > 0) {
  console.error(`\nAgentic verification FAILED (${errors.length} errors).`);
  process.exit(1);
}
console.log('\nAll Is Agentic local checks PASSED.');
