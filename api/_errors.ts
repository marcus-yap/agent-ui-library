import { CORS_HEADERS, RATE_LIMIT_WINDOW_SECONDS } from './_data.js';

export const SITE_URL = 'https://uimd.dev';

export interface ProblemErrorOptions {
  status: number;
  code: string;
  title: string;
  detail: string;
  resolution: string;
  extraHeaders?: Record<string, string>;
  extraFields?: Record<string, unknown>;
}

export function jsonProblemError(opts: ProblemErrorOptions): Response {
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
      ...CORS_HEADERS,
      'Content-Type': 'application/problem+json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...(opts.extraHeaders ?? {}),
    },
  });
}

export function rateLimitedProblemError(retryAfterSeconds = RATE_LIMIT_WINDOW_SECONDS): Response {
  const wait = Math.max(1, Math.floor(retryAfterSeconds));
  return jsonProblemError({
    status: 429,
    code: 'rate_limit_exceeded',
    title: 'Rate Limit Exceeded',
    detail: 'Too many requests from this IP within the current 60-second window.',
    resolution: `Wait ${wait} seconds (see Retry-After) before retrying, or cache static JSON feeds such as /catalog.json.`,
    extraHeaders: {
      'Retry-After': String(wait),
      'RateLimit': `"default";r=0;t=${wait}`,
      'X-RateLimit-Remaining': '0',
      'X-RateLimit-Reset': String(wait),
    },
    extraFields: { retry_after_seconds: wait },
  });
}
