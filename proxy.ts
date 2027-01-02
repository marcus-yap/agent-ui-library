import { ipAddress, next, rewrite } from '@vercel/functions';
import {
  API_SLUGS,
  API_SUMMARIES,
  API_VERSION,
  API_VERSION_DATE,
  CORS_HEADERS,
  QUERY,
  RATE_LIMIT_MAX,
  RATE_LIMIT_WINDOW_SECONDS,
  SUPPORTED_API_VERSIONS,
  prefersMarkdown,
  type ApiSlug,
  type QueryParam,
} from './api/_contract.js';
import { ENTRY_IDS } from './api/_entryIds.js';
import { jsonProblemError } from './api/_errors.js';
import { SECTIONS } from './src/collections.js';
import { SITE_PAGES } from './src/site.js';

const RATE_LIMIT_WINDOW_MS = RATE_LIMIT_WINDOW_SECONDS * 1000;
const MAX_RATE_LIMIT_BUCKETS = 2000;

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

const rateLimitBuckets = new Map<string, RateLimitBucket>();

function getClientIp(request: Request): string {
  const ip = ipAddress(request);
  if (ip) return ip;
  const xff = request.headers.get('x-forwarded-for');
  if (xff) {
    const first = xff.split(',')[0]?.trim();
    if (first) return first;
  }
  return 'anonymous';
}

function consumeRateLimit(ip: string, now = Date.now()): {
  allowed: boolean;
  remaining: number;
  resetSeconds: number;
  headers: Record<string, string>;
} {
  if (rateLimitBuckets.size >= MAX_RATE_LIMIT_BUCKETS) {
    for (const [k, v] of rateLimitBuckets) {
      if (now >= v.resetAt) rateLimitBuckets.delete(k);
    }
    if (rateLimitBuckets.size >= MAX_RATE_LIMIT_BUCKETS) {
      const oldestKey = rateLimitBuckets.keys().next().value;
      if (oldestKey !== undefined) rateLimitBuckets.delete(oldestKey);
    }
  }

  let bucket = rateLimitBuckets.get(ip);
  if (!bucket || now >= bucket.resetAt) {
    bucket = { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS };
    rateLimitBuckets.set(ip, bucket);
  } else {
    bucket.count += 1;
  }

  const remaining = Math.max(0, RATE_LIMIT_MAX - bucket.count);
  const resetSeconds = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));

  return {
    allowed: bucket.count <= RATE_LIMIT_MAX,
    remaining,
    resetSeconds,
    headers: {
      'API-Version': API_VERSION_DATE,
      'X-API-Version': API_VERSION,
      'RateLimit-Policy': `"default";q=${RATE_LIMIT_MAX};w=${RATE_LIMIT_WINDOW_SECONDS}`,
      'RateLimit': `"default";r=${remaining};t=${resetSeconds}`,
      'X-RateLimit-Limit': String(RATE_LIMIT_MAX),
      'X-RateLimit-Remaining': String(remaining),
      'X-RateLimit-Reset': String(resetSeconds),
    },
  };
}

const ALL_AVAILABLE_API_ENDPOINTS = [
  ...API_SLUGS.map((slug) => `/api/v1/${slug}`),
  ...API_SLUGS.map((slug) => `/api/${slug}`),
];
const KNOWN_API_PATHS = new Set(ALL_AVAILABLE_API_ENDPOINTS);

const MARKDOWN_HEADERS = {
  'Content-Type': 'text/markdown; charset=utf-8',
  'Vary': 'Accept',
  'Access-Control-Allow-Origin': '*',
};

const SECTION_LIST = Object.values(SECTIONS);
const SECTION_PATHS = new Set<string>(SECTION_LIST.map((section) => section.path));
const SITE_PAGE_PATHS = new Set(SITE_PAGES.map((page) => page.path));
/** Pages for one entry, such as /patterns/hit-slop. */
const ENTRY_PATHS = new Set(Object.entries(ENTRY_IDS).flatMap(([folder, ids]) => ids.map((id) => `/${folder}/${id}`)));

const FEED_LINKS = [
  ['/llms.txt', 'Compact LLM index'],
  ['/llms-full.txt', 'Complete single-file reference'],
  ['/openapi.json', 'OpenAPI 3.1.0 specification'],
  ['/.well-known/api-catalog', 'RFC 9727 API catalog'],
  ['/catalog.json', 'Pattern catalog JSON'],
  ['/websites.json', 'Curated websites JSON'],
  ['/industries.json', 'Industry templates JSON'],
  ['/sitemap.xml', 'Full sitemap'],
];

/** The endpoint with its first query parameter set to the documented example. */
function exampleUrl(slug: ApiSlug): string {
  const params: Record<string, QueryParam> = slug in QUERY ? QUERY[slug as keyof typeof QUERY] : {};
  const [first] = Object.entries(params);
  return `/api/v1/${slug}${first ? `?${first[0]}=${encodeURI(String(first[1].example))}` : ''}`;
}

function notFoundMarkdown(pathname: string): string {
  const link = (href: string, text: string) => `- [\`${href}\`](${href}) — ${text}`;
  return [
    '# 404 — Not Found',
    '',
    `No resource exists at \`${pathname}\`.`,
    '',
    '## Pages',
    '',
    ...[...SECTION_LIST, ...SITE_PAGES].map((page) => link(page.path, page.label)),
    '',
    '## API endpoints',
    '',
    ...API_SLUGS.map((slug) => link(exampleUrl(slug), API_SUMMARIES[slug])),
    '',
    '## Machine-readable files',
    '',
    ...FEED_LINKS.map(([href, text]) => link(href, text)),
    '',
  ].join('\n');
}

export default function proxy(request: Request): Response {
  const url = new URL(request.url);
  const accept = request.headers.get('accept');
  const wantsMd = prefersMarkdown(accept);
  const normPath = url.pathname.replace(/\/+$/, '').replace(/\.html$/, '') || '/';

  if (normPath === '/api' || normPath.startsWith('/api/')) {
    const method = request.method.toUpperCase();
    if (method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const rl = consumeRateLimit(getClientIp(request));
    if (!rl.allowed) {
      return jsonProblemError({
        status: 429,
        code: 'rate_limit_exceeded',
        title: 'Rate Limit Exceeded',
        detail: 'Too many requests from this IP within the current 60-second window.',
        resolution: `Wait ${rl.resetSeconds} seconds (see Retry-After) before retrying, or cache static JSON feeds such as /catalog.json.`,
        extraHeaders: {
          ...rl.headers,
          'Retry-After': String(rl.resetSeconds),
        },
        extraFields: { retry_after_seconds: rl.resetSeconds },
      });
    }

    const versionHeader = request.headers.get('x-api-version');
    if (versionHeader !== null && versionHeader.trim() !== '') {
      const normalizedVersion = versionHeader.trim().toLowerCase();
      if (!SUPPORTED_API_VERSIONS.has(normalizedVersion)) {
        return jsonProblemError({
          status: 400,
          code: 'invalid_parameter',
          title: 'Unsupported API Version',
          detail: `Header "X-API-Version" value "${versionHeader.trim()}" is not supported.`,
          resolution: 'Pass X-API-Version: v1 or 2026-01-01, or omit the header to use the default stable v1.',
          extraHeaders: rl.headers,
          extraFields: { header: 'X-API-Version', received: versionHeader.trim(), allowed: ['v1', '2026-01-01'] },
        });
      }
    }

    if (normPath.startsWith('/api/v1/')) {
      const slug = normPath.slice('/api/v1/'.length);
      if (KNOWN_API_PATHS.has(`/api/${slug}`)) {
        if (method === 'GET' || method === 'HEAD') {
          return rewrite(new URL(`/api/${slug}${url.search}`, request.url), { headers: rl.headers });
        }
        return jsonProblemError({
          status: 405,
          code: 'method_not_allowed',
          title: 'Method Not Allowed',
          detail: `HTTP ${method} is not supported on ${normPath}. This API is public and read-only.`,
          resolution: 'Retry using HTTP GET or consult /openapi.json for supported operations.',
          extraHeaders: { ...rl.headers, Allow: 'GET, HEAD, OPTIONS' },
          extraFields: { method, path: normPath, allowed_methods: ['GET', 'HEAD', 'OPTIONS'] },
        });
      }
      return jsonProblemError({
        status: 404,
        code: 'endpoint_not_found',
        title: 'API Endpoint Not Found',
        detail: `No versioned API endpoint exists at ${url.pathname}.`,
        resolution: 'Use one of the canonical /api/v1/* endpoints in available_endpoints or inspect /openapi.json.',
        extraHeaders: rl.headers,
        extraFields: { path: url.pathname, available_endpoints: ALL_AVAILABLE_API_ENDPOINTS },
      });
    }

    if (KNOWN_API_PATHS.has(normPath)) {
      if (method === 'GET' || method === 'HEAD') {
        return next({ headers: rl.headers });
      }
      return jsonProblemError({
        status: 405,
        code: 'method_not_allowed',
        title: 'Method Not Allowed',
        detail: `HTTP ${method} is not supported on ${normPath}. This API is public and read-only.`,
        resolution: 'Retry using HTTP GET or consult /openapi.json for supported operations.',
        extraHeaders: { ...rl.headers, Allow: 'GET, HEAD, OPTIONS' },
        extraFields: { method, path: normPath, allowed_methods: ['GET', 'HEAD', 'OPTIONS'] },
      });
    }
    return jsonProblemError({
      status: 404,
      code: 'endpoint_not_found',
      title: 'API Endpoint Not Found',
      detail: `No API endpoint exists at ${url.pathname}.`,
      resolution: 'Use one of the endpoints in available_endpoints or inspect /openapi.json.',
      extraHeaders: rl.headers,
      extraFields: { path: url.pathname, available_endpoints: ALL_AVAILABLE_API_ENDPOINTS },
    });
  }

  if (normPath === '/' || normPath === '/index') {
    if (wantsMd) {
      return rewrite(new URL('/api/md', request.url));
    }
    return next({ headers: { Vary: 'Accept' } });
  }

  // The build writes a Markdown file next to each of these pages.
  if (SITE_PAGE_PATHS.has(normPath) || ENTRY_PATHS.has(normPath)) {
    if (wantsMd) {
      return rewrite(new URL(`${normPath}.md`, request.url), {
        headers: { ...MARKDOWN_HEADERS, 'Cache-Control': 'public, max-age=3600, s-maxage=86400' },
      });
    }
    return next({ headers: { Vary: 'Accept' } });
  }

  // Section pages use the llms.txt index.
  if (wantsMd && SECTION_PATHS.has(normPath)) {
    return rewrite(new URL('/api/md', request.url));
  }

  if (wantsMd) {
    return new Response(notFoundMarkdown(url.pathname), { status: 404, headers: MARKDOWN_HEADERS });
  }

  return next({ headers: { Vary: 'Accept' } });
}
