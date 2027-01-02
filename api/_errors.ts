import { CORS_HEADERS, SITE_URL, type ErrorCode } from './_contract.js';

export interface ProblemErrorOptions {
  status: number;
  code: ErrorCode;
  title: string;
  detail: string;
  resolution: string;
  extraHeaders?: Record<string, string>;
  extraFields?: Record<string, unknown>;
}

/** A value from the request, short enough to repeat in an error. */
export const shorten = (value: string, max = 80) => (value.length > max ? `${value.slice(0, max)}…` : value);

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
