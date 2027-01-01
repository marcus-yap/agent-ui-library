import { next, rewrite } from '@vercel/functions';

const SITE_URL = 'https://uimd.dev';
const KNOWN_API_PATHS = new Set([
  '/api/health',
  '/api/search',
  '/api/pack',
  '/api/tokens',
  '/api/preview',
  '/api/md',
  '/api/og',
]);
const API_CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Accept, Content-Type',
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
    '## Endpoints',
    '',
    '- `GET /api/health` — Service status, version, and live catalog totals',
    '- `GET /api/search?q=<topic>&type=<t>&platform=<p>&render=<r>&limit=<1..50>&format=<json|md>` — Cross-catalog search (`q` max 120 chars; types include `dictionary`)',
    '- `GET /api/pack?ids=<id1,id2>&export=<design|claude|agents|cursorrules>&format=<md|json>` — Bundle up to 40 IDs (1600 chars) into one spec',
    '- `GET /api/tokens?preset=<apple-hig|dark-ladder|motion|all>&format=<css|tailwind|json>&download=<0|1>` — Starter design tokens',
    '- `GET /api/preview?id=<website-id>` — Allowlisted website OG preview image with SVG fallback',
    '- `GET /api/md` — Compact `llms.txt` Markdown index',
    '- `GET /api/og` — Dynamic 1200×630 OpenGraph social card',
    '',
    '## Structured Error Responses (RFC 9457)',
    '',
    'All API `4xx` and `5xx` errors return `Content-Type: application/problem+json` with `type`, `title`, `status`, `code`, `error`, `message`, `detail`, `resolution`, `docs_url`, and `openapi_url`.',
    '',
    'Error codes: `missing_parameter`, `invalid_parameter`, `too_many_ids`, `items_not_found`, `website_not_found`, `endpoint_not_found`, `method_not_allowed`, `internal_error`.',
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
    'node bin/uimd.mjs --help',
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
    '- [Contact](/contact): Maintainer email, GitHub Issues, and removal requests',
    '- [Privacy Policy](/privacy): Zero tracking cookies and local theme storage disclosure',
    '',
  ].join('\n'),
  '/contact': [
    '# Contact ui.md',
    '',
    'Reach Marcus, maintainer of ui.md (uimd.dev), for technical support, pattern submissions, corrections, security disclosures, or content removal requests.',
    '',
    '## Direct Maintainer Email',
    '',
    '- **Email:** marcus-yap@users.noreply.github.com',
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
    'If you find a security issue in any hosted endpoint or preview handler, or if you represent a website listed in the Great Websites directory and want its entry or preview updated or removed, email marcus-yap@users.noreply.github.com with the relevant URL and details.',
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
    '- **Google Fonts CDN:** Font specimen previews request selected open-source typefaces from `fonts.googleapis.com` and `fonts.gstatic.com`.',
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
    'External links (GitHub, official platform docs, and curated websites) maintain their own privacy policies. For privacy inquiries or removal requests, email marcus-yap@users.noreply.github.com or visit [Contact](/contact).',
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
    if (KNOWN_API_PATHS.has(normPath)) {
      if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
        return next();
      }
      return apiProblemResponse({
        status: 405,
        code: 'method_not_allowed',
        title: 'Method Not Allowed',
        detail: `HTTP ${method} is not supported on ${normPath}. This API is public and read-only.`,
        resolution: 'Retry using HTTP GET or consult /openapi.json for supported operations.',
        extraHeaders: { Allow: 'GET, HEAD, OPTIONS' },
        extraFields: { method, path: normPath, allowed_methods: ['GET', 'HEAD', 'OPTIONS'] },
      });
    }
    if (method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: API_CORS_HEADERS });
    }
    return apiProblemResponse({
      status: 404,
      code: 'endpoint_not_found',
      title: 'API Endpoint Not Found',
      detail: `No API endpoint exists at ${url.pathname}.`,
      resolution: 'Use one of the endpoints in available_endpoints or inspect /openapi.json.',
      extraFields: { path: url.pathname, available_endpoints: Array.from(KNOWN_API_PATHS) },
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
