import {
  CORS_HEADERS,
  getCatalog,
  getEcosystem,
  getFoundations,
  getPrompts,
  getWebsites,
  prefersMarkdown,
} from './_data.js';

interface SearchResult {
  type: 'pattern' | 'foundation' | 'prompt' | 'website' | 'ecosystem';
  id: string;
  title: string;
  summary: string;
  category: string;
  platforms?: string[];
  spec?: string;
  url?: string;
  prompt?: string;
  score: number;
}

function scoreText(query: string, terms: string[], fields: [string, number][]): number {
  if (!query) return 1;
  let score = 0;
  for (const [text, weight] of fields) {
    const lower = text.toLowerCase();
    if (lower === query) score += weight * 6;
    else if (lower.includes(query)) score += weight * 3;
    for (const term of terms) {
      if (term.length > 1 && lower.includes(term)) score += weight;
    }
  }
  return score;
}

export async function GET(request: Request): Promise<Response> {
  try {
    const url = new URL(request.url);
    const q = (url.searchParams.get('q') ?? '').trim().toLowerCase();
    const typeFilter = (url.searchParams.get('type') ?? 'all').trim().toLowerCase();
    const platformFilter = (url.searchParams.get('platform') ?? '').trim().toLowerCase();
    const rawLimit = Number.parseInt(url.searchParams.get('limit') ?? '15', 10);
    const limit = Number.isFinite(rawLimit) ? Math.min(50, Math.max(1, rawLimit)) : 15;
    const formatParam = (url.searchParams.get('format') ?? '').trim().toLowerCase();
    const asMarkdown =
      formatParam === 'md' ||
      formatParam === 'markdown' ||
      (formatParam !== 'json' && prefersMarkdown(request.headers.get('accept')));

    const terms = q.split(/\s+/).filter(Boolean);
    const want = (t: string) => typeFilter === 'all' || typeFilter === t;

    const results: SearchResult[] = [];

    if (want('foundation')) {
      const foundations = await getFoundations();
      for (const f of foundations) {
        if (platformFilter && !f.platforms.includes(platformFilter)) continue;
        const score = scoreText(q, terms, [
          [f.id, 4],
          [f.title, 4],
          [f.authority, 2],
          [f.tags.join(' '), 2],
          [f.summary, 1],
          [f.agentRules, 0.5],
        ]);
        if (score > 0) {
          results.push({
            type: 'foundation',
            id: f.id,
            title: f.title,
            summary: f.summary,
            category: f.category,
            platforms: f.platforms,
            prompt: f.agentRules,
            score,
          });
        }
      }
    }

    if (want('pattern')) {
      const patterns = await getCatalog();
      for (const p of patterns) {
        const plats = p.platforms ?? ['web'];
        if (platformFilter && !plats.includes(platformFilter)) continue;
        const score = scoreText(q, terms, [
          [p.id, 4],
          [p.title, 4],
          [p.tags.join(' '), 2],
          [p.summary, 1.5],
          [p.whenToUse, 1],
          [p.prompt, 0.5],
        ]);
        if (score > 0) {
          results.push({
            type: 'pattern',
            id: p.id,
            title: p.title,
            summary: p.summary,
            category: p.category,
            platforms: plats,
            spec: p.timingSpec,
            prompt: p.prompt,
            score,
          });
        }
      }
    }

    if (want('prompt')) {
      const prompts = await getPrompts();
      for (const pr of prompts) {
        if (platformFilter && !pr.tags.includes(platformFilter)) continue;
        const score = scoreText(q, terms, [
          [pr.id, 4],
          [pr.title, 4],
          [pr.tags.join(' '), 2],
          [pr.summary, 1.5],
          [pr.prompt, 0.6],
        ]);
        if (score > 0) {
          results.push({
            type: 'prompt',
            id: pr.id,
            title: pr.title,
            summary: pr.summary,
            category: pr.category,
            prompt: pr.prompt,
            score,
          });
        }
      }
    }

    if (want('website')) {
      const websites = await getWebsites();
      for (const w of websites) {
        const score = scoreText(q, terms, [
          [w.id, 4],
          [w.name, 4],
          [w.domain, 3],
          [w.tags.join(' '), 2],
          [w.notablePatterns.join(' '), 2],
          [w.summary, 1.5],
        ]);
        if (score > 0) {
          results.push({
            type: 'website',
            id: w.id,
            title: w.name,
            summary: w.summary,
            category: w.category,
            url: w.url,
            prompt: w.stylePrompt,
            score,
          });
        }
      }
    }

    if (want('ecosystem')) {
      const ecosystem = await getEcosystem();
      for (const e of ecosystem) {
        if (platformFilter && !e.platforms.includes(platformFilter)) continue;
        const score = scoreText(q, terms, [
          [e.id, 4],
          [e.name, 4],
          [e.tags.join(' '), 2],
          [e.summary, 1.5],
          [e.bestFor, 1],
        ]);
        if (score > 0) {
          results.push({
            type: 'ecosystem',
            id: e.id,
            title: e.name,
            summary: e.summary,
            category: e.category,
            platforms: e.platforms,
            url: e.url,
            score,
          });
        }
      }
    }

    results.sort((a, b) => b.score - a.score);
    const sliced = results.slice(0, limit).map(({ score: _score, ...rest }) => rest);

    if (asMarkdown) {
      const lines = [
        `# Agent UI Library Search${q ? `: "${q}"` : ''}`,
        '',
        `- Matches returned: ${sliced.length} of ${results.length}`,
        `- Filter: type=\`${typeFilter}\`${platformFilter ? `, platform=\`${platformFilter}\`` : ''}`,
        '',
      ];
      for (const r of sliced) {
        lines.push(`## ${r.title} (\`${r.id}\` · ${r.type})`);
        lines.push(r.summary);
        if (r.spec) lines.push(`- Spec: ${r.spec}`);
        if (r.platforms?.length) lines.push(`- Platforms: ${r.platforms.join(', ')}`);
        if (r.url) lines.push(`- URL: ${r.url}`);
        if (r.prompt) {
          lines.push('', '```text', r.prompt, '```');
        }
        lines.push('');
      }
      if (sliced.length > 0) {
        const packIds = sliced.slice(0, 10).map((r) => r.id).join(',');
        lines.push(`---`, `Bundle top results: \`/api/pack?ids=${packIds}\``);
      }
      return new Response(lines.join('\n'), {
        status: 200,
        headers: {
          ...CORS_HEADERS,
          'Content-Type': 'text/markdown; charset=utf-8',
          'Vary': 'Accept',
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      });
    }

    return new Response(
      JSON.stringify(
        {
          query: q,
          type: typeFilter,
          platform: platformFilter || null,
          totalMatches: results.length,
          returned: sliced.length,
          results: sliced,
        },
        null,
        2,
      ),
      {
        status: 200,
        headers: {
          ...CORS_HEADERS,
          'Content-Type': 'application/json; charset=utf-8',
          'Vary': 'Accept',
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      },
    );
  } catch (err) {
    console.error('Error in /api/search:', err);
    return new Response(JSON.stringify({ error: 'Search failed' }), {
      status: 500,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json; charset=utf-8' },
    });
  }
}

export function OPTIONS(): Response {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}
