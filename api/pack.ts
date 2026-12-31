import {
  CORS_HEADERS,
  getBlueprints,
  getCatalog,
  getFonts,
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

    const [catalog, foundations, prompts, websites, sounds, styles, fonts, blueprints] = await Promise.all([
      getCatalog(),
      getFoundations(),
      getPrompts(),
      getWebsites(),
      getSounds(),
      getStyles(),
      getFonts(),
      getBlueprints(),
    ]);

    const projectName = (url.searchParams.get('name') ?? '').trim();
    const targetPlatform = (url.searchParams.get('platform') ?? '').trim();
    const colorMode = (url.searchParams.get('mode') ?? '').trim();
    const accentOverride = (url.searchParams.get('accent') ?? '').trim();
    const exportMode = (url.searchParams.get('export') ?? 'design').trim().toLowerCase();

    const idSet = new Set(ids);
    const matchedFoundations = foundations.filter((f) => idSet.has(f.id));
    const matchedPatterns = catalog.filter((p) => idSet.has(p.id));
    const matchedPrompts = prompts.filter((pr) => idSet.has(pr.id));
    const matchedWebsites = websites.filter((w) => idSet.has(w.id));
    const matchedSounds = sounds.filter((s) => idSet.has(s.id));
    const matchedStyles = styles.filter((st) => idSet.has(st.id));
    const matchedFonts = fonts.filter((fn) => idSet.has(fn.id));
    const matchedBlueprints = blueprints.filter((bp) => idSet.has(bp.id));

    const foundSet = new Set([
      ...matchedFoundations.map((f) => f.id),
      ...matchedPatterns.map((p) => p.id),
      ...matchedPrompts.map((p) => p.id),
      ...matchedWebsites.map((w) => w.id),
      ...matchedSounds.map((s) => s.id),
      ...matchedStyles.map((st) => st.id),
      ...matchedFonts.map((fn) => fn.id),
      ...matchedBlueprints.map((bp) => bp.id),
    ]);
    const missingIds = ids.filter((id) => !foundSet.has(id));

    if (asJson) {
      return new Response(
        JSON.stringify(
          {
            requestedCount: ids.length,
            matchedCount: foundSet.size,
            missingIds,
            projectName: projectName || null,
            targetPlatform: targetPlatform || null,
            colorMode: colorMode || null,
            accentOverride: accentOverride || null,
            exportMode,
            foundations: matchedFoundations,
            patterns: matchedPatterns,
            sounds: matchedSounds,
            styles: matchedStyles,
            fonts: matchedFonts,
            blueprints: matchedBlueprints,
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

    const heading =
      exportMode === 'claude'
        ? `# CLAUDE.md${projectName ? ` — ${projectName}` : ''}`
        : exportMode === 'agents'
        ? `# AGENTS.md${projectName ? ` — ${projectName}` : ''}`
        : exportMode === 'cursorrules'
        ? `# .cursorrules${projectName ? ` — ${projectName}` : ''}`
        : `# ${projectName ? `${projectName} — ` : ''}Frontend Build Spec (Agent UI Library)`;

    const lines: string[] = [heading, ''];
    if (targetPlatform || colorMode || accentOverride) {
      const meta = [
        targetPlatform ? `Platform: \`${targetPlatform}\`` : null,
        colorMode ? `Mode: \`${colorMode}\`` : null,
        accentOverride ? `Accent override: \`${accentOverride}\`` : null,
      ].filter(Boolean);
      lines.push(meta.join(' · '), '');
    }
    lines.push(
      'Apply these selected visual, typography, layout, HIG, pattern, sound, and workflow rules directly. Every instruction below is self-contained.',
      '',
    );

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

    if (matchedFonts.length > 0) {
      lines.push(`## Font Pairings (${matchedFonts.length})`, '');
      for (const fn of matchedFonts) {
        lines.push(`### ${fn.name} (\`${fn.id}\`)`, '', fn.prompt, '');
        if (fn.swiftUiSnippet) {
          lines.push('```swift', fn.swiftUiSnippet, '```', '');
        }
      }
    }

    if (matchedBlueprints.length > 0) {
      lines.push(`## Layout Blueprints (${matchedBlueprints.length})`, '');
      for (const bp of matchedBlueprints) {
        lines.push(`### ${bp.name} (\`${bp.id}\`)`, '', bp.prompt, '');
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
