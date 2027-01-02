import { CORS_HEADERS, prefersMarkdown } from './_contract.js';
import { getLlmsTxt } from './_data.js';
import { jsonProblemError } from './_errors.js';

export async function GET(request?: Request): Promise<Response> {
  try {
    const markdown = await getLlmsTxt();
    return new Response(markdown, {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        'Content-Type': 'text/markdown; charset=utf-8',
        'Vary': 'Accept',
        'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      },
    });
  } catch (err) {
    console.error('Error in /api/md:', err);
    const accept = request?.headers.get('accept') ?? '';
    if (accept.includes('application/json') && !prefersMarkdown(accept)) {
      return jsonProblemError({
        status: 500,
        code: 'internal_error',
        title: 'Markdown Index Unavailable',
        detail: 'Unable to load llms.txt Markdown index.',
        resolution: 'Retry shortly or inspect /api/health.',
      });
    }
    return new Response('# ui.md\n\nMarkdown index temporarily unavailable.\n', {
      status: 500,
      headers: {
        ...CORS_HEADERS,
        'Content-Type': 'text/markdown; charset=utf-8',
        'Vary': 'Accept',
      },
    });
  }
}

export function OPTIONS(): Response {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

// Vercel answers 405 to any method without an export. It sends the headers only.
export { GET as HEAD };
