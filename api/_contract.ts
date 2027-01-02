/**
 * The API contract: versions, limits, headers, error codes, and query parameters.
 * proxy.ts and the handlers enforce it, and scripts/generate/openapi.mjs documents it.
 * Keep this file free of Node imports, so the proxy can load it.
 */
import { INDUSTRY_LOOKS, OLD_LOOK_IDS } from '../src/data/industryLooks.js';

export const SITE_URL = 'https://uimd.dev';
export const API_VERSION = 'v1';
export const API_VERSION_DATE = '2026-01-01';
export const SUPPORTED_API_VERSIONS = new Set([API_VERSION, '1', API_VERSION_DATE]);
export const RATE_LIMIT_MAX = 120;
export const RATE_LIMIT_WINDOW_SECONDS = 60;

/** Each slug is served at /api/v1/<slug>, with /api/<slug> as an alias. */
export const API_SUMMARIES = {
  health: 'Check API health, versioning, and catalog totals',
  search: 'Search patterns, dictionary terms, sounds, styles, fonts, guidelines, prompts, websites, industry templates, and tools',
  pack: 'Bundle selected IDs into a self-contained spec',
  tokens: 'Export starter design tokens',
  preview: 'Fetch allowlisted website OG preview image',
  md: 'Retrieve compact llms.txt Markdown index',
  og: 'Render showcase OpenGraph social card',
};
export type ApiSlug = keyof typeof API_SUMMARIES;
export const API_SLUGS = Object.keys(API_SUMMARIES) as ApiSlug[];

export const ERROR_CODES = [
  'missing_parameter',
  'invalid_parameter',
  'too_many_ids',
  'items_not_found',
  'website_not_found',
  'endpoint_not_found',
  'method_not_allowed',
  'rate_limit_exceeded',
  'internal_error',
] as const;
export type ErrorCode = (typeof ERROR_CODES)[number];

export const CORS_HEADERS: Record<string, string> = {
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

/** For a generated SVG. Opened on its own, it cannot run scripts or load anything. */
export const SVG_HEADERS: Record<string, string> = {
  'Content-Type': 'image/svg+xml; charset=utf-8',
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox",
};

export interface QueryParam {
  description: string;
  /** JSON Schema, published as is. parseQuery() enforces enum, maxLength, minimum, and maximum. */
  schema: {
    type: 'string' | 'integer';
    enum?: readonly string[];
    default?: string | number;
    minLength?: number;
    maxLength?: number;
    minimum?: number;
    maximum?: number;
    pattern?: string;
  };
  example: string | number;
  required?: boolean;
  /** The handler cleans or checks the value itself, so parseQuery() passes it through. */
  handlerChecked?: boolean;
  /** Error text for a value over maxLength. */
  tooLong?: { title: string; resolution: string };
}

const MAX_IDS_LENGTH = 1600;
const MAX_QUERY_LENGTH = 120;
/** Longer project names and labels are cut, not rejected. */
export const MAX_LABEL_LENGTH = 80;
export const MAX_BRIEF_LENGTH = 300;
export const MAX_PACK_IDS = 40;

export const QUERY = {
  search: {
    q: {
      description: `Search query (max ${MAX_QUERY_LENGTH} chars; e.g. "apple hig", "click sound", "liquid glass", "sf pro").`,
      schema: { type: 'string', maxLength: MAX_QUERY_LENGTH, default: '' },
      example: 'apple hig',
      tooLong: {
        title: 'Query Too Long',
        resolution: `Shorten your search query to ${MAX_QUERY_LENGTH} characters or fewer.`,
      },
    },
    type: {
      description: 'Restrict search to a single collection or search all.',
      schema: {
        type: 'string',
        enum: ['all', 'pattern', 'dictionary', 'sound', 'style', 'font', 'foundation', 'prompt', 'website', 'industry', 'ecosystem'],
        default: 'all',
      },
      example: 'pattern',
    },
    platform: {
      description: 'Filter results that target a specific platform.',
      schema: { type: 'string', enum: ['web', 'mobile', 'desktop'] },
      example: 'web',
    },
    render: {
      description: 'Filter UI patterns by render mode.',
      schema: { type: 'string', enum: ['all', 'css', 'canvas'], default: 'all' },
      example: 'css',
    },
    limit: {
      description: 'Maximum number of ranked results to return (1 to 50).',
      schema: { type: 'integer', minimum: 1, maximum: 50, default: 15 },
      example: 5,
    },
    format: {
      description: 'Output format override (`json` or `md` / `markdown`). Honors `Accept: text/markdown` when omitted.',
      schema: { type: 'string', enum: ['json', 'md', 'markdown'] },
      example: 'json',
    },
  },
  pack: {
    ids: {
      description: `Comma-separated list of up to ${MAX_PACK_IDS} unique item IDs.`,
      schema: { type: 'string', maxLength: MAX_IDS_LENGTH },
      example: 'liquid-glass-control-layer,overshoot-toggle',
      tooLong: {
        title: 'Parameter Too Long',
        resolution: `Pass up to ${MAX_PACK_IDS} comma-separated IDs within ${MAX_IDS_LENGTH} characters.`,
      },
    },
    export: {
      description:
        'Build a project file from the IDs instead of a plain list: `design` (DESIGN.md, full spec), `claude` (CLAUDE.md), `agents` (AGENTS.md), `cursorrules` (a Cursor rule file), or `tokens` (tokens.css, or Theme.swift for platform `ios`). The same files as the website checkout.',
      schema: { type: 'string', enum: ['design', 'claude', 'agents', 'cursorrules', 'tokens'] },
      example: 'design',
    },
    name: {
      description: `Optional project name included in the generated spec title. Cut to ${MAX_LABEL_LENGTH} characters.`,
      schema: { type: 'string' },
      example: 'Acme Workspace',
      handlerChecked: true,
    },
    brief: {
      description: `What is being built, in one or two sentences. Opens the file when \`export\` is set. Cut to ${MAX_BRIEF_LENGTH} characters.`,
      schema: { type: 'string' },
      example: 'A habit tracker for busy parents',
      handlerChecked: true,
    },
    platform: {
      description: `Target platform. With \`export\`, \`web\`, \`ios\`, and \`desktop\` change what the file contains. Otherwise it is a label, cut to ${MAX_LABEL_LENGTH} characters.`,
      schema: { type: 'string' },
      example: 'web',
      handlerChecked: true,
    },
    mode: {
      description: `Color mode. With \`export\`, \`light\` and \`dark\` limit the tokens to one mode. Otherwise it is a label, cut to ${MAX_LABEL_LENGTH} characters.`,
      schema: { type: 'string' },
      example: 'light-and-dark',
      handlerChecked: true,
    },
    look: {
      description: 'Look of the industry templates in `ids`. Changes their colors, fonts, layout rules, and photos, and keeps their words. `styles` in /industries.json lists the looks that fit each template, and the others work too. `minimal`, `modern`, and `apple` are the old names of `minimalist`, `modern-clean`, and `sleek-premium`.',
      schema: { type: 'string', enum: [...INDUSTRY_LOOKS.map((look) => look.id), ...Object.keys(OLD_LOOK_IDS)], default: 'illustrated' },
      example: 'vintage',
    },
    accent: {
      description: 'Accent color that replaces the style kit accent (#RGB, #RGBA, #RRGGBB, or #RRGGBBAA).',
      schema: {
        type: 'string',
        maxLength: 9,
        pattern: '^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$',
      },
      example: '#0071e3',
      handlerChecked: true,
    },
    format: {
      description: 'Output format (`md`, `markdown`, or `json`).',
      schema: { type: 'string', enum: ['json', 'md', 'markdown'] },
      example: 'json',
    },
  },
  tokens: {
    preset: {
      description: 'Token preset to export.',
      schema: { type: 'string', enum: ['apple-hig', 'dark-ladder', 'motion', 'all'], default: 'apple-hig' },
      example: 'apple-hig',
    },
    format: {
      description: 'Serialization format.',
      schema: { type: 'string', enum: ['css', 'tailwind', 'json'], default: 'css' },
      example: 'json',
    },
    download: {
      description: 'Set to `1` or `true` to include `Content-Disposition: attachment`.',
      schema: { type: 'string', enum: ['0', '1', 'true', 'false'], default: '0' },
      example: '0',
    },
  },
  preview: {
    id: {
      description: 'Allowlisted website ID from `/websites.json` (e.g. `linear`, `stripe`, `apple`).',
      schema: { type: 'string', minLength: 1 },
      example: 'linear',
      required: true,
      handlerChecked: true,
    },
  },
} as const satisfies Record<string, Record<string, QueryParam>>;

/** True when the Accept header names Markdown, and ranks neither HTML nor JSON above it. */
export function prefersMarkdown(acceptHeader: string | null): boolean {
  const ranks = new Map(
    (acceptHeader ?? '').split(',').map((part) => {
      const [media, ...params] = part.split(';').map((piece) => piece.trim().toLowerCase());
      const q = Number.parseFloat(params.find((p) => p.startsWith('q='))?.slice(2) ?? '1');
      return [media, Number.isFinite(q) ? q : 1];
    }),
  );
  const markdown = ranks.get('text/markdown') ?? 0;
  return markdown > 0 && markdown >= (ranks.get('text/html') ?? 0) && markdown >= (ranks.get('application/json') ?? 0);
}
