import { next, rewrite } from '@vercel/functions';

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

  if (url.pathname === '/' || url.pathname === '/index.html') {
    if (wantsMd) {
      return rewrite(new URL('/api/md', request.url));
    }
    return next({ headers: { Vary: 'Accept' } });
  }

  if (wantsMd) {
    const md404 = [
      '# 404 — Not Found',
      '',
      `No resource exists at \`${url.pathname}\`.`,
      '',
      '## Valid Agent UI Library Endpoints',
      '',
      '- [`/llms.txt`](/llms.txt) — Compact LLM index',
      '- [`/llms-full.txt`](/llms-full.txt) — Complete single-file reference',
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
