import {
  CORS_HEADERS,
  getCatalog,
  getFoundations,
  getPrompts,
  getSounds,
  getStyles,
  getWebsites,
  prefersMarkdown,
} from './_data.js';

export async function GET(request: Request): Promise<Response> {
  try {
    const url = new URL(request.url);
    const rawIds = (url.searchParams.get('ids') ?? '').trim();
    const formatParam = (url.searchParams.get('format') ?? '').trim().toLowerCase();
    const asJson =
      formatParam === 'json' ||
      (formatParam !== 'md' &&
        formatParam !== 'markdown' &&
        !prefersMarkdown(request.headers.get('accept')) &&
        (request.headers.get('accept') ?? '').includes('application/json'));

    const ids = Array.from(
      new Set(
        rawIds
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      ),
    ).slice(0, 40);

    if (ids.length === 0) {
      const guide = [
        '# Agent UI Library — Shareable Prompt Pack API',
        '',
        'Pass comma-separated IDs (up to 40) from patterns, foundations, prompts, or websites:',
        '',
        '```text',
        '/api/pack?ids=liquid-glass-control-layer,overshoot-toggle,asd-ste100-plain-technical-english',
        '```',
        '',
        'Optional query parameter: `format=md` (default) or `format=json`.',
        'Find IDs with `/api/search?q=<topic>&format=md` or browse the web showcase.',
        '',
      ].join('\n');

      if (asJson) {
        return new Response(
          JSON.stringify(
            {
              usage: '/api/pack?ids=id1,id2&format=md|json',
              example: '/api/pack?ids=liquid-glass-control-layer,overshoot-toggle',
              maxIds: 40,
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
            },
          },
        );
      }

      return new Response(guide, {
        status: 200,
        headers: {
          ...CORS_HEADERS,
          'Content-Type': 'text/markdown; charset=utf-8',
          'Vary': 'Accept',
          'Cache-Control': 'public, s-maxage=3600',
        },
      });
    }

    const [catalog, foundations, prompts, websites, sounds, styles] = await Promise.all([
      getCatalog(),
      getFoundations(),
      getPrompts(),
      getWebsites(),
      getSounds(),
      getStyles(),
    ]);

    const idSet = new Set(ids);
    const matchedFoundations = foundations.filter((f) => idSet.has(f.id));
    const matchedPatterns = catalog.filter((p) => idSet.has(p.id));
    const matchedPrompts = prompts.filter((pr) => idSet.has(pr.id));
    const matchedWebsites = websites.filter((w) => idSet.has(w.id));
    const matchedSounds = sounds.filter((s) => idSet.has(s.id));
    const matchedStyles = styles.filter((st) => idSet.has(st.id));

    const foundSet = new Set([
      ...matchedFoundations.map((f) => f.id),
      ...matchedPatterns.map((p) => p.id),
      ...matchedPrompts.map((p) => p.id),
      ...matchedWebsites.map((w) => w.id),
      ...matchedSounds.map((s) => s.id),
      ...matchedStyles.map((st) => st.id),
    ]);
    const missingIds = ids.filter((id) => !foundSet.has(id));

    if (asJson) {
      return new Response(
        JSON.stringify(
          {
            requestedCount: ids.length,
            matchedCount: foundSet.size,
            missingIds,
            foundations: matchedFoundations,
            patterns: matchedPatterns,
            sounds: matchedSounds,
            styles: matchedStyles,
            prompts: matchedPrompts,
            websites: matchedWebsites,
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
    }

    const lines: string[] = [
      '# Frontend Build Spec (Agent UI Library)',
      '',
      'Apply these selected foundation rules, UI patterns, style references, and prompts directly. Every instruction below is self-contained.',
      '',
    ];

    if (matchedFoundations.length > 0) {
      lines.push(`## Foundations & HIG Rules (${matchedFoundations.length})`, '');
      for (const f of matchedFoundations) {
        lines.push(`### ${f.title} (\`${f.id}\`)`, '', f.agentRules, '');
      }
    }

    if (matchedPatterns.length > 0) {
      lines.push(`## UI Patterns (${matchedPatterns.length})`, '');
      for (const p of matchedPatterns) {
        lines.push(`### ${p.title} (\`${p.id}\`)`);
        lines.push(`- Spec: ${p.timingSpec} | Platforms: ${(p.platforms ?? ['web']).join(', ')}`);
        lines.push(`- Instruction: ${p.prompt}`);
        lines.push(`- Avoid: ${p.donts.join(' ')}`);
        if (p.accessibilityNotes) lines.push(`- Accessibility: ${p.accessibilityNotes}`);
        lines.push('');
      }
    }

    if (matchedWebsites.length > 0) {
      lines.push(`## Reference Site Direction (${matchedWebsites.length})`, '');
      for (const w of matchedWebsites) {
        lines.push(`### ${w.name} (${w.domain})`, '', w.stylePrompt, '');
      }
    }

    if (matchedSounds.length > 0) {
      lines.push(`## UI Sound Specifications (${matchedSounds.length})`, '');
      for (const s of matchedSounds) {
        lines.push(`### ${s.title} (\`${s.id}\`)`);
        lines.push(`- Spec: ${s.timingSpec} | ${s.frequencySpec}`);
        lines.push(`- Haptics: ${s.hapticPairing}`);
        lines.push('', s.prompt, '');
      }
    }

    if (matchedStyles.length > 0) {
      lines.push(`## Brand Style Kits (${matchedStyles.length})`, '');
      for (const st of matchedStyles) {
        lines.push(`### ${st.name} (\`${st.id}\`)`, '', st.designMdPrompt, '');
      }
    }

    if (matchedPrompts.length > 0) {
      lines.push(`## Agent Prompts (${matchedPrompts.length})`, '');
      for (const pr of matchedPrompts) {
        lines.push(`### ${pr.title} (\`${pr.id}\`)`, '', pr.prompt, '');
      }
    }

    if (missingIds.length > 0) {
      lines.push(`---`, `Unmatched IDs: ${missingIds.map((id) => `\`${id}\``).join(', ')}`, '');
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
  } catch (err) {
    console.error('Error in /api/pack:', err);
    return new Response('Failed to generate prompt pack.', {
      status: 500,
      headers: { ...CORS_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
}

export function OPTIONS(): Response {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}
