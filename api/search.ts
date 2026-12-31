import {
  CORS_HEADERS,
  getCatalog,
  getEcosystem,
  getFonts,
  getFoundations,
  getPrompts,
  getSounds,
  getStyles,
  getWebsites,
  prefersMarkdown,
} from './_data.js';
import {
  rankEcosystem,
  rankFonts,
  rankFoundations,
  rankPatterns,
  rankPrompts,
  rankSounds,
  rankStyleKits,
  rankWebsites,
} from '../src/utils/smartSearch.js';

interface SearchResult {
  type: 'pattern' | 'sound' | 'style' | 'font' | 'foundation' | 'prompt' | 'website' | 'ecosystem';
  id: string;
  title: string;
  summary: string;
  category: string;
  platforms?: string[];
  renderMode?: string;
  spec?: string;
  url?: string;
  prompt?: string;
  matchedIn: string | null;
  matchedVia: 'exact' | 'synonym' | 'fuzzy' | null;
  score: number;
}

export async function GET(request: Request): Promise<Response> {
  try {
    const url = new URL(request.url);
    const q = (url.searchParams.get('q') ?? '').trim();
    const typeFilter = (url.searchParams.get('type') ?? 'all').trim().toLowerCase();
    const platformFilter = (url.searchParams.get('platform') ?? '').trim().toLowerCase();
    const renderFilter = (url.searchParams.get('render') ?? '').trim().toLowerCase();
    const rawLimit = Number.parseInt(url.searchParams.get('limit') ?? '15', 10);
    const limit = Number.isFinite(rawLimit) ? Math.min(50, Math.max(1, rawLimit)) : 15;
    const formatParam = (url.searchParams.get('format') ?? '').trim().toLowerCase();
    const asMarkdown =
      formatParam === 'md' ||
      formatParam === 'markdown' ||
      (formatParam !== 'json' && prefersMarkdown(request.headers.get('accept')));

    const want = (t: string) => typeFilter === 'all' || typeFilter === t;
    const results: SearchResult[] = [];

    if (want('foundation')) {
      const foundations = (await getFoundations()).filter(
        (f) => !platformFilter || f.platforms.includes(platformFilter),
      );
      for (const m of rankFoundations(foundations, q)) {
        results.push({
          type: 'foundation',
          id: m.item.id,
          title: m.item.title,
          summary: m.item.summary,
          category: m.item.category,
          platforms: m.item.platforms,
          prompt: m.item.agentRules,
          matchedIn: m.matchedIn,
          matchedVia: m.matchedVia,
          score: m.score,
        });
      }
    }

    if (want('pattern')) {
      const patterns = (await getCatalog()).filter((p) => {
        const plats = p.platforms ?? ['web'];
        if (platformFilter && !plats.includes(platformFilter)) return false;
        if ((renderFilter === 'css' || renderFilter === 'canvas') && p.renderMode !== renderFilter) {
          return false;
        }
        return true;
      });
      for (const m of rankPatterns(patterns, q)) {
        results.push({
          type: 'pattern',
          id: m.item.id,
          title: m.item.title,
          summary: m.item.summary,
          category: m.item.category,
          platforms: m.item.platforms ?? ['web'],
          renderMode: m.item.renderMode,
          spec: m.item.timingSpec,
          prompt: m.item.prompt,
          matchedIn: m.matchedIn,
          matchedVia: m.matchedVia,
          score: m.score,
        });
      }
    }

    if (want('prompt')) {
      const prompts = (await getPrompts()).filter(
        (pr) => !platformFilter || pr.tags.includes(platformFilter),
      );
      for (const m of rankPrompts(prompts, q)) {
        results.push({
          type: 'prompt',
          id: m.item.id,
          title: m.item.title,
          summary: m.item.summary,
          category: m.item.category,
          prompt: m.item.prompt,
          matchedIn: m.matchedIn,
          matchedVia: m.matchedVia,
          score: m.score,
        });
      }
    }

    if (want('website')) {
      const websites = await getWebsites();
      for (const m of rankWebsites(websites, q)) {
        results.push({
          type: 'website',
          id: m.item.id,
          title: m.item.name,
          summary: m.item.summary,
          category: m.item.category,
          url: m.item.url,
          prompt: m.item.stylePrompt,
          matchedIn: m.matchedIn,
          matchedVia: m.matchedVia,
          score: m.score,
        });
      }
    }

    if (want('ecosystem')) {
      const ecosystem = (await getEcosystem()).filter(
        (e) => !platformFilter || e.platforms.includes(platformFilter),
      );
      for (const m of rankEcosystem(ecosystem, q)) {
        results.push({
          type: 'ecosystem',
          id: m.item.id,
          title: m.item.name,
          summary: m.item.summary,
          category: m.item.category,
          platforms: m.item.platforms,
          url: m.item.url,
          matchedIn: m.matchedIn,
          matchedVia: m.matchedVia,
          score: m.score,
        });
      }
    }

    if (want('sound')) {
      const sounds = await getSounds();
      for (const m of rankSounds(sounds, q)) {
        results.push({
          type: 'sound',
          id: m.item.id,
          title: m.item.title,
          summary: m.item.summary,
          category: m.item.category,
          spec: `${m.item.timingSpec} · ${m.item.frequencySpec}`,
          prompt: m.item.prompt,
          matchedIn: m.matchedIn,
          matchedVia: m.matchedVia,
          score: m.score,
        });
      }
    }

    if (want('style')) {
      const styles = await getStyles();
      for (const m of rankStyleKits(styles, q)) {
        results.push({
          type: 'style',
          id: m.item.id,
          title: m.item.name,
          summary: m.item.summary,
          category: 'style-kit',
          spec: `${m.item.fontPair} · ${m.item.radiusSpec}`,
          prompt: m.item.designMdPrompt,
          matchedIn: m.matchedIn,
          matchedVia: m.matchedVia,
          score: m.score,
        });
      }
    }

    if (want('font')) {
      const fonts = await getFonts();
      for (const m of rankFonts(fonts, q)) {
        results.push({
          type: 'font',
          id: m.item.id,
          title: m.item.name,
          summary: m.item.summary,
          category: m.item.category,
          spec: `${m.item.displayFont} + ${m.item.bodyFont} · ${m.item.trackingSpec}`,
          prompt: m.item.prompt,
          matchedIn: m.matchedIn,
          matchedVia: m.matchedVia,
          score: m.score,
        });
      }
    }

    results.sort((a, b) => b.score - a.score);
    const sliced = results.slice(0, limit).map(({ score: _score, ...rest }) => rest);

    if (asMarkdown) {
      const lines = [
        `# Agent UI Library Search${q ? `: "${q}"` : ''}`,
        '',
        `- Matches returned: ${sliced.length} of ${results.length}`,
        `- Filter: type=\`${typeFilter}\`${platformFilter ? `, platform=\`${platformFilter}\`` : ''}${renderFilter ? `, render=\`${renderFilter}\`` : ''}`,
        '',
      ];
      for (const r of sliced) {
        lines.push(`## ${r.title} (\`${r.id}\` · ${r.type})`);
        lines.push(r.summary);
        if (r.spec) lines.push(`- Spec: ${r.spec}`);
        if (r.platforms?.length) lines.push(`- Platforms: ${r.platforms.join(', ')}`);
        if (r.renderMode) lines.push(`- Render: ${r.renderMode}`);
        if (r.matchedIn || r.matchedVia) {
          lines.push(`- Match: ${[r.matchedIn ? `in ${r.matchedIn}` : null, r.matchedVia].filter(Boolean).join(' · ')}`);
        }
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
          render: renderFilter || null,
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
