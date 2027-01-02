import { loadTs } from '../_loadTs.mjs';
import { APP_VERSION, SITE_URL } from './config.mjs';
import {
  items,
  categories,
  foundations,
  prompts,
  ecosystem,
  dictionary,
  websites,
  industries,
  sounds,
  styleKits,
  layoutBlueprints,
  fontPairings,
} from './data.mjs';

const { API_SUMMARIES, API_VERSION, API_VERSION_DATE, CORS_HEADERS, QUERY, RATE_LIMIT_MAX, RATE_LIMIT_WINDOW_SECONDS } = await loadTs('api/_contract.ts');
const { openApiComponentSchemas } = await loadTs('src/schemas/api.ts');

// openapi.json (OpenAPI 3.1.0)
const apiVersionParam = () => ({
  name: 'X-API-Version',
  in: 'header',
  required: false,
  description: 'Optional API version selector. Defaults to stable v1 (`2026-01-01`).',
  schema: { type: 'string', enum: [API_VERSION, API_VERSION_DATE], default: API_VERSION_DATE },
  example: API_VERSION_DATE,
});

const ifNoneMatchParam = () => ({
  name: 'If-None-Match',
  in: 'header',
  required: false,
  description: 'Optional ETag value for conditional caching (returns HTTP 304 Not Modified when unchanged).',
  schema: { type: 'string', maxLength: 128 },
});

const standardApiHeaders = {
  'API-Version': { $ref: '#/components/headers/API-Version' },
  'X-API-Version': { $ref: '#/components/headers/X-API-Version' },
  'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
  'RateLimit': { $ref: '#/components/headers/RateLimit' },
};

/** Document the same parameter table that the handlers validate with. */
const queryParams = (endpoint) =>
  Object.entries(QUERY[endpoint]).map(([name, { description, schema, example, required = false }]) => ({
    name,
    in: 'query',
    required,
    description,
    schema,
    example,
  }));

const problemResponses = (statuses) => {
  const map = {};
  const desc = {
    400: 'Invalid or missing request parameter (RFC 9457 Problem Details JSON).',
    404: 'Requested resource or endpoint was not found (RFC 9457 Problem Details JSON).',
    405: 'HTTP method not allowed; API is public and read-only (RFC 9457 Problem Details JSON).',
    429: 'Rate limit exceeded (RFC 9457 Problem Details JSON with Retry-After header).',
    500: 'Unexpected server error (RFC 9457 Problem Details JSON).',
  };
  for (const code of statuses) {
    map[String(code)] = {
      description: desc[code],
      ...(code === 429
        ? {
            headers: {
              ...standardApiHeaders,
              'Retry-After': { $ref: '#/components/headers/Retry-After' },
            },
          }
        : {}),
      content: {
        'application/problem+json': {
          schema: { $ref: '#/components/schemas/ProblemError' },
        },
      },
    };
  }
  return map;
};

const FEEDS = [
  {
    path: '/catalog.json',
    operationId: 'list_ui_patterns',
    summary: 'List all UI craft patterns',
    description: `Returns the complete static catalog of ${items.length} cross-platform UI patterns, timing specs, accessibility notes, Do/Avoid rules, and code snippets.`,
    response: 'Complete UI pattern catalog.',
    schema: 'CatalogFeedResponse',
  },
  {
    path: '/dictionary.json',
    operationId: 'list_uiux_dictionary',
    summary: 'List all interactive UI/UX dictionary terms',
    description: `Returns all ${dictionary.length} UI/UX dictionary terms mapping vague prompts (such as "make it pop") to exact terminology, Bad/Good labels, and copy-ready prompts.`,
    response: 'UI/UX dictionary JSON feed.',
    schema: 'DictionaryFeedResponse',
  },
  {
    path: '/foundations.json',
    operationId: 'list_design_foundations',
    summary: 'List all Foundations and HIG chapters',
    description: `Returns all ${foundations.length} chapters covering Apple HIG, Material 3 Expressive, Fluent 2, Vercel guidelines, motion laws, OKLCH color, typography, WCAG 2.2 AA, and Gestalt.`,
    response: 'Foundations and HIG JSON feed.',
    schema: 'FoundationsFeedResponse',
  },
  {
    path: '/prompts.json',
    operationId: 'list_agent_prompts',
    summary: 'List all self-contained AI coding agent prompts',
    description: `Returns all ${prompts.length} copy-ready prompts with zero external local file path dependencies.`,
    response: 'Agent prompt library JSON feed.',
    schema: 'PromptsFeedResponse',
  },
  {
    path: '/websites.json',
    operationId: 'list_exemplar_websites',
    summary: 'List all curated exemplar websites',
    description: `Returns all ${websites.length} production websites with study notes, palettes, notable pattern IDs, and style prompts.`,
    response: 'Curated websites JSON feed.',
    schema: 'WebsitesFeedResponse',
  },
  {
    path: '/industries.json',
    operationId: 'list_industry_templates',
    summary: 'List all industry templates',
    description: `Returns all ${industries.length} templates for kinds of business, each with colors, fonts, voice, sample copy, page sections, needs, and one self-contained prompt.`,
    response: 'Industry templates JSON feed.',
    schema: 'IndustriesFeedResponse',
  },
  {
    path: '/sounds.json',
    operationId: 'list_ui_sounds',
    summary: 'List all procedural Web Audio UI sound recipes',
    description: `Returns all ${sounds.length} UI sound recipes with timing specs, frequencies, haptic pairings, and Web Audio prompts.`,
    response: 'UI sounds JSON feed.',
    schema: 'SoundsFeedResponse',
  },
  {
    path: '/styles.json',
    operationId: 'list_styles_and_fonts',
    summary: 'List all brand style kits, font pairings, and layout blueprints',
    description: `Returns ${styleKits.length} brand style kits, ${fontPairings.length} font pairings (including Apple SF SwiftUI pairings), and ${layoutBlueprints.length} responsive layout blueprints.`,
    response: 'Styles, fonts, and blueprints JSON feed.',
    schema: 'StylesFeedResponse',
  },
  {
    path: '/ecosystem.json',
    operationId: 'list_ecosystem_resources',
    summary: 'List all curated UI ecosystem resources',
    description: `Returns ${ecosystem.length} component libraries, agent skills, motion guides, platform HIGs, and inspiration archives.`,
    response: 'Ecosystem resources JSON feed.',
    schema: 'EcosystemFeedResponse',
  },
];

const feedPath = ({ path, operationId, summary, description, response, schema }) => [
  path,
  {
    get: {
      operationId,
      tags: ['Static Feeds'],
      summary,
      description,
      security: [],
      parameters: [ifNoneMatchParam()],
      responses: {
        200: {
          description: response,
          content: { 'application/json': { schema: { $ref: `#/components/schemas/${schema}` } } },
        },
      },
    },
  },
];

export const openApiSpec = {
  openapi: '3.1.0',
  info: {
    title: 'ui.md API',
    version: APP_VERSION,
    summary: 'Versioned (/api/v1/*) read-only REST API for UI craft patterns, Apple HIG foundations, Web Audio sounds, style kits, fonts, prompts, industry templates, exemplar websites, and design tokens.',
    description:
      'Public, zero-authentication, read-only REST API for humans and AI coding agents. Canonical routes live under `/api/v1/*` (unversioned `/api/*` paths remain live as backward-compatible aliases to `v1`). Accepts optional `X-API-Version` (`v1` or `2026-01-01`). Breaking changes ship only under `/api/v2/*` with at least 180 days notice via RFC 9745 `Deprecation` and RFC 8594 `Sunset` headers. Returns JSON or Markdown (`Accept: text/markdown` or `format=md`), emits IETF `RateLimit-Policy` / `RateLimit` headers (`120` requests per `60s` per IP, `Retry-After` on `429`), enables CORS (`*`), and returns RFC 9457 `application/problem+json` error payloads.',
    termsOfService: `${SITE_URL}/privacy`,
    contact: {
      name: 'Marcus Yap (ui.md)',
      url: `${SITE_URL}/contact`,
    },
    license: {
      name: 'MIT',
      identifier: 'MIT',
    },
    'x-api-versioning': {
      strategy: 'url-path-and-header',
      currentVersion: 'v1',
      versionDate: '2026-01-01',
      pathPrefix: '/api/v1',
      headerName: 'X-API-Version',
      supportedVersions: [API_VERSION, API_VERSION_DATE],
      unversionedAlias: '/api',
    },
    'x-deprecation-policy': {
      noticePeriodDays: 180,
      headers: ['Deprecation', 'Sunset', 'Link'],
      standards: ['RFC 9745', 'RFC 8594'],
      policyUrl: `${SITE_URL}/developers#versioning`,
    },
    'x-rate-limit': {
      requestsPerMinute: RATE_LIMIT_MAX,
      windowSeconds: RATE_LIMIT_WINDOW_SECONDS,
      scope: 'ip',
      authentication: 'none',
      policyHeader: CORS_HEADERS['RateLimit-Policy'],
      headers: [
        'RateLimit-Policy',
        'RateLimit',
        'Retry-After',
        'X-RateLimit-Limit',
        'X-RateLimit-Remaining',
        'X-RateLimit-Reset',
      ],
    },
  },
  servers: [
    {
      url: SITE_URL,
      description: 'Production Vercel deployment',
    },
  ],
  externalDocs: {
    description: 'ui.md API Documentation & Developer Portal',
    url: `${SITE_URL}/developers`,
  },
  tags: [
    { name: 'Discovery', description: 'Service status, OpenAPI metadata, and Markdown index.' },
    { name: 'Search', description: 'Cross-catalog keyword, synonym, and fuzzy search.' },
    { name: 'Bundles', description: 'Self-contained prompt pack and AGENTS.md/CLAUDE.md builder.' },
    { name: 'Tokens', description: 'Downloadable CSS, Tailwind v4, and JSON design tokens.' },
    { name: 'Media', description: 'Allowlisted website OG previews and OpenGraph social card.' },
    { name: 'Static Feeds', description: 'Complete cached JSON datasets for offline or bulk ingestion.' },
  ],
  paths: {
    '/api/v1/health': {
      get: {
        operationId: 'get_api_health',
        tags: ['Discovery'],
        summary: API_SUMMARIES.health,
        description: 'Returns service health, API version (`v1` / `2026-01-01`), rate-limit configuration, discovery URLs, canonical `/api/v1/*` endpoints, unversioned aliases, and current record counts across all library collections.',
        security: [],
        parameters: [apiVersionParam()],
        responses: {
          '200': {
            description: 'Service is healthy.',
            headers: standardApiHeaders,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/HealthResponse' },
              },
            },
          },
          ...problemResponses([400, 405, 429, 500]),
        },
      },
    },
    '/api/v1/search': {
      get: {
        operationId: 'search_ui_library',
        tags: ['Search'],
        summary: API_SUMMARIES.search,
        description: 'Runs synonym-aware, fuzzy-ranked search across all ui.md collections. Ideal for LLM function calling when looking up concrete UI patterns, Apple HIG rules, prompts, or design references.',
        security: [],
        parameters: [apiVersionParam(), ...queryParams('search')],
        responses: {
          '200': {
            description: 'Ranked search results in JSON or Markdown.',
            headers: standardApiHeaders,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/SearchResponse' },
              },
              'text/markdown': {
                schema: { type: 'string', description: 'Token-efficient Markdown search summary.' },
              },
            },
          },
          ...problemResponses([400, 405, 429, 500]),
        },
      },
    },
    '/api/v1/pack': {
      get: {
        operationId: 'build_prompt_pack',
        tags: ['Bundles'],
        summary: API_SUMMARIES.pack,
        description: 'Combines up to 40 IDs from patterns, dictionary terms, sounds, style kits, font pairings, blueprints, guidelines, prompts, industry templates, websites, and ecosystem tools into one self-contained `DESIGN.md`, `CLAUDE.md`, `AGENTS.md`, Cursor rule file, or JSON bundle. Omit `ids` to receive usage instructions.',
        security: [],
        parameters: [apiVersionParam(), ...queryParams('pack')],
        responses: {
          '200': {
            description: 'Assembled prompt pack or usage guide when `ids` is omitted.',
            headers: standardApiHeaders,
            content: {
              'application/json': {
                schema: {
                  oneOf: [{ $ref: '#/components/schemas/PromptPackResponse' }, { $ref: '#/components/schemas/PromptPackUsageResponse' }],
                },
              },
              'text/markdown': {
                schema: { type: 'string', description: 'Self-contained Markdown build brief, or a project file with `export=design`, `claude`, `agents`, or `cursorrules`.' },
              },
              'text/plain': {
                schema: { type: 'string', description: 'A SwiftUI `Theme.swift` file (`export=tokens` with `platform=ios`).' },
              },
              'text/css': {
                schema: { type: 'string', description: 'A `tokens.css` file (`export=tokens`).' },
              },
            },
          },
          ...problemResponses([400, 404, 405, 429, 500]),
        },
      },
    },
    '/api/v1/tokens': {
      get: {
        operationId: 'get_design_tokens',
        tags: ['Tokens'],
        summary: API_SUMMARIES.tokens,
        description: 'Returns Apple HIG surface/ink/accent tokens, dark-mode elevation ladder tokens, compositor-safe motion curves, or all combined in CSS custom properties, Tailwind v4 `@theme`, or JSON.',
        security: [],
        parameters: [apiVersionParam(), ...queryParams('tokens')],
        responses: {
          '200': {
            description: 'Design token payload.',
            headers: standardApiHeaders,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/TokenPresetJsonResponse' },
              },
              'text/css': {
                schema: { type: 'string', description: 'CSS custom properties or Tailwind v4 `@theme` block.' },
              },
            },
          },
          ...problemResponses([400, 405, 429, 500]),
        },
      },
    },
    '/api/v1/preview': {
      get: {
        operationId: 'get_website_preview',
        tags: ['Media'],
        summary: API_SUMMARIES.preview,
        description: 'Retrieves the public OpenGraph preview image for an allowlisted website ID from `/websites.json`, falling back to a palette-matched SVG card.',
        security: [],
        parameters: [apiVersionParam(), ...queryParams('preview')],
        responses: {
          '200': {
            description: 'Preview image bytes (PNG, JPEG, WebP, AVIF, GIF, or palette SVG fallback).',
            headers: standardApiHeaders,
            content: {
              'image/svg+xml': { schema: { type: 'string' } },
              'image/png': { schema: { type: 'string', format: 'binary' } },
              'image/jpeg': { schema: { type: 'string', format: 'binary' } },
              'image/webp': { schema: { type: 'string', format: 'binary' } },
              'image/avif': { schema: { type: 'string', format: 'binary' } },
              'image/gif': { schema: { type: 'string', format: 'binary' } },
            },
          },
          ...problemResponses([400, 404, 405, 429, 500]),
        },
      },
    },
    '/api/v1/md': {
      get: {
        operationId: 'get_markdown_index',
        tags: ['Discovery'],
        summary: API_SUMMARIES.md,
        description: 'Serves the compact llmstxt.org Markdown index with `Content-Type: text/markdown; charset=utf-8` and `Vary: Accept`.',
        security: [],
        parameters: [
          apiVersionParam(),
          {
            name: 'Accept',
            in: 'header',
            required: false,
            description: 'Preferred media type for the compact index.',
            schema: { type: 'string', enum: ['text/markdown', 'text/plain'], default: 'text/markdown' },
          },
        ],
        responses: {
          '200': {
            description: 'Compact Markdown index.',
            headers: standardApiHeaders,
            content: {
              'text/markdown': { schema: { type: 'string' } },
            },
          },
          ...problemResponses([400, 405, 429, 500]),
        },
      },
    },
    '/api/v1/og': {
      get: {
        operationId: 'get_opengraph_card',
        tags: ['Media'],
        summary: API_SUMMARIES.og,
        description: 'Returns the 1200×630 showcase OpenGraph preview image (PNG, with SVG fallback).',
        security: [],
        parameters: [apiVersionParam()],
        responses: {
          '200': {
            description: 'OpenGraph image.',
            headers: standardApiHeaders,
            content: {
              'image/png': { schema: { type: 'string', format: 'binary' } },
              'image/svg+xml': { schema: { type: 'string' } },
            },
          },
          ...problemResponses([400, 405, 429, 500]),
        },
      },
    },
    ...Object.fromEntries(FEEDS.map(feedPath)),
  },
  components: {
    headers: {
      'API-Version': {
        description: 'Dated API version serving this response (`2026-01-01`).',
        schema: { type: 'string', example: '2026-01-01' },
      },
      'X-API-Version': {
        description: 'Major API version serving this response (`v1`).',
        schema: { type: 'string', example: 'v1' },
      },
      'RateLimit-Policy': {
        description: 'IETF HTTP RateLimit policy (`draft-ietf-httpapi-ratelimit-headers`).',
        schema: { type: 'string', example: '"default";q=120;w=60' },
      },
      'RateLimit': {
        description: 'IETF HTTP RateLimit remaining quota and window reset seconds.',
        schema: { type: 'string', example: '"default";r=119;t=60' },
      },
      'Retry-After': {
        description: 'Seconds to wait before retrying after HTTP 429 Too Many Requests.',
        schema: { type: 'integer', example: 60 },
      },
      Deprecation: {
        description: 'RFC 9745 deprecation signal emitted when an endpoint enters its 180-day sunset window.',
        schema: { type: 'string', example: 'true' },
      },
      Sunset: {
        description: 'RFC 8594 HTTP-date after which a deprecated endpoint will be removed.',
        schema: { type: 'string', example: 'Sat, 01 Jul 2027 00:00:00 GMT' },
      },
    },
    schemas: openApiComponentSchemas(),
  },
};
