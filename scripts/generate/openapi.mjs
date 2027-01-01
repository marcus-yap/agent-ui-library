import { SITE_URL, APP_VERSION } from './config.mjs';
import {
  items,
  categories,
  foundations,
  prompts,
  ecosystem,
  dictionary,
  websites,
  sounds,
  styleKits,
  layoutBlueprints,
  fontPairings,
} from './data.mjs';

// openapi.json (OpenAPI 3.1.0)
const apiVersionParam = () => ({
  name: 'X-API-Version',
  in: 'header',
  required: false,
  description: 'Optional API version selector. Defaults to stable v1 (`2026-01-01`).',
  schema: { type: 'string', enum: ['v1', '2026-01-01'], default: '2026-01-01' },
  example: '2026-01-01',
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

export const openApiSpec = {
  openapi: '3.1.0',
  info: {
    title: 'ui.md API',
    version: APP_VERSION,
    summary: 'Versioned (/api/v1/*) read-only REST API for UI craft patterns, Apple HIG foundations, Web Audio sounds, style kits, fonts, prompts, exemplar websites, and design tokens.',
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
      url: 'https://opensource.org/licenses/MIT',
    },
    'x-api-versioning': {
      strategy: 'url-path-and-header',
      currentVersion: 'v1',
      versionDate: '2026-01-01',
      pathPrefix: '/api/v1',
      headerName: 'X-API-Version',
      supportedVersions: ['v1', '2026-01-01'],
      unversionedAlias: '/api',
    },
    'x-deprecation-policy': {
      noticePeriodDays: 180,
      headers: ['Deprecation', 'Sunset', 'Link'],
      standards: ['RFC 9745', 'RFC 8594'],
      policyUrl: `${SITE_URL}/developers#versioning`,
    },
    'x-rate-limit': {
      requestsPerMinute: 120,
      windowSeconds: 60,
      scope: 'ip',
      authentication: 'none',
      policyHeader: '"default";q=120;w=60',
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
        summary: 'Check API health, versioning, and catalog totals',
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
        summary: 'Search patterns, sounds, styles, fonts, guidelines, prompts, websites, and tools',
        description: 'Runs synonym-aware, fuzzy-ranked search across all ui.md collections. Ideal for LLM function calling when looking up concrete UI patterns, Apple HIG rules, prompts, or design references.',
        security: [],
        parameters: [
          apiVersionParam(),
          {
            name: 'q',
            in: 'query',
            required: false,
            description: 'Search query (max 120 chars; e.g. "apple hig", "click sound", "liquid glass", "sf pro").',
            schema: { type: 'string', maxLength: 120, default: '' },
            example: 'apple hig',
          },
          {
            name: 'type',
            in: 'query',
            required: false,
            description: 'Restrict search to a single collection or search all.',
            schema: {
              type: 'string',
              enum: ['all', 'pattern', 'dictionary', 'sound', 'style', 'font', 'foundation', 'prompt', 'website', 'ecosystem'],
              default: 'all',
            },
            example: 'pattern',
          },
          {
            name: 'platform',
            in: 'query',
            required: false,
            description: 'Filter results that target a specific platform.',
            schema: { type: 'string', enum: ['web', 'mobile', 'desktop'] },
            example: 'web',
          },
          {
            name: 'render',
            in: 'query',
            required: false,
            description: 'Filter UI patterns by render mode.',
            schema: { type: 'string', enum: ['all', 'css', 'canvas'], default: 'all' },
            example: 'css',
          },
          {
            name: 'limit',
            in: 'query',
            required: false,
            description: 'Maximum number of ranked results to return (1 to 50).',
            schema: { type: 'integer', minimum: 1, maximum: 50, default: 15 },
            example: 5,
          },
          {
            name: 'format',
            in: 'query',
            required: false,
            description: 'Output format override (`json` or `md` / `markdown`). Honors `Accept: text/markdown` when omitted.',
            schema: { type: 'string', enum: ['json', 'md', 'markdown'] },
            example: 'json',
          },
        ],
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
        summary: 'Bundle selected IDs into a self-contained spec',
        description: 'Combines up to 40 IDs from patterns, sounds, style kits, font pairings, blueprints, guidelines, prompts, websites, and ecosystem tools into one self-contained `DESIGN.md`, `CLAUDE.md`, `AGENTS.md`, `.cursorrules`, or JSON bundle. Omit `ids` to receive usage instructions.',
        security: [],
        parameters: [
          apiVersionParam(),
          {
            name: 'ids',
            in: 'query',
            required: false,
            description: 'Comma-separated list of up to 40 unique item IDs.',
            schema: { type: 'string', maxLength: 1600 },
            example: 'liquid-glass-control-layer,overshoot-toggle',
          },
          {
            name: 'export',
            in: 'query',
            required: false,
            description: 'Markdown heading format preset.',
            schema: { type: 'string', enum: ['design', 'claude', 'agents', 'cursorrules'], default: 'design' },
            example: 'design',
          },
          {
            name: 'name',
            in: 'query',
            required: false,
            description: 'Optional project name included in the generated spec title.',
            schema: { type: 'string', maxLength: 120 },
            example: 'Acme Workspace',
          },
          {
            name: 'platform',
            in: 'query',
            required: false,
            description: 'Optional target platform metadata label.',
            schema: { type: 'string', maxLength: 60 },
            example: 'web',
          },
          {
            name: 'mode',
            in: 'query',
            required: false,
            description: 'Optional color mode metadata label.',
            schema: { type: 'string', maxLength: 40 },
            example: 'light-and-dark',
          },
          {
            name: 'accent',
            in: 'query',
            required: false,
            description: 'Optional brand accent hex override metadata label (#RGB, #RGBA, #RRGGBB, or #RRGGBBAA).',
            schema: { type: 'string', maxLength: 9, pattern: '^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$' },
            example: '#0071e3',
          },
          {
            name: 'format',
            in: 'query',
            required: false,
            description: 'Output format (`md`, `markdown`, or `json`).',
            schema: { type: 'string', enum: ['md', 'markdown', 'json'] },
            example: 'json',
          },
        ],
        responses: {
          '200': {
            description: 'Assembled prompt pack or usage guide when `ids` is omitted.',
            headers: standardApiHeaders,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/PromptPackResponse' },
              },
              'text/markdown': {
                schema: { type: 'string', description: 'Self-contained Markdown build brief.' },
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
        summary: 'Export starter design tokens',
        description: 'Returns Apple HIG surface/ink/accent tokens, dark-mode elevation ladder tokens, compositor-safe motion curves, or all combined in CSS custom properties, Tailwind v4 `@theme`, or JSON.',
        security: [],
        parameters: [
          apiVersionParam(),
          {
            name: 'preset',
            in: 'query',
            required: false,
            description: 'Token preset to export.',
            schema: { type: 'string', enum: ['apple-hig', 'dark-ladder', 'motion', 'all'], default: 'apple-hig' },
            example: 'apple-hig',
          },
          {
            name: 'format',
            in: 'query',
            required: false,
            description: 'Serialization format.',
            schema: { type: 'string', enum: ['css', 'tailwind', 'json'], default: 'css' },
            example: 'json',
          },
          {
            name: 'download',
            in: 'query',
            required: false,
            description: 'Set to `1` or `true` to include `Content-Disposition: attachment`.',
            schema: { type: 'string', enum: ['0', '1', 'true', 'false'], default: '0' },
            example: '0',
          },
        ],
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
        summary: 'Fetch allowlisted website OG preview image',
        description: 'Retrieves the public OpenGraph preview image for an allowlisted website ID from `/websites.json`, falling back to a palette-matched SVG card.',
        security: [],
        parameters: [
          apiVersionParam(),
          {
            name: 'id',
            in: 'query',
            required: true,
            description: 'Allowlisted website ID from `/websites.json` (e.g. `linear`, `stripe`, `apple`).',
            schema: { type: 'string', minLength: 1, maxLength: 80 },
            example: 'linear',
          },
        ],
        responses: {
          '200': {
            description: 'Preview image bytes (PNG, JPEG, WebP, AVIF, or palette SVG fallback).',
            headers: standardApiHeaders,
            content: {
              'image/svg+xml': { schema: { type: 'string' } },
              'image/png': { schema: { type: 'string', format: 'binary' } },
              'image/jpeg': { schema: { type: 'string', format: 'binary' } },
              'image/webp': { schema: { type: 'string', format: 'binary' } },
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
        summary: 'Retrieve compact llms.txt Markdown index',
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
        summary: 'Render showcase OpenGraph social card',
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
    '/catalog.json': {
      get: {
        operationId: 'list_ui_patterns',
        tags: ['Static Feeds'],
        summary: 'List all UI craft patterns',
        description: `Returns the complete static catalog of ${items.length} cross-platform UI patterns, timing specs, accessibility notes, Do/Avoid rules, and code snippets.`,
        security: [],
        parameters: [ifNoneMatchParam()],
        responses: {
          '200': {
            description: 'Complete UI pattern catalog.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/CatalogFeedResponse' },
              },
            },
          },
        },
      },
    },
    '/dictionary.json': {
      get: {
        operationId: 'list_uiux_dictionary',
        tags: ['Static Feeds'],
        summary: 'List all interactive UI/UX dictionary terms',
        description: `Returns all ${dictionary.length} UI/UX dictionary terms mapping vague prompts (such as "make it pop") to exact terminology, Bad/Good labels, and copy-ready prompts.`,
        security: [],
        parameters: [ifNoneMatchParam()],
        responses: {
          '200': {
            description: 'UI/UX dictionary JSON feed.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/DictionaryFeedResponse' },
              },
            },
          },
        },
      },
    },
    '/foundations.json': {
      get: {
        operationId: 'list_design_foundations',
        tags: ['Static Feeds'],
        summary: 'List all Foundations and HIG chapters',
        description: `Returns all ${foundations.length} chapters covering Apple HIG, Material 3 Expressive, Fluent 2, Vercel guidelines, motion laws, OKLCH color, typography, WCAG 2.2 AA, and Gestalt.`,
        security: [],
        parameters: [ifNoneMatchParam()],
        responses: {
          '200': {
            description: 'Foundations and HIG JSON feed.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/FoundationsFeedResponse' },
              },
            },
          },
        },
      },
    },
    '/prompts.json': {
      get: {
        operationId: 'list_agent_prompts',
        tags: ['Static Feeds'],
        summary: 'List all self-contained AI coding agent prompts',
        description: `Returns all ${prompts.length} copy-ready prompts with zero external local file path dependencies.`,
        security: [],
        parameters: [ifNoneMatchParam()],
        responses: {
          '200': {
            description: 'Agent prompt library JSON feed.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/PromptsFeedResponse' },
              },
            },
          },
        },
      },
    },
    '/websites.json': {
      get: {
        operationId: 'list_exemplar_websites',
        tags: ['Static Feeds'],
        summary: 'List all curated exemplar websites',
        description: `Returns all ${websites.length} production websites with study notes, palettes, notable pattern IDs, and style prompts.`,
        security: [],
        parameters: [ifNoneMatchParam()],
        responses: {
          '200': {
            description: 'Curated websites JSON feed.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/WebsitesFeedResponse' },
              },
            },
          },
        },
      },
    },
    '/sounds.json': {
      get: {
        operationId: 'list_ui_sounds',
        tags: ['Static Feeds'],
        summary: 'List all procedural Web Audio UI sound recipes',
        description: `Returns all ${sounds.length} UI sound recipes with timing specs, frequencies, haptic pairings, and Web Audio prompts.`,
        security: [],
        parameters: [ifNoneMatchParam()],
        responses: {
          '200': {
            description: 'UI sounds JSON feed.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/SoundsFeedResponse' },
              },
            },
          },
        },
      },
    },
    '/styles.json': {
      get: {
        operationId: 'list_styles_and_fonts',
        tags: ['Static Feeds'],
        summary: 'List all brand style kits, font pairings, and layout blueprints',
        description: `Returns ${styleKits.length} brand style kits, ${fontPairings.length} font pairings (including Apple SF SwiftUI pairings), and ${layoutBlueprints.length} responsive layout blueprints.`,
        security: [],
        parameters: [ifNoneMatchParam()],
        responses: {
          '200': {
            description: 'Styles, fonts, and blueprints JSON feed.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/StylesFeedResponse' },
              },
            },
          },
        },
      },
    },
    '/ecosystem.json': {
      get: {
        operationId: 'list_ecosystem_resources',
        tags: ['Static Feeds'],
        summary: 'List all curated UI ecosystem resources',
        description: `Returns ${ecosystem.length} component libraries, agent skills, motion guides, platform HIGs, and inspiration archives.`,
        security: [],
        parameters: [ifNoneMatchParam()],
        responses: {
          '200': {
            description: 'Ecosystem resources JSON feed.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/EcosystemFeedResponse' },
              },
            },
          },
        },
      },
    },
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
    schemas: {
      CategoryMetaItem: {
        type: 'object',
        required: ['id'],
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          shortTitle: { type: 'string' },
          description: { type: 'string' },
          label: { type: 'string' },
        },
      },
      ProblemError: {
        type: 'object',
        description: 'RFC 9457 Problem Details JSON error returned on all API 4xx and 5xx responses.',
        required: ['type', 'title', 'status', 'code', 'error', 'message', 'detail', 'resolution'],
        properties: {
          type: { type: 'string', format: 'uri', description: 'Stable URI referencing documentation for this error code.' },
          title: { type: 'string', description: 'Short human-readable summary of the error.' },
          status: { type: 'integer', description: 'HTTP status code.' },
          code: {
            type: 'string',
            description: 'Stable machine-readable error code.',
            enum: [
              'missing_parameter',
              'invalid_parameter',
              'too_many_ids',
              'items_not_found',
              'website_not_found',
              'endpoint_not_found',
              'method_not_allowed',
              'rate_limit_exceeded',
              'internal_error',
            ],
          },
          error: { type: 'string', description: 'Alias of `code` for compatibility with simple clients.' },
          message: { type: 'string', description: 'Alias of `detail` describing what went wrong.' },
          detail: { type: 'string', description: 'Specific explanation of the failure.' },
          resolution: { type: 'string', description: 'Actionable instruction for fixing the request.' },
          docs_url: { type: 'string', format: 'uri', description: 'Developer portal error reference URL.' },
          openapi_url: { type: 'string', format: 'uri', description: 'OpenAPI 3.1.0 specification URL.' },
        },
      },
      HealthResponse: {
        type: 'object',
        additionalProperties: false,
        required: ['status', 'service', 'version', 'api_version', 'api_version_date', 'versioning_policy_url', 'rate_limit', 'timestamp', 'docs_url', 'cli_url', 'openapi_url', 'api_catalog_url', 'totals', 'endpoints', 'unversioned_aliases'],
        properties: {
          status: { type: 'string', enum: ['ok'] },
          service: { type: 'string' },
          brand: { type: 'string' },
          version: { type: 'string' },
          api_version: { type: 'string', enum: ['v1'] },
          api_version_date: { type: 'string', example: '2026-01-01' },
          versioning_policy_url: { type: 'string', format: 'uri' },
          rate_limit: {
            type: 'object',
            additionalProperties: false,
            required: ['requests_per_minute', 'window_seconds', 'scope'],
            properties: {
              requests_per_minute: { type: 'integer' },
              window_seconds: { type: 'integer' },
              scope: { type: 'string' },
            },
          },
          timestamp: { type: 'string', format: 'date-time' },
          docs_url: { type: 'string', format: 'uri' },
          cli_url: { type: 'string', format: 'uri' },
          openapi_url: { type: 'string', format: 'uri' },
          api_catalog_url: { type: 'string', format: 'uri' },
          totals: {
            type: 'object',
            additionalProperties: false,
            required: ['patterns', 'dictionary', 'sounds', 'styleKits', 'fonts', 'foundations', 'prompts', 'websites', 'ecosystem'],
            properties: {
              patterns: { type: 'integer' },
              dictionary: { type: 'integer' },
              sounds: { type: 'integer' },
              styleKits: { type: 'integer' },
              fonts: { type: 'integer' },
              foundations: { type: 'integer' },
              prompts: { type: 'integer' },
              websites: { type: 'integer' },
              ecosystem: { type: 'integer' },
            },
          },
          endpoints: { type: 'array', items: { type: 'string' } },
          unversioned_aliases: { type: 'array', items: { type: 'string' } },
        },
      },
      SearchResultItem: {
        type: 'object',
        required: ['type', 'id', 'title', 'summary', 'category', 'matchedIn', 'matchedVia'],
        properties: {
          type: { type: 'string', enum: ['pattern', 'dictionary', 'sound', 'style', 'font', 'foundation', 'prompt', 'website', 'ecosystem'] },
          id: { type: 'string' },
          title: { type: 'string' },
          summary: { type: 'string' },
          category: { type: 'string' },
          platforms: { type: 'array', items: { type: 'string' } },
          renderMode: { type: 'string' },
          spec: { type: 'string' },
          url: { type: 'string', format: 'uri' },
          prompt: { type: 'string' },
          matchedIn: { type: ['string', 'null'] },
          matchedVia: { type: ['string', 'null'], enum: ['exact', 'synonym', 'fuzzy', null] },
        },
      },
      SearchResponse: {
        type: 'object',
        additionalProperties: false,
        required: ['query', 'type', 'platform', 'render', 'totalMatches', 'returned', 'results'],
        properties: {
          query: { type: 'string' },
          type: { type: 'string' },
          platform: { type: ['string', 'null'] },
          render: { type: ['string', 'null'] },
          totalMatches: { type: 'integer' },
          returned: { type: 'integer' },
          results: { type: 'array', items: { $ref: '#/components/schemas/SearchResultItem' } },
        },
      },
      PromptPackResponse: {
        type: 'object',
        required: ['requestedCount', 'matchedCount', 'missingIds', 'exportMode', 'foundations', 'patterns', 'dictionary', 'sounds', 'styles', 'fonts', 'blueprints', 'prompts', 'websites', 'ecosystem'],
        properties: {
          requestedCount: { type: 'integer' },
          matchedCount: { type: 'integer' },
          missingIds: { type: 'array', items: { type: 'string' } },
          projectName: { type: ['string', 'null'] },
          targetPlatform: { type: ['string', 'null'] },
          colorMode: { type: ['string', 'null'] },
          accentOverride: { type: ['string', 'null'] },
          exportMode: { type: 'string', enum: ['design', 'claude', 'agents', 'cursorrules'] },
          foundations: { type: 'array', items: { $ref: '#/components/schemas/FoundationChapterItem' } },
          patterns: { type: 'array', items: { $ref: '#/components/schemas/CatalogPatternItem' } },
          dictionary: { type: 'array', items: { $ref: '#/components/schemas/DictionaryTermItem' } },
          sounds: { type: 'array', items: { $ref: '#/components/schemas/SoundItem' } },
          styles: { type: 'array', items: { $ref: '#/components/schemas/StyleKitItem' } },
          fonts: { type: 'array', items: { $ref: '#/components/schemas/FontPairingItem' } },
          blueprints: { type: 'array', items: { $ref: '#/components/schemas/LayoutBlueprintItem' } },
          prompts: { type: 'array', items: { $ref: '#/components/schemas/PromptItem' } },
          websites: { type: 'array', items: { $ref: '#/components/schemas/WebsiteItem' } },
          ecosystem: { type: 'array', items: { $ref: '#/components/schemas/EcosystemResourceItem' } },
        },
      },
      TokenPresetJsonResponse: {
        type: 'object',
        required: ['preset'],
        properties: {
          preset: { type: 'string', enum: ['apple-hig', 'dark-ladder', 'motion', 'all'] },
          tokens: { type: 'object', additionalProperties: true },
          appleHig: { type: 'object', additionalProperties: true },
          darkLadder: { type: 'object', additionalProperties: true },
          motion: { type: 'object', additionalProperties: true },
        },
      },
      CatalogPatternItem: {
        type: 'object',
        required: ['id', 'title', 'category', 'renderMode', 'summary', 'timingSpec', 'prompt'],
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          category: { type: 'string' },
          renderMode: { type: 'string', enum: ['css', 'canvas'] },
          summary: { type: 'string' },
          whenToUse: { type: 'string' },
          timingSpec: { type: 'string' },
          prompt: { type: 'string' },
          dos: { type: 'array', items: { type: 'string' } },
          donts: { type: 'array', items: { type: 'string' } },
          codeSnippet: { type: 'string' },
          platforms: { type: 'array', items: { type: 'string' } },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      DictionaryTermItem: {
        type: 'object',
        required: ['id', 'term', 'category', 'vaguePrompt', 'shortDef', 'prompt', 'badLabel', 'goodLabel'],
        properties: {
          id: { type: 'string' },
          term: { type: 'string' },
          category: { type: 'string' },
          vaguePrompt: { type: 'string' },
          shortDef: { type: 'string' },
          prompt: { type: 'string' },
          badLabel: { type: 'string' },
          goodLabel: { type: 'string' },
          relatedPatternId: { type: 'string' },
          relatedFoundationId: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      DictionaryFeedResponse: {
        type: 'object',
        required: ['name', 'version', 'totalTerms', 'terms'],
        properties: {
          name: { type: 'string' },
          version: { type: 'string' },
          homepage: { type: 'string', format: 'uri' },
          totalTerms: { type: 'integer' },
          categories: { type: 'array', items: { $ref: '#/components/schemas/CategoryMetaItem' } },
          terms: { type: 'array', items: { $ref: '#/components/schemas/DictionaryTermItem' } },
        },
      },
      CatalogFeedResponse: {
        type: 'object',
        required: ['name', 'version', 'totalPatterns', 'items'],
        properties: {
          name: { type: 'string' },
          version: { type: 'string' },
          homepage: { type: 'string', format: 'uri' },
          totalPatterns: { type: 'integer' },
          categories: { type: 'array', items: { $ref: '#/components/schemas/CategoryMetaItem' } },
          items: { type: 'array', items: { $ref: '#/components/schemas/CatalogPatternItem' } },
        },
      },
      FoundationChapterItem: {
        type: 'object',
        required: ['id', 'title', 'category', 'platforms', 'summary', 'agentRules'],
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          shortTitle: { type: 'string' },
          category: { type: 'string' },
          platforms: { type: 'array', items: { type: 'string' } },
          authority: { type: 'string' },
          summary: { type: 'string' },
          agentRules: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      FoundationsFeedResponse: {
        type: 'object',
        required: ['name', 'version', 'totalChapters', 'chapters'],
        properties: {
          name: { type: 'string' },
          version: { type: 'string' },
          totalChapters: { type: 'integer' },
          chapters: { type: 'array', items: { $ref: '#/components/schemas/FoundationChapterItem' } },
        },
      },
      PromptItem: {
        type: 'object',
        required: ['id', 'title', 'category', 'summary', 'prompt'],
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          category: { type: 'string' },
          summary: { type: 'string' },
          whenToUse: { type: 'string' },
          prompt: { type: 'string' },
          whyItWorks: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      PromptsFeedResponse: {
        type: 'object',
        required: ['name', 'version', 'totalPrompts', 'prompts'],
        properties: {
          name: { type: 'string' },
          version: { type: 'string' },
          totalPrompts: { type: 'integer' },
          prompts: { type: 'array', items: { $ref: '#/components/schemas/PromptItem' } },
        },
      },
      WebsiteItem: {
        type: 'object',
        required: ['id', 'name', 'domain', 'url', 'category', 'summary', 'stylePrompt'],
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          domain: { type: 'string' },
          url: { type: 'string', format: 'uri' },
          category: { type: 'string' },
          summary: { type: 'string' },
          whatToStudy: { type: 'array', items: { type: 'string' } },
          notablePatterns: { type: 'array', items: { type: 'string' } },
          palette: { type: 'object', additionalProperties: { type: 'string' } },
          stylePrompt: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      WebsitesFeedResponse: {
        type: 'object',
        required: ['name', 'version', 'totalWebsites', 'websites'],
        properties: {
          name: { type: 'string' },
          version: { type: 'string' },
          totalWebsites: { type: 'integer' },
          websites: { type: 'array', items: { $ref: '#/components/schemas/WebsiteItem' } },
        },
      },
      SoundItem: {
        type: 'object',
        required: ['id', 'title', 'category', 'summary', 'timingSpec', 'frequencySpec', 'prompt'],
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          category: { type: 'string' },
          preset: { type: 'string' },
          summary: { type: 'string' },
          timingSpec: { type: 'string' },
          frequencySpec: { type: 'string' },
          hapticPairing: { type: 'string' },
          prompt: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      SoundsFeedResponse: {
        type: 'object',
        required: ['name', 'version', 'totalSounds', 'sounds'],
        properties: {
          name: { type: 'string' },
          version: { type: 'string' },
          totalSounds: { type: 'integer' },
          sounds: { type: 'array', items: { $ref: '#/components/schemas/SoundItem' } },
        },
      },
      StyleKitItem: {
        type: 'object',
        required: ['id', 'name', 'vibe', 'summary', 'fontPair', 'radiusSpec', 'motionSpec', 'designMdPrompt'],
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          vibe: { type: 'string' },
          summary: { type: 'string' },
          fontPair: { type: 'string' },
          radiusSpec: { type: 'string' },
          motionSpec: { type: 'string' },
          designMdPrompt: { type: 'string' },
          cssTokens: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      FontPairingItem: {
        type: 'object',
        required: ['id', 'name', 'category', 'summary', 'displayFont', 'bodyFont', 'prompt'],
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          category: { type: 'string' },
          summary: { type: 'string' },
          displayFont: { type: 'string' },
          bodyFont: { type: 'string' },
          trackingSpec: { type: 'string' },
          leadingSpec: { type: 'string' },
          swiftUiSnippet: { type: 'string' },
          prompt: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      LayoutBlueprintItem: {
        type: 'object',
        required: ['id', 'name', 'bestFor', 'summary', 'gridSpec', 'prompt'],
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          bestFor: { type: 'string' },
          summary: { type: 'string' },
          gridSpec: { type: 'string' },
          kind: { type: 'string' },
          prompt: { type: 'string' },
          tailwindSnippet: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      StylesFeedResponse: {
        type: 'object',
        required: ['name', 'version', 'totalStyleKits', 'styleKits', 'fontPairings', 'layoutBlueprints'],
        properties: {
          name: { type: 'string' },
          version: { type: 'string' },
          totalStyleKits: { type: 'integer' },
          totalFonts: { type: 'integer' },
          totalBlueprints: { type: 'integer' },
          styleKits: { type: 'array', items: { $ref: '#/components/schemas/StyleKitItem' } },
          fontPairings: { type: 'array', items: { $ref: '#/components/schemas/FontPairingItem' } },
          layoutBlueprints: { type: 'array', items: { $ref: '#/components/schemas/LayoutBlueprintItem' } },
        },
      },
      EcosystemResourceItem: {
        type: 'object',
        required: ['id', 'name', 'category', 'platforms', 'summary', 'url'],
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          category: { type: 'string' },
          platforms: { type: 'array', items: { type: 'string' } },
          summary: { type: 'string' },
          bestFor: { type: 'string' },
          agentUsage: { type: 'string' },
          url: { type: 'string', format: 'uri' },
          pricing: { type: 'string' },
          tags: { type: 'array', items: { type: 'string' } },
        },
      },
      EcosystemFeedResponse: {
        type: 'object',
        required: ['name', 'version', 'totalResources', 'resources'],
        properties: {
          name: { type: 'string' },
          version: { type: 'string' },
          totalResources: { type: 'integer' },
          resources: { type: 'array', items: { $ref: '#/components/schemas/EcosystemResourceItem' } },
        },
      },
    },
  },
};
