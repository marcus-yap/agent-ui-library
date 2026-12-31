import { next, rewrite } from '@vercel/functions';

const TRUST_MARKDOWN: Record<string, string> = {
  '/about': [
    '# About Agent UI Library',
    '',
    'Agent UI Library is an open-source reference that helps designers, frontend engineers, and AI coding agents build calm, accessible, high-craft interfaces across Web, Mobile, and Desktop.',
    '',
    '## Why This Library Exists',
    '',
    'Default AI-generated interfaces often repeat the same visual clichés: purple neon glows, nested borders, vague buzzword copy, and cramped touch targets. Agent UI Library pairs live, working examples with exact timing curves, platform rules, and anti-slop checklists so builders can inspect real behavior and give coding agents precise direction.',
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
    'Created and maintained by Marcus Yap in Singapore. Source repository: https://github.com/marcus-yap/agent-ui-library',
    '',
    '- [Home](/): Main interactive library and `/llms.txt` index',
    '- [Contact](/contact): Maintainer email, GitHub Issues, and removal requests',
    '- [Privacy Policy](/privacy): Zero tracking cookies and local theme storage disclosure',
    '',
  ].join('\n'),
  '/contact': [
    '# Contact Agent UI Library',
    '',
    'Reach the maintainer of Agent UI Library for technical support, pattern submissions, corrections, security disclosures, or content removal requests.',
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
    '# Privacy Policy — Agent UI Library',
    '',
    'Agent UI Library is built to respect visitor privacy. We do not require accounts, do not run advertising or analytics trackers, and do not sell personal data.',
    '',
    '## Information We Do Not Collect',
    '',
    'Agent UI Library requires no sign-in, no forms, and no payment details. The site sets zero tracking cookies, uses zero third-party advertising pixels, and loads zero external behavioral analytics or font-tracking scripts.',
    '',
    'All search, filtering, and prompt-pack assembly run locally in your browser using static catalog bundles shipped with the page.',
    '',
    '## Browser Local Storage',
    '',
    '- `agent-ui-theme`: Stores your optional `light` or `dark` theme preference across visits. You can clear it at any time in your browser settings.',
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
    'Effective date: December 31, 2026.',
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
      '## Valid Agent UI Library Endpoints',
      '',
      '- [`/llms.txt`](/llms.txt) — Compact LLM index',
      '- [`/llms-full.txt`](/llms-full.txt) — Complete single-file reference',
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
