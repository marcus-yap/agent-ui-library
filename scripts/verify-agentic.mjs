import assert from 'node:assert/strict';
import { execFile, execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadTs } from './_loadTs.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const distDir = path.join(rootDir, 'dist');
if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  console.error('No build found in dist/. Run npm run build first.');
  process.exit(1);
}
const SITE_URL = 'https://uimd.dev';

const errors = [];
// Any address at all. Do not name one here: this file is public.
const EMAIL_ADDRESS = /mailto:|[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}/i;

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

// 1. Validate index.html metadata, pre-rendered #root HTML, discovery links, and JSON-LD
const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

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
  const rootMatch = indexHtml.match(/<div\s+id="root">([\s\S]*?)<\/main>/i);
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
    '/api/v1/health',
    '/about',
    '/contact',
    '/privacy',
    'https://github.com/marcus-yap',
  ]) {
    assert.ok(inner.includes(`href="${href}"`), `Missing link to ${href} inside #root`);
  }
});

check('contact routes do not use a GitHub no-reply address, which cannot receive mail', () => {
  for (const rel of ['SECURITY.md', 'dist/index.html', 'proxy.ts', 'public/llms.txt', 'public/openapi.json', 'dist/contact.html', 'dist/privacy.html', 'dist/about.html']) {
    assert.doesNotMatch(fs.readFileSync(path.join(rootDir, rel), 'utf8'), /users\.noreply\.github\.com/i, `${rel} lists a no-reply address`);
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
  assert.equal(org.contactPoint?.url, `${SITE_URL}/contact`);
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
for (const slug of ['about', 'contact', 'accessibility', 'privacy', 'developers', 'cli']) {
  check(`/${slug} content & metadata`, () => {
    const htmlPath = path.join(distDir, `${slug}.html`);
    assert.ok(fs.existsSync(htmlPath), `Missing ${htmlPath}`);
    const html = fs.readFileSync(htmlPath, 'utf8');
    assert.match(html, /<html\s+lang="en"/i);
    assert.ok(html.includes(`rel="canonical" href="${SITE_URL}/${slug}"`), `Bad canonical on ${slug}`);
    assert.ok(html.includes(`rel="alternate" type="text/markdown" href="/${slug}.md"`), `No Markdown link on ${slug}`);
    assert.match(html, /<meta\s+property="og:type"\s+content="website"/i);
    assert.ok(html.includes(`content="${SITE_URL}/api/og"`), `Missing og:image on ${slug}`);
    const h1Match = html.match(/<h1>([\s\S]+?)<\/h1>/i);
    assert.ok(h1Match, `Missing h1 on ${slug}`);
    assert.match(html, /<h2>[\s\S]+?<\/h2>/i);
    const minChars = slug === 'developers' || slug === 'cli' ? 1000 : 800;
    const text = stripHtmlText(html);
    assert.ok(text.length >= minChars, `Expected >= ${minChars} chars in ${slug}.html, got ${text.length}`);
    assert.doesNotMatch(html, EMAIL_ADDRESS, 'Must not show an email address');
    if (slug === 'developers') {
      assert.match(html, /<title>[^<]*ui\.md[^<]*API[^<]*<\/title>/i, 'Developers title must include ui.md and API');
      assert.match(h1Match[1], /API/i, 'Developers h1 must include API');
      assert.ok(html.includes('id="sandbox-run"'), 'Developers page missing interactive sandbox controls');
      assert.ok(html.includes('id="error-invalid_parameter"'), 'Developers page missing error anchor docs');
      assert.ok(html.includes('id="error-rate_limit_exceeded"'), 'Developers page missing rate_limit_exceeded docs');
      assert.ok(html.includes('id="versioning"'), 'Developers page missing #versioning section');
      assert.ok(html.includes('Deprecation'), 'Developers page missing Deprecation header policy');
      assert.ok(html.includes('Sunset'), 'Developers page missing Sunset header policy');
      assert.ok(html.includes('RateLimit-Policy'), 'Developers page missing RateLimit-Policy docs');
      assert.ok(html.includes('Retry-After'), 'Developers page missing Retry-After docs');
    }
    if (slug === 'cli') {
      assert.match(html, /<title>[^<]*ui\.md CLI[^<]*<\/title>/i, 'CLI title must include ui.md CLI');
      assert.match(h1Match[1], /CLI/i, 'CLI h1 must include CLI');
    }
  });
}

const { SECTIONS, sectionTitle } = await loadTs('src/collections.ts');
const { INDUSTRY_LOOKS } = await loadTs('src/data/industryLooks.ts');
const sections = Object.entries(SECTIONS).map(([id, section]) => ({ id, ...section }));

check('section pages have their own metadata, readable content, and a sitemap entry', () => {
  const sitemap = fs.readFileSync(path.join(publicDir, 'sitemap.xml'), 'utf8');
  assert.ok(!sitemap.includes('?tab='), 'The sitemap still lists ?tab= URLs');
  const descriptions = new Set();
  for (const { id, path: route, title } of sections) {
    const html = fs.readFileSync(path.join(distDir, `${route}.html`), 'utf8');
    assert.ok(html.includes(`<title>${sectionTitle(id)}</title>`), `${route} has the wrong title`);
    assert.ok(html.includes(`rel="canonical" href="${SITE_URL}${route}"`), `${route} has no canonical link`);
    assert.ok(html.includes(`property="og:url" content="${SITE_URL}${route}"`), `${route} has the wrong og:url`);
    const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(ld.url, `${SITE_URL}${route}`);
    descriptions.add(html.match(/<meta name="description" content="([^"]*)"/)?.[1]);
    const main = html.match(/<div id="root">[\s\S]*?<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
    assert.ok(main.includes(`>${title}</h1>`), `${route} has no h1`);
    assert.ok(stripHtmlText(main).length > 1000, `${route} has too little text`);
    assert.ok(sitemap.includes(`<loc>${SITE_URL}${route}</loc>`), `${route} is missing from the sitemap`);
  }
  assert.equal(descriptions.size, sections.length, 'Section descriptions must be unique');
});

check('internal links in HTML pages point to files that exist, and none use ?tab=', () => {
  const served = new Set(
    fs.readdirSync(distDir, { recursive: true }).map((file) => `/${file.replaceAll('\\', '/')}`),
  );
  const broken = new Set();
  for (const page of [...served].filter((file) => file.endsWith('.html'))) {
    const html = fs.readFileSync(path.join(distDir, page), 'utf8');
    for (const [, href] of html.matchAll(/<(?:a|link)\b[^>]*\shref="(\/[^"]*)"/g)) {
      const { pathname, searchParams } = new URL(href.replaceAll('&amp;', '&'), SITE_URL);
      const exists = pathname === '/' || pathname.startsWith('/api/') || served.has(pathname) || served.has(`${pathname}.html`);
      if (!exists || searchParams.has('tab')) broken.add(`${page} -> ${href}`);
    }
  }
  assert.deepEqual([...broken], []);
});

// 3. Validate OpenAPI 3.1.0 & RFC 9727 api-catalog
check('public/openapi.json OpenAPI 3.1.0 completeness', () => {
  const pubRaw = fs.readFileSync(path.join(publicDir, 'openapi.json'), 'utf8');

  const spec = JSON.parse(pubRaw);
  assert.equal(spec.openapi, '3.1.0');
  assert.equal(spec.info?.title, 'ui.md API');
  assert.ok(spec.info?.version);
  assert.ok(Array.isArray(spec.servers) && spec.servers.length >= 1);
  assert.ok(spec.info?.['x-rate-limit']?.requestsPerMinute > 0, 'Missing documented rate limit');
  assert.equal(spec.info?.['x-api-versioning']?.pathPrefix, '/api/v1', 'Missing x-api-versioning pathPrefix');
  assert.equal(spec.info?.['x-api-versioning']?.headerName, 'X-API-Version', 'Missing x-api-versioning headerName');
  assert.ok(spec.info?.['x-deprecation-policy']?.noticePeriodDays >= 180, 'Missing x-deprecation-policy noticePeriodDays');
  assert.ok(spec.info?.['x-deprecation-policy']?.headers?.includes('Deprecation'), 'Missing Deprecation header in policy');
  assert.ok(spec.info?.['x-deprecation-policy']?.headers?.includes('Sunset'), 'Missing Sunset header in policy');

  const problemSchema = spec.components?.schemas?.ProblemError;
  assert.ok(problemSchema, 'Missing ProblemError schema');
  for (const field of ['type', 'title', 'status', 'code', 'error', 'message', 'detail', 'resolution']) {
    assert.ok(problemSchema.required?.includes(field), `ProblemError missing required field "${field}"`);
  }
  assert.ok(problemSchema.properties?.code?.enum?.includes('rate_limit_exceeded'), 'ProblemError enum missing rate_limit_exceeded');

  const seenOpIds = new Set();
  let opCount = 0;
  for (const [route, pathItem] of Object.entries(spec.paths ?? {})) {
    if (route.startsWith('/api/')) {
      assert.ok(route.startsWith('/api/v1/'), `OpenAPI API route ${route} must use /api/v1/ prefix`);
    }
    for (const [method, op] of Object.entries(pathItem)) {
      if (!['get', 'post', 'put', 'patch', 'delete'].includes(method)) continue;
      opCount += 1;
      assert.match(op.operationId ?? '', /^[a-z][a-z0-9_]{2,63}$/, `Invalid operationId on ${method} ${route}`);
      assert.ok(!seenOpIds.has(op.operationId), `Duplicate operationId: ${op.operationId}`);
      seenOpIds.add(op.operationId);
      assert.ok(op.summary && op.summary.length >= 8, `Missing summary on ${route}`);
      assert.ok(op.description && op.description.length >= 20, `Missing description on ${route}`);
      assert.ok(op.responses?.['200'], `Missing 200 response on ${route}`);
      assert.ok(Array.isArray(op.parameters) && op.parameters.length >= 1, `Operation ${route} must declare >= 1 typed parameter`);
      for (const param of op.parameters) {
        assert.ok(param.schema?.type, `Parameter ${param.name} on ${route} missing schema.type`);
        assert.ok(param.description, `Parameter ${param.name} on ${route} missing description`);
      }
      if (route.startsWith('/api/v1/')) {
        const resp200Headers = op.responses?.['200']?.headers ?? {};
        for (const hName of ['RateLimit-Policy', 'RateLimit', 'API-Version', 'X-API-Version']) {
          assert.ok(resp200Headers[hName], `API route ${route} 200 response missing header ${hName}`);
        }
        assert.equal(
          op.responses?.['429']?.content?.['application/problem+json']?.schema?.$ref,
          '#/components/schemas/ProblemError',
          `API route ${route} missing 429 ProblemError response`,
        );
        assert.ok(op.responses?.['429']?.headers?.['Retry-After'], `API route ${route} 429 missing Retry-After header`);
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

// 4. Load proxy.ts + API handlers and test runtime behaviors
{
  const { default: proxy } = await loadTs('proxy.ts');
  const healthMod = await loadTs('api/health.ts');
  const mdMod = await loadTs('api/md.ts');
  const previewMod = await loadTs('api/preview.ts');
  const searchMod = await loadTs('api/search.ts');
  const packMod = await loadTs('api/pack.ts');
  const tokensMod = await loadTs('api/tokens.ts');
  const ogMod = await loadTs('api/og.ts');
  const fetchMod = await loadTs('api/_publicFetch.ts');

  const { API_SCHEMAS } = await loadTs('src/schemas/api.ts');
  const contract = await loadTs('api/_contract.ts');

  await checkAsync('JSON API responses and static feeds match their documented schemas', async () => {
    const get = async (mod, query) => (await mod.GET(new Request(`${SITE_URL}/api/x${query}`))).json();
    const ids = [];
    for (const [file, key] of Object.entries({ catalog: 'items', dictionary: 'terms', foundations: 'chapters', prompts: 'prompts', websites: 'websites', industries: 'industries', sounds: 'sounds', ecosystem: 'resources' })) {
      ids.push(JSON.parse(fs.readFileSync(path.join(publicDir, `${file}.json`), 'utf8'))[key][0].id);
    }
    const feed = (name) => JSON.parse(fs.readFileSync(path.join(publicDir, name), 'utf8'));
    const samples = [
      ['HealthResponse', await get(healthMod, '')],
      ['SearchResponse', await get(searchMod, '?q=glass&limit=50')],
      ['PromptPackResponse', await get(packMod, `?ids=${ids.join(',')}&format=json`)],
      ...(await Promise.all(contract.QUERY.tokens.preset.schema.enum.map(async (preset) => ['TokenPresetJsonResponse', await get(tokensMod, `?preset=${preset}&format=json`)]))),
      ['ProblemError', await get(searchMod, '?type=bogus')],
      ['CatalogFeedResponse', feed('catalog.json')],
      ['DictionaryFeedResponse', feed('dictionary.json')],
      ['FoundationsFeedResponse', feed('foundations.json')],
      ['PromptsFeedResponse', feed('prompts.json')],
      ['WebsitesFeedResponse', feed('websites.json')],
      ['IndustriesFeedResponse', feed('industries.json')],
      ['SoundsFeedResponse', feed('sounds.json')],
      ['StylesFeedResponse', feed('styles.json')],
      ['EcosystemFeedResponse', feed('ecosystem.json')],
    ];
    for (const [name, body] of samples) {
      // Problem details may carry extra members (RFC 9457). Everything else must be documented.
      const schema = name === 'ProblemError' ? API_SCHEMAS[name] : API_SCHEMAS[name].strict();
      const issue = schema.safeParse(body).error?.issues[0];
      assert.ok(!issue, `${name} ${issue?.path.join('.')}: ${issue?.message}`);
    }
  });

  check('code that runs on Vercel imports files with their .js extension', () => {
    const queue = ['proxy.ts', ...fs.readdirSync(path.join(rootDir, 'api')).filter((name) => name.endsWith('.ts')).map((name) => `api/${name}`)];
    const seen = new Set(queue);
    for (const file of queue) {
      const source = fs.readFileSync(path.join(rootDir, file), 'utf8');
      // `import type` is gone at run time, so it needs no extension.
      for (const [, target] of source.matchAll(/^(?:import|export)\s(?!type\s)[^;]*?from\s+'(\.[^']*)'/gm)) {
        assert.match(target, /\.js$/, `${file} imports ${target}`);
        const next = path.posix.join(path.posix.dirname(file), target).replace(/\.js$/, '.ts');
        if (!seen.has(next)) queue.push(next);
        seen.add(next);
      }
    }
    assert.ok(seen.has('src/brand/spec.ts'), 'The check did not follow the imports');
  });

  check('vercel.json API headers match the API contract', () => {
    const vc = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8'));
    for (const { key, value } of vc.headers.find((h) => h.source === '/api/:path*').headers) {
      assert.equal(value, contract.CORS_HEADERS[key], `vercel.json ${key} differs from api/_contract.ts`);
    }
  });

  const assertApiStdHeaders = (res, label) => {
    for (const h of [
      'ratelimit-policy',
      'x-ratelimit-limit',
      'api-version',
      'x-api-version',
    ]) {
      assert.ok(res.headers.get(h), `${label} missing header ${h}`);
    }
  };
  const assertDynamicRateLimitHeaders = (res, label) => {
    assertApiStdHeaders(res, label);
    for (const h of ['ratelimit', 'x-ratelimit-remaining', 'x-ratelimit-reset']) {
      assert.ok(res.headers.get(h), `${label} missing dynamic header ${h}`);
    }
  };

  // proxy.ts checks
  check('proxy.ts GET / Accept: text/markdown -> rewrite /api/md', () => {
    const res = proxy(new Request(`${SITE_URL}/`, { headers: { Accept: 'text/markdown' } }));
    assert.ok(res.headers.get('x-middleware-rewrite'), 'Expected a rewrite');
    assert.equal(res.headers.get('x-middleware-rewrite'), `${SITE_URL}/api/md`);
  });

  check('proxy.ts GET / Accept: text/html -> next with Vary: Accept', () => {
    const res = proxy(new Request(`${SITE_URL}/`, { headers: { Accept: 'text/html' } }));
    assert.equal(res.headers.get('x-middleware-next'), '1');
    assert.equal(res.headers.get('vary'), 'Accept');
  });

  await checkAsync('every entry page has its own Markdown file, and a wrong address is a Markdown 404', async () => {
    const read = (name) => JSON.parse(fs.readFileSync(path.join(publicDir, name), 'utf8'));
    const routes = [
      ...read('catalog.json').items.map((e) => `/patterns/${e.id}`),
      ...read('dictionary.json').terms.map((e) => `/dictionary/${e.id}`),
      ...read('foundations.json').chapters.map((e) => `/hig/${e.id}`),
      ...read('industries.json').industries.map((e) => `/industries/${e.id}`),
    ];
    for (const route of routes) {
      const res = proxy(new Request(`${SITE_URL}${route}`, { headers: { Accept: 'text/markdown' } }));
      assert.equal(res.headers.get('x-middleware-rewrite'), `${SITE_URL}${route}.md`, `${route} has no Markdown version`);
      assert.match(res.headers.get('content-type') ?? '', /text\/markdown/);
      const h1 = fs.readFileSync(path.join(distDir, `${route}.html`), 'utf8').match(/<h1[^>]*>([\s\S]+?)<\/h1>/)[1];
      const md = fs.readFileSync(path.join(distDir, `${route}.md`), 'utf8');
      assert.ok(md.startsWith(`# ${h1.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&amp;', '&')}\n`), `${route}.md is about something else`);
    }
    // An ID from another collection, and one that does not exist.
    for (const wrong of ['/patterns/apple-hig', '/patterns/nonexistent', '/hig/hit-slop']) {
      const res = proxy(new Request(`${SITE_URL}${wrong}`, { headers: { Accept: 'text/markdown' } }));
      assert.equal(res.status, 404, `${wrong} should be a 404`);
      assert.match(res.headers.get('content-type') ?? '', /text\/markdown/);
    }
    for (const { path: section } of sections) {
      const res = proxy(new Request(`${SITE_URL}${section}`, { headers: { Accept: 'text/markdown' } }));
      assert.equal(res.headers.get('x-middleware-rewrite'), `${SITE_URL}/api/md`, `${section} has no Markdown version`);
    }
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

  check('the developer page documents every endpoint and error code', () => {
    const html = fs.readFileSync(path.join(distDir, 'developers.html'), 'utf8');
    for (const slug of contract.API_SLUGS) assert.ok(html.includes(`<code>GET /api/v1/${slug}</code>`), `Missing endpoint ${slug}`);
    for (const code of contract.ERROR_CODES) assert.ok(html.includes(`id="error-${code}"`), `Missing error ${code}`);
  });

  check('proxy.ts GET /api/search -> next passthrough', () => {
    const res = proxy(new Request(`${SITE_URL}/api/search?q=glass`));
    assert.equal(res.headers.get('x-middleware-next'), '1');
  });

  check('proxy.ts GET /api/v1/health -> rewrite /api/health', () => {
    const res = proxy(new Request(`${SITE_URL}/api/v1/health`));
    assert.ok(res.headers.get('x-middleware-rewrite'), 'Expected a rewrite');
    assert.equal(res.headers.get('x-middleware-rewrite'), `${SITE_URL}/api/health`);
  });

  check('proxy.ts GET /api/v1/search?q=glass -> rewrite preserves query string', () => {
    const res = proxy(
      new Request(`${SITE_URL}/api/v1/search?q=glass`, { headers: { 'X-API-Version': '2026-01-01' } }),
    );
    assert.ok(res.headers.get('x-middleware-rewrite'), 'Expected a rewrite');
    assert.equal(res.headers.get('x-middleware-rewrite'), `${SITE_URL}/api/search?q=glass`);
  });

  await checkAsync('proxy.ts POST /api/v1/search -> 405 problem+json with rate-limit/version headers', async () => {
    const res = proxy(new Request(`${SITE_URL}/api/v1/search`, { method: 'POST' }));
    assert.equal(res.status, 405);
    assert.match(res.headers.get('content-type') ?? '', /^application\/problem\+json/i);
    assertDynamicRateLimitHeaders(res, 'POST /api/v1/search');
    assert.equal((await res.json()).code, 'method_not_allowed');
  });

  await checkAsync('proxy.ts GET /api/v1/nonexistent -> 404 problem+json with rate-limit/version headers', async () => {
    const res = proxy(new Request(`${SITE_URL}/api/v1/nonexistent`));
    assert.equal(res.status, 404);
    assert.match(res.headers.get('content-type') ?? '', /^application\/problem\+json/i);
    assertDynamicRateLimitHeaders(res, 'GET /api/v1/nonexistent');
    assert.equal((await res.json()).code, 'endpoint_not_found');
  });

  await checkAsync('proxy.ts invalid X-API-Version -> 400 invalid_parameter', async () => {
    const res = proxy(
      new Request(`${SITE_URL}/api/v1/search`, { headers: { 'X-API-Version': 'v99' } }),
    );
    assert.equal(res.status, 400);
    assert.match(res.headers.get('content-type') ?? '', /^application\/problem\+json/i);
    assertDynamicRateLimitHeaders(res, 'invalid X-API-Version');
    assert.equal((await res.json()).code, 'invalid_parameter');
  });

  await checkAsync('proxy.ts dynamic per-IP rate-limit countdown & 429 enforcement', async () => {
    const reqA1 = proxy(
      new Request(`${SITE_URL}/api/v1/health`, { headers: { 'x-real-ip': '198.51.100.10' } }),
    );
    assertDynamicRateLimitHeaders(reqA1, 'ipA req1');
    assert.equal(reqA1.headers.get('x-ratelimit-remaining'), '119');
    assert.match(reqA1.headers.get('ratelimit') ?? '', /^"default";r=119;t=\d+$/);

    const reqA2 = proxy(
      new Request(`${SITE_URL}/api/v1/health`, { headers: { 'x-real-ip': '198.51.100.10' } }),
    );
    assert.equal(reqA2.headers.get('x-ratelimit-remaining'), '118');
    assert.match(reqA2.headers.get('ratelimit') ?? '', /^"default";r=118;t=\d+$/);

    const reqB1 = proxy(
      new Request(`${SITE_URL}/api/health`, { headers: { 'x-real-ip': '198.51.100.11' } }),
    );
    assert.equal(reqB1.headers.get('x-ratelimit-remaining'), '119');

    for (let i = 0; i < 120; i += 1) {
      const ok = proxy(
        new Request(`${SITE_URL}/api/v1/health`, { headers: { 'x-real-ip': '198.51.100.20' } }),
      );
      assert.equal(ok.status, 200, `Expected 200 on request #${i + 1}`);
    }
    const over = proxy(
      new Request(`${SITE_URL}/api/v1/health`, { headers: { 'x-real-ip': '198.51.100.20' } }),
    );
    assert.equal(over.status, 429);
    assert.match(over.headers.get('content-type') ?? '', /^application\/problem\+json/i);
    assert.equal(over.headers.get('x-ratelimit-remaining'), '0');
    assert.match(over.headers.get('ratelimit') ?? '', /^"default";r=0;t=\d+$/);
    assert.match(over.headers.get('retry-after') ?? '', /^\d+$/);
    assert.equal((await over.json()).code, 'rate_limit_exceeded');
  });

  for (const slug of ['/about', '/contact', '/accessibility', '/privacy', '/developers', '/cli']) {
    await checkAsync(`proxy.ts GET ${slug} Accept: text/markdown -> 200 Markdown`, async () => {
      const mdRes = proxy(new Request(`${SITE_URL}${slug}`, { headers: { Accept: 'text/markdown' } }));
      assert.equal(mdRes.headers.get('x-middleware-rewrite'), `${SITE_URL}${slug}.md`);
      const mdBody = fs.readFileSync(path.join(distDir, `${slug}.md`), 'utf8');
      const h1 = fs.readFileSync(path.join(distDir, `${slug}.html`), 'utf8').match(/<h1>([\s\S]+?)<\/h1>/)[1];
      assert.ok(mdBody.startsWith(`# ${h1.replaceAll('&amp;', '&')}\n`), `${slug}.md does not start with the page heading`);
      assert.equal(mdRes.status, 200);
      assert.match(mdRes.headers.get('content-type') ?? '', /^text\/markdown/i);
      assert.equal(mdRes.headers.get('vary'), 'Accept');
      assert.ok(mdBody.length >= 400, `Expected >= 400 chars for ${slug} md, got ${mdBody.length}`);
      assert.doesNotMatch(mdBody, EMAIL_ADDRESS, 'Must not show an email address');
    });

    check(`proxy.ts GET ${slug} Accept: text/html -> next with Vary: Accept`, () => {
      const htmlRes = proxy(new Request(`${SITE_URL}${slug}`, { headers: { Accept: 'text/html' } }));
      assert.equal(htmlRes.headers.get('x-middleware-next'), '1');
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
    for (const ref of ['/llms.txt', '/sitemap.xml', '/openapi.json', '/developers', ...sections.map((s) => s.path)]) {
      assert.ok(notFoundBody.includes(ref), `404 Markdown missing ${ref} link`);
    }
  });

  // Direct API handler tests
  await checkAsync('api/health GET -> 200 ok with version, rate_limit, and headers', async () => {
    const res = await healthMod.GET();
    assert.equal(res.status, 200);
    assertApiStdHeaders(res, 'api/health');
    const body = await res.json();
    assert.equal(body.status, 'ok');
    assert.equal(body.api_version, 'v1');
    assert.equal(body.api_version_date, '2026-01-01');
    assert.ok(body.endpoints?.includes('/api/v1/health'), 'health endpoints missing /api/v1/health');
    assert.ok(body.totals.patterns >= 165);
    assert.ok(body.totals.dictionary >= 25, `Expected >= 25 dictionary terms, got ${body.totals.dictionary}`);
  });

  await checkAsync('api/md GET -> standard headers', async () => {
    const mdRes = await mdMod.GET(new Request(`${SITE_URL}/api/md`));
    assert.equal(mdRes.status, 200);
    assertApiStdHeaders(mdRes, 'api/md');
  });

  check('api/preview only fetches public addresses', () => {
    const blocked = ['127.0.0.1', '10.1.2.3', '100.64.0.1', '169.254.169.254', '172.16.0.1', '192.168.1.1', '0.0.0.0', '224.0.0.1', '255.255.255.255', '::', '::1', '::ffff:10.0.0.1', '::ffff:a00:1', '64:ff9b::a9fe:a9fe', 'fc00::1', 'fe80::1', 'ff02::1', '2001:db8::1', '2002:7f00:1::', 'not-an-address'];
    for (const address of blocked) assert.equal(fetchMod.isPublicAddress(address), false, address);
    for (const address of ['1.1.1.1', '172.32.0.1', '2606:4700:4700::1111']) assert.equal(fetchMod.isPublicAddress(address), true, address);

    const badUrls = ['http://example.com/', 'https://example.com:8443/', 'https://user:pass@example.com/', 'https://localhost/', 'https://localhost./', 'https://127.0.0.1/', 'https://2130706433/', 'https://0x7f.1/', 'https://[::1]/', 'https://[::ffff:127.0.0.1]/', 'file:///etc/passwd', 'example.com'];
    for (const url of badUrls) assert.equal(fetchMod.isPublicUrl(url), false, url);
    for (const url of ['https://example.com/a.png', 'https://example.com:443/']) assert.equal(fetchMod.isPublicUrl(url), true, url);
  });

  await checkAsync('api/preview checks the address that a host name resolves to', async () => {
    const lookup = (host) => new Promise((resolve) => fetchMod.publicLookup(host, { all: true }, (error) => resolve(error?.message)));
    assert.match((await lookup('localhost')) ?? '', /does not resolve to a public address/);
  });

  check('api/preview trusts the bytes of an image, not its stated type', () => {
    const bytes = (...parts) => Buffer.concat(parts.map((part) => (typeof part === 'string' ? Buffer.from(part, 'latin1') : Buffer.from(part))));
    for (const [data, type] of [
      [bytes('\x89PNG\r\n\x1a\n', 'data'), 'image/png'],
      [bytes([0xff, 0xd8, 0xff, 0xe0]), 'image/jpeg'],
      [bytes('RIFF', [1, 2, 3, 4], 'WEBP'), 'image/webp'],
      [bytes([0, 0, 0, 32], 'ftypavif'), 'image/avif'],
      [bytes('GIF89a'), 'image/gif'],
      [bytes('<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"/>'), null],
      [bytes('<!doctype html>'), null],
      [bytes(''), null],
    ]) assert.equal(previewMod.rasterType(data), type);
    const image = (content) => previewMod.extractMetaImage(`<meta property="og:image" content="${content}">`, 'https://example.com/page');
    assert.equal(image('/og?a=1&amp;b=2'), 'https://example.com/og?a=1&b=2');
  });

  check('SVG responses cannot run scripts, and api/og answers OPTIONS', () => {
    assert.match(contract.SVG_HEADERS['Content-Security-Policy'], /default-src 'none'.*sandbox/);
    assert.equal(ogMod.OPTIONS().status, 204);
  });

  check('Accept picks Markdown only when it ranks first', () => {
    for (const [accept, markdown] of [
      ['text/markdown', true],
      ['text/markdown, text/html;q=0.8', true],
      ['text/html, text/markdown;q=0.5', false],
      ['application/json, text/markdown;q=0.5', false],
      ['text/markdown;q=0', false],
      ['*/*', false],
      [null, false],
    ]) assert.equal(contract.prefersMarkdown(accept), markdown, String(accept));
  });

  await checkAsync('errors shorten what the caller sent, and /api/search.html is not an endpoint', async () => {
    const long = 'x'.repeat(5000);
    for (const res of [
      proxy(new Request(`${SITE_URL}/api/${long}`)),
      proxy(new Request(`${SITE_URL}/api/v1/health`, { headers: { 'X-API-Version': long } })),
      await searchMod.GET(new Request(`${SITE_URL}/api/search?type=${long}`)),
      await previewMod.GET(new Request(`${SITE_URL}/api/preview?id=${long}`)),
    ]) assert.ok((await res.text()).length < 3000, 'An error repeats a long value');
    assert.equal(proxy(new Request(`${SITE_URL}/api/search.html`)).status, 404);
  });

  await checkAsync('api/preview missing & unknown id -> 400 / 404 problem+json', async () => {
    const r400 = await previewMod.GET(new Request(`${SITE_URL}/api/preview`));
    assert.equal(r400.status, 400);
    assertApiStdHeaders(r400, 'api/preview 400');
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
    assertApiStdHeaders(rBadType, 'api/search 400');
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
    assertApiStdHeaders(rOk, 'api/search 200');
    const okBody = await rOk.json();
    assert.ok(okBody.returned <= 3 && okBody.returned > 0);

    const rDict = await searchMod.GET(new Request(`${SITE_URL}/api/search?type=dictionary&q=make+it+pop`));
    assert.equal(rDict.status, 200);
    const dictBody = await rDict.json();
    assert.ok(dictBody.returned >= 1 && dictBody.results.some((r) => r.id === 'visual-hierarchy'));
  });

  check('every API endpoint answers HEAD like GET', () => {
    for (const mod of [tokensMod, packMod]) assert.equal(mod.HEAD, mod.GET);
    for (const slug of contract.API_SLUGS) {
      assert.match(fs.readFileSync(path.join(rootDir, 'api', `${slug}.ts`), 'utf8'), /export (\{ GET as HEAD \}|.*function HEAD\b)/, `api/${slug}.ts`);
    }
  });

  await checkAsync('api/tokens validation & happy path', async () => {
    const rBadPreset = tokensMod.GET(new Request(`${SITE_URL}/api/tokens?preset=bad`));
    assert.equal(rBadPreset.status, 400);
    assertApiStdHeaders(rBadPreset, 'api/tokens 400');
    assert.match(rBadPreset.headers.get('content-type') ?? '', /^application\/problem\+json/i);
    assert.equal((await rBadPreset.json()).code, 'invalid_parameter');

    const rBadFormat = tokensMod.GET(new Request(`${SITE_URL}/api/tokens?format=yaml`));
    assert.equal(rBadFormat.status, 400);
    assert.equal((await rBadFormat.json()).code, 'invalid_parameter');

    const rOk = tokensMod.GET(new Request(`${SITE_URL}/api/tokens?preset=apple-hig&format=json`));
    assert.equal(rOk.status, 200);
    assertApiStdHeaders(rOk, 'api/tokens 200');
    assert.equal((await rOk.json()).preset, 'apple-hig');
  });

  await checkAsync('api/pack validation, 404 missing IDs & happy path', async () => {
    const rBadFmt = await packMod.GET(new Request(`${SITE_URL}/api/pack?ids=overshoot-toggle&format=xml`));
    assert.equal(rBadFmt.status, 400);
    assertApiStdHeaders(rBadFmt, 'api/pack 400');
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

    const usage = await packMod.GET(new Request(`${SITE_URL}/api/pack?format=json`));
    assert.ok(API_SCHEMAS.PromptPackUsageResponse.strict().safeParse(await usage.json()).success, 'The usage answer does not match its schema');

    for (const [hex, status] of [['#07e', 200], ['#07ef', 200], ['#0071e3', 200], ['#0071e3ff', 200], ['#12345', 400], ['#1234567', 400]]) {
      const res = await packMod.GET(new Request(`${SITE_URL}/api/pack?ids=overshoot-toggle&accent=${encodeURIComponent(hex)}`));
      assert.equal(res.status, status, `accent ${hex} returned ${res.status}`);
    }

    const r404 = await packMod.GET(new Request(`${SITE_URL}/api/pack?ids=nonexistent-id-xyz`));
    assert.equal(r404.status, 404);
    assert.match(r404.headers.get('content-type') ?? '', /^application\/problem\+json/i);
    const errBody = await r404.json();
    assert.equal(errBody.code, 'items_not_found');
    assert.deepEqual(errBody.missing_ids, ['nonexistent-id-xyz']);

    const rOk = await packMod.GET(new Request(`${SITE_URL}/api/pack?ids=overshoot-toggle&format=json`));
    assert.equal(rOk.status, 200);
    assertApiStdHeaders(rOk, 'api/pack 200');
    assert.equal((await rOk.json()).matchedCount, 1);
  });

  await checkAsync('api/search "Bundle top results" links resolve fully in api/pack for every type', async () => {
    for (const type of ['pattern', 'dictionary', 'sound', 'style', 'font', 'foundation', 'prompt', 'website', 'industry', 'ecosystem']) {
      const md = await (await searchMod.GET(new Request(`${SITE_URL}/api/search?type=${type}&format=md`))).text();
      const link = md.match(/Bundle top results: `([^`]+)`/)?.[1];
      assert.ok(link, `No bundle link for type=${type}`);
      const res = await packMod.GET(new Request(`${SITE_URL}${link}&format=json`));
      assert.equal(res.status, 200, `type=${type} bundle link returned ${res.status}`);
      assert.deepEqual((await res.json()).missingIds, [], `type=${type} bundle link has unmatched IDs`);
    }
  });
}

// 5. CLI smoke tests
check('CLI uimd.mjs and agent-ui-library.mjs alias --help and --version', () => {
  const cliPath = path.join(rootDir, 'packages', 'cli', 'bin', 'uimd.mjs');
  const aliasPath = path.join(rootDir, 'packages', 'cli', 'bin', 'agent-ui-library.mjs');
  const helpOut = execFileSync(process.execPath, [cliPath, '--help'], { encoding: 'utf8' });
  for (const cmd of ['health', 'search', 'pack', 'tokens', 'openapi']) {
    assert.ok(helpOut.includes(cmd), `CLI --help missing command "${cmd}"`);
  }
  for (const { id } of INDUSTRY_LOOKS) {
    assert.match(helpOut, new RegExp(`[ |]${id}( |$)`, 'm'), `CLI --help missing look "${id}"`);
  }
  const verOut = execFileSync(process.execPath, [cliPath, '--version'], { encoding: 'utf8' });
  assert.match(verOut, /^uimd v\d+\.\d+\.\d+/);
  const aliasVer = execFileSync(process.execPath, [aliasPath, '--version'], { encoding: 'utf8' });
  assert.match(aliasVer, /^uimd v\d+\.\d+\.\d+/);
});

await checkAsync('CLI sends the right request, and reports errors as documented', async () => {
  const cliPath = path.join(rootDir, 'packages', 'cli', 'bin', 'uimd.mjs');
  const requests = [];
  const server = http.createServer((req, res) => {
    requests.push(req.url);
    if (req.url.startsWith('/base/api/v1/health')) res.writeHead(502, { 'Content-Type': 'text/html' }).end('<h1>Bad gateway</h1>');
    else res.end('{}');
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const run = (...args) =>
    new Promise((resolve) => {
      const base = `http://127.0.0.1:${server.address().port}/base/?x=1#y`;
      execFile(process.execPath, [cliPath, ...args, '--base-url', base], (error, stdout, stderr) => resolve({ code: error?.code ?? 0, stdout, stderr }));
    });
  try {
    assert.equal((await run('pack', 'bistro', '--look', 'minimal', '--name', '-x-', '--json')).code, 0);
    assert.equal(requests.at(-1), '/base/api/v1/pack?ids=bistro&name=-x-&look=minimal&format=json');
    await run('search', 'glass', '--limit', '-5');
    assert.equal(requests.at(-1), '/base/api/v1/search?q=glass&limit=-5&format=md');
    const down = await run('health', '--json');
    assert.equal(down.code, 1);
    assert.equal(JSON.parse(down.stderr).status, 502);
    const sent = requests.length;
    for (const args of [['search', 'x', '--limt', '5'], ['search', 'x', '--limit', '--json'], ['health', '--json=1'], ['nope'], ['pack']]) {
      assert.equal((await run(...args)).code, 2, args.join(' '));
    }
    assert.equal(requests.length, sent, 'A usage error still sent a request');
  } finally {
    server.close();
  }
});

check('published CLI package has zero dependencies', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'packages', 'cli', 'package.json'), 'utf8'));
  for (const field of ['dependencies', 'optionalDependencies', 'peerDependencies']) {
    assert.deepEqual(Object.keys(pkg[field] ?? {}), [], `packages/cli/package.json must not declare ${field}`);
  }
  const rootPkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
  assert.equal(rootPkg.private, true, 'The website package must stay private');
});

check('no stale agent-ui-library-three.vercel.app references in public docs or metadata', () => {
  const relFiles = [
    'dist/index.html',
    'public/openapi.json',
    'public/.well-known/api-catalog',
    'public/.well-known/agent-skills/index.json',
    'public/llms.txt',
    'public/llms-full.txt',
    'public/sitemap.xml',
    'public/robots.txt',
    'dist/developers.html',
    'dist/cli.html',
    'dist/about.html',
    'dist/contact.html',
    'dist/privacy.html',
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
  assert.deepEqual(locs.slice(0, 7), [
    `${SITE_URL}/`,
    `${SITE_URL}/developers`,
    `${SITE_URL}/cli`,
    `${SITE_URL}/about`,
    `${SITE_URL}/contact`,
    `${SITE_URL}/accessibility`,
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
  for (const ref of ['/openapi.json', '/.well-known/api-catalog', '/developers', '/cli', '/api/v1/health', '/about', '/contact', '/privacy']) {
    assert.ok(llms.includes(`${SITE_URL}${ref}`), `llms.txt missing ${ref}`);
  }
  const entryLinks = [...llms.matchAll(/\]\(https:\/\/uimd\.dev(\/(?:patterns|dictionary|hig|industries)\/[^)]+)\)/g)].map((m) => m[1]);
  assert.ok(entryLinks.length > 200, `llms.txt links to only ${entryLinks.length} entry pages`);
  for (const link of entryLinks) assert.ok(fs.existsSync(path.join(distDir, link)), `llms.txt links to ${link}, which the build did not write`);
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
  assert.equal(manifest.endpoints?.healthApi, `${SITE_URL}/api/v1/health`);
  for (const s of manifest.skills) {
    assert.match(s.digest ?? '', /^sha256-[0-9a-f]{64}$/, `Missing/invalid digest on skill ${s.name}`);
    const filePath = path.join(rootDir, 'skills', s.name, 'SKILL.md');
    const actualDigest = `sha256-${crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex')}`;
    assert.equal(s.digest, actualDigest, `Digest mismatch for skill ${s.name}`);
  }
});

check('the IndexNow key file holds its own name', () => {
  const keys = fs.readdirSync(publicDir).filter((name) => /^[0-9a-f]{32}\.txt$/.test(name));
  assert.equal(keys.length, 1, 'public/ must hold one IndexNow key file');
  assert.equal(fs.readFileSync(path.join(publicDir, keys[0]), 'utf8'), keys[0].replace('.txt', ''));
});

check('vercel.json security headers, enforced CSP, and API maxDuration', () => {
  const vc = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8'));
  // Vercel rejects a custom proxy next to a framework preset that builds its own middleware, such as Astro's.
  assert.equal(vc.framework, null, 'framework must stay null while vercel.json sets proxy');
  const maxDur = vc.functions?.['api/*.ts']?.maxDuration;
  assert.ok(typeof maxDur === 'number' && maxDur > 0 && maxDur <= 30, `Expected maxDuration <= 30, got ${maxDur}`);
  const globalHeaders = vc.headers?.find((h) => h.source === '/(.*)')?.headers ?? [];
  const headerMap = new Map(globalHeaders.map((h) => [h.key.toLowerCase(), h.value]));
  assert.equal(headerMap.get('x-content-type-options'), 'nosniff');
  assert.equal(headerMap.get('x-frame-options'), 'DENY');
  assert.ok(headerMap.get('referrer-policy'), 'Missing Referrer-Policy');
  assert.ok(headerMap.get('permissions-policy'), 'Missing Permissions-Policy');
  const cspRule = vc.headers?.find((h) => h.headers.some((x) => x.key === 'Content-Security-Policy'));
  const csp = cspRule?.headers.find((x) => x.key === 'Content-Security-Policy')?.value ?? '';
  assert.match(csp, /script-src 'self'(;|$)/, 'CSP must allow scripts from this origin only');
  assert.deepEqual(cspRule?.has, [{ type: 'host', value: new URL(SITE_URL).host }], 'CSP must be enforced on the production host');
  const apiHeaders = vc.headers?.find((h) => h.source === '/api/:path*')?.headers ?? [];
  const apiHeaderMap = new Map(apiHeaders.map((h) => [h.key.toLowerCase(), h.value]));
  for (const k of ['api-version', 'x-api-version', 'ratelimit-policy', 'x-ratelimit-limit']) {
    assert.ok(apiHeaderMap.get(k), `vercel.json /api/:path* missing header ${k}`);
  }
  for (const k of ['ratelimit', 'x-ratelimit-remaining', 'x-ratelimit-reset']) {
    assert.equal(apiHeaderMap.get(k), undefined, `vercel.json /api/:path* must not hardcode dynamic header ${k}`);
  }
});

check('every pattern, dictionary term, guideline, and template has an indexable page in the sitemap', () => {
  const sitemap = fs.readFileSync(path.join(publicDir, 'sitemap.xml'), 'utf8');
  const read = (name) => JSON.parse(fs.readFileSync(path.join(publicDir, name), 'utf8'));
  const entries = [
    ...read('catalog.json').items.map((e) => [`/patterns/${e.id}`, e.title]),
    ...read('dictionary.json').terms.map((e) => [`/dictionary/${e.id}`, e.term]),
    ...read('foundations.json').chapters.map((e) => [`/hig/${e.id}`, e.title]),
    ...read('industries.json').industries.map((e) => [`/industries/${e.id}`, e.name]),
  ];
  const titles = new Set();
  for (const [route, name] of entries) {
    const html = fs.readFileSync(path.join(distDir, `${route}.html`), 'utf8');
    assert.ok(html.includes(`<link rel="canonical" href="${SITE_URL}${route}"`), `${route} has no canonical link`);
    assert.ok(sitemap.includes(`<loc>${SITE_URL}${route}</loc>`), `${route} is missing from the sitemap`);
    assert.ok(stripHtmlText(html).length > 600, `${route} (${name}) has too little text`);
    titles.add(html.match(/<title>([^<]*)<\/title>/)?.[1]);
  }
  assert.equal(titles.size, entries.length, 'Page titles must be unique');
  const pageDates = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/pageDates.json'), 'utf8'));
  for (const [route] of entries) {
    const html = fs.readFileSync(path.join(distDir, `${route}.html`), 'utf8');
    const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(ld['@graph'][0].dateModified, pageDates[route].date, `${route} has the wrong dateModified`);
  }
});

check('HTML pages contain zero executable inline script tags', () => {
  const htmlFiles = fs
    .readdirSync(distDir, { recursive: true })
    .filter((file) => file.endsWith('.html'))
    .map((file) => path.join(distDir, file));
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

check('one version number across package.json, package-lock.json, OpenAPI, JSON feeds, JSON-LD, and the API', () => {
  const { version } = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
  const lock = JSON.parse(fs.readFileSync(path.join(rootDir, 'package-lock.json'), 'utf8'));
  assert.equal(lock.version, version);
  const cli = JSON.parse(fs.readFileSync(path.join(rootDir, 'packages', 'cli', 'package.json'), 'utf8'));
  assert.equal(cli.version, version, 'packages/cli/package.json version differs');
  assert.equal(lock.packages[''].version, version);
  assert.equal(JSON.parse(fs.readFileSync(path.join(publicDir, 'openapi.json'), 'utf8')).info.version, version);
  for (const name of ['catalog', 'dictionary', 'foundations', 'prompts', 'ecosystem', 'websites', 'industries', 'sounds', 'styles']) {
    const feed = JSON.parse(fs.readFileSync(path.join(publicDir, `${name}.json`), 'utf8'));
    assert.equal(feed.version, version, `public/${name}.json version differs`);
  }
  assert.ok(indexHtml.includes(`"softwareVersion": "${version}"`), 'index.html softwareVersion differs');
  assert.ok(fs.readFileSync(path.join(rootDir, 'api', '_version.ts'), 'utf8').includes(`'${version}'`), 'api/_version.ts differs');
});

check('favicon assets exist and HTML pages declare icon links', () => {
  for (const name of ['favicon.svg', 'favicon.ico', 'favicon-32x32.png', 'apple-touch-icon.png']) {
    const fp = path.join(publicDir, name);
    assert.ok(fs.existsSync(fp), `Missing public/${name}`);
    assert.ok(fs.statSync(fp).size > 0, `Empty public/${name}`);
  }
  for (const fp of [path.join(distDir, 'index.html'), path.join(distDir, 'developers.html')]) {
    const html = fs.readFileSync(fp, 'utf8');
    assert.ok(html.includes('href="/favicon.svg"'), `${path.basename(fp)} missing /favicon.svg`);
    assert.ok(html.includes('href="/favicon.ico"'), `${path.basename(fp)} missing /favicon.ico`);
    assert.ok(html.includes('href="/apple-touch-icon.png"'), `${path.basename(fp)} missing /apple-touch-icon.png`);
  }
});

if (errors.length > 0) {
  console.error(`\nAgentic verification FAILED (${errors.length} errors).`);
  process.exit(1);
}
console.log('\nAll Is Agentic local checks PASSED.');
