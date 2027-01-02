import { APPLE_HIG_TOKENS, DARK_LADDER_TOKENS, MOTION_TOKENS, buildCss, buildTailwind, type TokenPresetId } from '../src/brand/starterTokens.js';
import { CORS_HEADERS, QUERY } from './_contract.js';
import { jsonProblemError } from './_errors.js';
import { parseQuery } from './_query.js';

export function GET(request: Request): Response {
  try {
    const { query, error } = parseQuery(QUERY.tokens, request);
    if (error) return error;
    const preset = (query.preset || QUERY.tokens.preset.schema.default) as TokenPresetId;
    const format = query.format || QUERY.tokens.format.schema.default;
    const download = query.download === '1' || query.download === 'true';

    let body = '';
    let contentType = 'text/css; charset=utf-8';
    let ext = 'css';

    if (format === 'json') {
      const payload =
        preset === 'apple-hig'
          ? { preset, tokens: APPLE_HIG_TOKENS }
          : preset === 'dark-ladder'
          ? { preset, tokens: DARK_LADDER_TOKENS }
          : preset === 'motion'
          ? { preset, tokens: MOTION_TOKENS }
          : { preset, appleHig: APPLE_HIG_TOKENS, darkLadder: DARK_LADDER_TOKENS, motion: MOTION_TOKENS };
      body = JSON.stringify(payload, null, 2) + '\n';
      contentType = 'application/json; charset=utf-8';
      ext = 'json';
    } else if (format === 'tailwind') {
      body = buildTailwind(preset);
    } else {
      body = buildCss(preset);
    }

    const headers: Record<string, string> = {
      ...CORS_HEADERS,
      'Content-Type': contentType,
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
    };
    if (download) {
      headers['Content-Disposition'] = `attachment; filename="${preset}-tokens.${ext}"`;
    }

    return new Response(body, { status: 200, headers });
  } catch (err) {
    console.error('Error in /api/tokens:', err);
    return jsonProblemError({
      status: 500,
      code: 'internal_error',
      title: 'Token Generation Failed',
      detail: 'Unable to generate design tokens.',
      resolution: 'Retry shortly or inspect /api/health.',
    });
  }
}

export function OPTIONS(): Response {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

// Vercel answers 405 to any method without an export. It sends the headers only.
export { GET as HEAD };
