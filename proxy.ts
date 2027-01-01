import { ipAddress, next, rewrite } from '@vercel/functions';

const SITE_URL = 'https://uimd.dev';
const API_VERSION = 'v1';
const API_VERSION_DATE = '2026-01-01';
const SUPPORTED_API_VERSIONS = new Set(['v1', '1', '2026-01-01']);
const RATE_LIMIT_MAX = 120;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_WINDOW_SECONDS = 60;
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

const KNOWN_API_SLUGS = new Set([
  'health',
  'search',
  'pack',
  'tokens',
  'preview',
  'md',
  'og',
]);
const KNOWN_API_PATHS = new Set(Array.from(KNOWN_API_SLUGS, (s) => `/api/${s}`));
const KNOWN_V1_API_PATHS = new Set(Array.from(KNOWN_API_SLUGS, (s) => `/api/v1/${s}`));
const ALL_AVAILABLE_API_ENDPOINTS = [
  ...Array.from(KNOWN_V1_API_PATHS),
  ...Array.from(KNOWN_API_PATHS),
];
const API_CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Accept, Content-Type, X-API-Version, If-None-Match',
  'Access-Control-Expose-Headers':
    'RateLimit-Policy, RateLimit, Retry-After, X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset, API-Version, X-API-Version, Deprecation, Sunset',
  'API-Version': API_VERSION_DATE,
  'X-API-Version': API_VERSION,
  'RateLimit-Policy': `"default";q=${RATE_LIMIT_MAX};w=${RATE_LIMIT_WINDOW_SECONDS}`,
  'X-RateLimit-Limit': String(RATE_LIMIT_MAX),
};

function apiProblemResponse(opts: {
  status: number;
  code: string;
  title: string;
  detail: string;
  resolution: string;
  extraHeaders?: Record<string, string>;
  extraFields?: Record<string, unknown>;
}): Response {
  const payload = {
    type: `${SITE_URL}/developers#error-${opts.code}`,
    title: opts.title,
    status: opts.status,
    code: opts.code,
    error: opts.code,
    message: opts.detail,
    detail: opts.detail,
    resolution: opts.resolution,
    docs_url: `${SITE_URL}/developers#errors`,
    openapi_url: `${SITE_URL}/openapi.json`,
    ...(opts.extraFields ?? {}),
  };

  return new Response(JSON.stringify(payload, null, 2) + '\n', {
    status: opts.status,
    headers: {
      ...API_CORS_HEADERS,
      'Content-Type': 'application/problem+json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...(opts.extraHeaders ?? {}),
    },
  });
}

const TRUST_MARKDOWN: Record<string, string> = {
  '/developers': [
    '# ui.md API & Developer Portal',
    '',
    'Public, read-only REST API and developer tooling for searching UI craft patterns, bundling prompt packs, downloading Apple HIG / dark-mode / motion tokens, and inspecting machine-readable design specs. Curated by Marcus.',
    '',
    '## Specifications & Discovery',
    '',
    `- **OpenAPI 3.1.0 Spec:** ${SITE_URL}/openapi.json`,
    `- **RFC 9727 API Catalog:** ${SITE_URL}/.well-known/api-catalog`,
    `- **Health Check:** ${SITE_URL}/api/health`,
    `- **Official CLI Docs:** ${SITE_URL}/cli`,
    `- **GitHub Organization:** https://github.com/marcus-yap`,
    `- **Source Repository:** https://github.com/marcus-yap/agent-ui-library`,
    '',
    '## Authentication & API Keys',
    '',
    'No API key, OAuth flow, or account is required. All endpoints are public, read-only (`GET`, `HEAD`, `OPTIONS`), CORS-enabled (`*`), and CDN-cached with a soft rate limit guideline of 120 requests/minute per IP.',
    '',
    '## Endpoints (Canonical `/api/v1/*`)',
    '',
    'Unversioned `/api/*` paths remain live as backward-compatible aliases to `v1`.',
    '',
    '- `GET /api/v1/health` — Service status, API version, rate limits, and live catalog totals',
    '- `GET /api/v1/search?q=<topic>&type=<t>&platform=<p>&render=<r>&limit=<1..50>&format=<json|md>` — Cross-catalog search (`q` max 120 chars; types include `dictionary`)',
    '- `GET /api/v1/pack?ids=<id1,id2>&export=<design|claude|agents|cursorrules>&format=<md|json>` — Bundle up to 40 IDs (1600 chars) into one spec',
    '- `GET /api/v1/tokens?preset=<apple-hig|dark-ladder|motion|all>&format=<css|tailwind|json>&download=<0|1>` — Starter design tokens',
    '- `GET /api/v1/preview?id=<website-id>` — Allowlisted website OG preview image with SVG fallback',
    '- `GET /api/v1/md` — Compact `llms.txt` Markdown index',
    '- `GET /api/v1/og` — Dynamic 1200×630 OpenGraph social card',
    '',
    '## Versioning, Rate Limits, and Deprecation Policy',
    '',
    '- **URL path versioning:** Canonical endpoints live under `/api/v1/*`. Breaking changes will ship only under `/api/v2/*`.',
    '- **Header versioning:** Optional `X-API-Version` header accepts `v1` or `2026-01-01`. Responses return `API-Version: 2026-01-01` and `X-API-Version: v1`.',
    '- **Deprecation & Sunset:** Deprecated endpoints receive at least **180 days** notice via RFC 9745 `Deprecation`, RFC 8594 `Sunset`, and `Link; rel="sunset"` headers.',
    '- **Rate-limit headers:** `proxy.ts` enforces live per-IP fixed-window counters (`120` req/`60s` per regional instance) and emits dynamic IETF `RateLimit-Policy: "default";q=120;w=60`, `RateLimit`, and `X-RateLimit-*` countdown headers. Requests over quota receive RFC 9457 HTTP `429` (`rate_limit_exceeded`) with `Retry-After`.',
    '',
    '## Structured Error Responses (RFC 9457)',
    '',
    'All API `4xx` and `5xx` errors return `Content-Type: application/problem+json` with `type`, `title`, `status`, `code`, `error`, `message`, `detail`, `resolution`, `docs_url`, and `openapi_url`.',
    '',
    'Error codes: `missing_parameter`, `invalid_parameter`, `too_many_ids`, `items_not_found`, `website_not_found`, `endpoint_not_found`, `method_not_allowed`, `rate_limit_exceeded`, `internal_error`.',
    '',
    '- [Home](/) | [CLI](/cli) | [About](/about) | [Contact](/contact) | [Privacy](/privacy)',
    '',
  ].join('\n'),
  '/cli': [
    '# ui.md CLI (`uimd`)',
    '',
    'Zero-dependency Node.js 18+ command-line tool for querying ui.md patterns, generating prompt packs (`DESIGN.md`, `CLAUDE.md`, `AGENTS.md`, `.cursorrules`), and exporting design tokens directly from the terminal or inside AI coding agent workflows.',
    '',
    '## Run Without Installing',
    '',
    '```sh',
    'npx uimd-dev search "apple hig" --json',
    'npx uimd-dev pack liquid-glass-control-layer,overshoot-toggle --export design',
    'npx uimd-dev tokens apple-hig --format css',
    'npx uimd-dev health --json',
    '```',
    '',
    'Or install globally (`npm install -g uimd-dev`) to run the `uimd` command directly, or run from GitHub (`npx github:marcus-yap/agent-ui-library`).',
    '',
    '## Local Usage',
    '',
    '```sh',
    'git clone https://github.com/marcus-yap/agent-ui-library.git',
    'cd agent-ui-library',
    'node packages/cli/bin/uimd.mjs --help',
    '```',
    '',
    '## Commands',
    '',
    '- `health [--json]` — Check API status and live dataset totals',
    '- `search [query] [--type <all|pattern|dictionary|sound|style|font|foundation|prompt|website|ecosystem>] [--platform <p>] [--render <r>] [--limit <1..50>] [--format <json|md>] [--json]` — Search all collections',
    '- `pack <id1,id2,...> [--export <design|claude|agents|cursorrules>] [--name <str>] [--platform <str>] [--mode <str>] [--accent <hex>] [--format <md|json>] [--json]` — Generate a self-contained spec',
    '- `tokens [preset] [--format <css|tailwind|json>] [--json]` — Export starter design tokens',
    '- `openapi` — Print the OpenAPI 3.1.0 JSON specification',
    '',
    '## Exit Codes & Errors',
    '',
    '- `0`: Success',
    '- `1`: API or network error (prints RFC 9457 JSON error to `stderr` when `--json` is passed)',
    '- `2`: Invalid CLI command or missing required argument',
    '',
    'Override the target host with `--base-url <url>` or `UIMD_URL` (alias: `AGENT_UI_LIBRARY_URL`).',
    '',
    '- [Developer Portal](/developers) | [OpenAPI 3.1](/openapi.json) | [Home](/)',
    '',
  ].join('\n'),
  '/about': [
    '# About ui.md',
    '',
    'ui.md (uimd.dev) is an open-source reference curated by Marcus that helps designers, frontend engineers, and AI coding agents build calm, accessible, high-craft interfaces across Web, Mobile, and Desktop.',
    '',
    '## Why This Library Exists',
    '',
    'Default AI-generated interfaces often repeat the same visual clichés: purple neon glows, nested borders, vague buzzword copy, and cramped touch targets. ui.md pairs live, working examples with exact timing curves, platform rules, procedural Web Audio sounds, and anti-slop checklists so builders can inspect real behavior and give coding agents precise direction.',
    '',
    'Every resource is free to browse and licensed under MIT. The site serves clean semantic HTML, Markdown responses via `Accept: text/markdown`, and structured JSON endpoints.',
    '',
    '## Craft Methodology',
    '',
    '- **Live code over static video:** Almost every pattern ships as live HTML, CSS, and minimal JavaScript for compositor-safe motion.',
    '- **Cross-platform foundations:** Covers Apple Human Interface Guidelines and Liquid Glass, Google Material 3 Expressive, Microsoft Fluent 2, Vercel Web Interface Guidelines, OKLCH color physics, and WCAG 2.2 AA.',
    '- **Self-contained copy-ready prompts:** Every prompt works cleanly in Claude Code, Cursor, Codex, Antigravity, or Copilot with zero broken local file paths.',
    '- **Plain language:** Documentation follows ASD-STE100 and ISO 24495-1 principles for short, direct instructions.',
    '',
    '## Maintenance and Links',
    '',
    'Curated and maintained by Marcus Yap in Singapore. Source repository: https://github.com/marcus-yap/agent-ui-library',
    '',
    '- [Home](/): Main interactive library and `/llms.txt` index',
    '- [Developers](/developers): API docs, OpenAPI 3.1.0 spec, and interactive sandbox',
    '- [CLI](/cli): `uimd` command-line tool',
    '- [Contact](/contact): GitHub Issues, private security reports, and removal requests',
    '- [Privacy Policy](/privacy): Zero tracking cookies and local theme storage disclosure',
    '',
  ].join('\n'),
  '/contact': [
    '# Contact ui.md',
    '',
    'Reach Marcus, maintainer of ui.md (uimd.dev), for technical support, pattern submissions, corrections, security disclosures, or content removal requests.',
    '',
    '## Contact the Maintainer',
    '',
    '- **Questions and removal requests:** https://github.com/marcus-yap/agent-ui-library/issues (public, so do not include private information)',
    '- **Security reports (private):** https://github.com/marcus-yap/agent-ui-library/security/advisories/new',
    '- **Location:** Singapore (SG)',
    '- **Language:** English',
    '- **Response time:** Typically within a few business days (independent open-source project).',
    '',
    '## Bugs, Suggestions, and Pattern Requests',
    '',
    '- **GitHub Issues:** https://github.com/marcus-yap/agent-ui-library/issues',
    '- **Repository:** https://github.com/marcus-yap/agent-ui-library',
    '- **Pull requests:** Run `npm run check` locally before opening a pull request.',
    '',
    '## Security Disclosures and Removal Requests',
    '',
    'If you find a security issue in any hosted endpoint or preview handler, report it privately at https://github.com/marcus-yap/agent-ui-library/security/advisories/new. Do not open a public issue.',
    '',
    'If you represent a website listed in the Great Websites directory and want its entry or preview updated or removed, open a GitHub issue at https://github.com/marcus-yap/agent-ui-library/issues with the relevant URL and details.',
    '',
    '- [Home](/) | [About](/about) | [Privacy Policy](/privacy)',
    '',
  ].join('\n'),
  '/privacy': [
    '# Privacy Policy — ui.md',
    '',
    'ui.md (uimd.dev) is built to respect visitor privacy. We do not require accounts, do not run advertising or analytics trackers, and do not sell personal data.',
    '',
    '## Information We Do Not Collect',
    '',
    'ui.md requires no sign-in, no forms, and no payment details. The site sets zero tracking cookies, uses zero advertising pixels, and performs zero cross-site profiling.',
    '',
    'All search, filtering, and prompt-pack assembly run locally in your browser using static catalog bundles shipped with the page.',
    '',
    '## Analytics and Fonts',
    '',
    '- **Vercel Web Analytics:** Cookieless aggregate pageview metrics may be collected on `uimd.dev` via `/_vercel/insights` without cookies or personal identifiers.',
    '- **Google Fonts CDN:** Font specimen previews (the Styles tab, search, and the brand bag) request selected open-source typefaces when you open them, from `fonts.googleapis.com` and `fonts.gstatic.com`.',
    '',
    '## Browser Local Storage',
    '',
    '- `agent-ui-theme`: Stores your optional `light` or `dark` theme preference across visits.',
    '- `agent-ui-brand-bag-v1`: Stores items you add to the Build Your Brand checkout drawer locally on your device.',
    '- `agent-ui-sound-enabled`: Stores your optional opt-in subtle UI sound toggle (`0` or `1`, default off).',
    '',
    '## Hosting Logs and Preview Requests',
    '',
    'This site is hosted on Vercel. Like any public web host, Vercel may temporarily process standard HTTP request metadata (IP address, user agent, timestamp, requested path) strictly to serve content, prevent abuse, and maintain reliability.',
    '',
    'On the Great Websites tab, `/api/preview` fetches public `og:image` metadata server-side from a strict allowlist of curated sites. Visitor IP addresses, cookies, and personal headers are never forwarded to upstream sites.',
    '',
    '## External Links and Contact',
    '',
    'External links (GitHub, official platform docs, and curated websites) maintain their own privacy policies. For privacy inquiries or removal requests, open a GitHub issue at https://github.com/marcus-yap/agent-ui-library/issues or visit [Contact](/contact).',
    '',
    'Effective date: January 1, 2027.',
    '',
    '- [Home](/) | [About](/about) | [Contact](/contact)',
    '',
  ].join('\n'),
};

function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  const parts = acceptHeader.split(',').map((part) => {
    const [mediaRaw, ...params] = part.trim().split(';');
    const media = (mediaRaw ?? '').trim().toLowerCase();
    let q = 1;
    for (const p of params) {
      const m = p.trim().match(/^q=([0-9.]+)$/i);
      if (m) {
        const parsed = Number.parseFloat(m[1]);
        if (Number.isFinite(parsed)) q = parsed;
      }
    }
    return { media, q };
  });
  const mdEntry = parts.find((p) => p.media === 'text/markdown');
  if (!mdEntry || mdEntry.q <= 0) return false;
  const htmlEntry = parts.find((p) => p.media === 'text/html');
  if (htmlEntry && htmlEntry.q > mdEntry.q) return false;
  return true;
}

export default function proxy(request: Request): Response {
  const url = new URL(request.url);
  const accept = request.headers.get('accept');
  const wantsMd = prefersMarkdown(accept);
  const normPath = url.pathname.replace(/\/+$/, '').replace(/\.html$/, '') || '/';

  if (normPath === '/api' || normPath.startsWith('/api/')) {
    const method = request.method.toUpperCase();
    if (method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: API_CORS_HEADERS });
    }

    const rl = consumeRateLimit(getClientIp(request));
    if (!rl.allowed) {
      return apiProblemResponse({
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
        return apiProblemResponse({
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
      if (KNOWN_API_SLUGS.has(slug)) {
        if (method === 'GET' || method === 'HEAD') {
          return rewrite(new URL(`/api/${slug}${url.search}`, request.url), { headers: rl.headers });
        }
        return apiProblemResponse({
          status: 405,
          code: 'method_not_allowed',
          title: 'Method Not Allowed',
          detail: `HTTP ${method} is not supported on ${normPath}. This API is public and read-only.`,
          resolution: 'Retry using HTTP GET or consult /openapi.json for supported operations.',
          extraHeaders: { ...rl.headers, Allow: 'GET, HEAD, OPTIONS' },
          extraFields: { method, path: normPath, allowed_methods: ['GET', 'HEAD', 'OPTIONS'] },
        });
      }
      return apiProblemResponse({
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
      return apiProblemResponse({
        status: 405,
        code: 'method_not_allowed',
        title: 'Method Not Allowed',
        detail: `HTTP ${method} is not supported on ${normPath}. This API is public and read-only.`,
        resolution: 'Retry using HTTP GET or consult /openapi.json for supported operations.',
        extraHeaders: { ...rl.headers, Allow: 'GET, HEAD, OPTIONS' },
        extraFields: { method, path: normPath, allowed_methods: ['GET', 'HEAD', 'OPTIONS'] },
      });
    }
    return apiProblemResponse({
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

  const trustMd = TRUST_MARKDOWN[normPath];
  if (trustMd) {
    if (wantsMd) {
      return new Response(trustMd, {
        status: 200,
        headers: {
          'Content-Type': 'text/markdown; charset=utf-8',
          'Vary': 'Accept',
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'public, max-age=3600, s-maxage=86400',
        },
      });
    }
    return next({ headers: { Vary: 'Accept' } });
  }

  // Entry pages (/patterns/<id>) have a Markdown form in the pack API; index pages use the llms.txt index.
  const entryPage = normPath.match(/^\/(?:patterns|dictionary|hig)(?:\/([a-z0-9-]+))?$/);
  if (wantsMd && entryPage) {
    return rewrite(new URL(entryPage[1] ? `/api/pack?ids=${entryPage[1]}&format=md` : '/api/md', request.url));
  }

  if (wantsMd) {
    const md404 = [
      '# 404 — Not Found',
      '',
      `No resource exists at \`${url.pathname}\`.`,
      '',
      '## Valid ui.md Endpoints',
      '',
      '- [`/llms.txt`](/llms.txt) — Compact LLM index',
      '- [`/llms-full.txt`](/llms-full.txt) — Complete single-file reference',
      '- [`/developers`](/developers) — API documentation, quickstarts, and interactive sandbox',
      '- [`/cli`](/cli) — Official zero-dependency CLI documentation',
      '- [`/openapi.json`](/openapi.json) — OpenAPI 3.1.0 specification',
      '- [`/.well-known/api-catalog`](/.well-known/api-catalog) — RFC 9727 API catalog',
      '- [`/api/health`](/api/health) — API status and catalog totals',
      '- [`/about`](/about) — About Agent UI Library',
      '- [`/contact`](/contact) — Maintainer contact and GitHub Issues',
      '- [`/privacy`](/privacy) — Privacy Policy',
      '- [`/api/search?q=<topic>&format=md`](/api/search?q=glass&format=md) — Search patterns, HIGs, prompts, websites',
      '- [`/api/pack?ids=<id1,id2>`](/api/pack?ids=liquid-glass-control-layer,overshoot-toggle) — Shareable prompt pack',
      '- [`/api/tokens?preset=apple-hig`](/api/tokens?preset=apple-hig) — CSS / Tailwind starter tokens',
      '- [`/catalog.json`](/catalog.json) — Pattern catalog JSON',
      '- [`/websites.json`](/websites.json) — Curated websites JSON',
      '- [`/sitemap.xml`](/sitemap.xml) — Full sitemap',
      '',
    ].join('\n');

    return new Response(md404, {
      status: 404,
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Vary': 'Accept',
        'Access-Control-Allow-Origin': '*',
      },
    });
  }

  return next({ headers: { Vary: 'Accept' } });
}
