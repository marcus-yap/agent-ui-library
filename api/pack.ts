import { buildBrandFile, cleanLabel, nestMarkdown, type BrandExportFormat } from '../src/brand/spec.js';
import { industryFont, industryKit, industryPrompt } from '../src/brand/industry.js';
import { readLookId, withLook } from '../src/data/industryLooks.js';
import { normalizeHex } from '../src/brand/palette.js';
import { CORS_HEADERS, MAX_BRIEF_LENGTH, MAX_LABEL_LENGTH, MAX_PACK_IDS, QUERY, prefersMarkdown } from './_contract.js';
import { getBlueprints, getCatalog, getDictionary, getEcosystem, getFonts, getFoundations, getIndustries, getPrompts, getSounds, getStyles, getWebsites } from './_data.js';
import { jsonProblemError } from './_errors.js';
import { parseQuery } from './_query.js';

const ACCENT_HEX_RE = new RegExp(QUERY.pack.accent.schema.pattern);

export async function GET(request: Request): Promise<Response> {
  try {
    const { query, error } = parseQuery(QUERY.pack, request);
    if (error) return error;

    const formatParam = query.format;
    const asJson =
      formatParam === 'json' ||
      (formatParam !== 'md' &&
        formatParam !== 'markdown' &&
        !prefersMarkdown(request.headers.get('accept')) &&
        (request.headers.get('accept') ?? '').includes('application/json'));

    const uniqueIds = Array.from(
      new Set(
        query.ids
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      ),
    );
    if (uniqueIds.length > MAX_PACK_IDS) {
      return jsonProblemError({
        status: 400,
        code: 'too_many_ids',
        title: 'Too Many IDs Requested',
        detail: `Received ${uniqueIds.length} unique IDs; maximum is ${MAX_PACK_IDS}.`,
        resolution: `Pass ${MAX_PACK_IDS} or fewer comma-separated IDs per /api/pack request.`,
        extraFields: { received_count: uniqueIds.length, max_ids: MAX_PACK_IDS },
      });
    }
    const ids = uniqueIds;

    if (ids.length === 0) {
      const guide = [
        '# ui.md — Shareable Prompt Pack API',
        '',
        'Pass comma-separated IDs (up to 40) from any collection (patterns, foundations, prompts, industry templates, websites, ecosystem tools, and more):',
        '',
        '```text',
        '/api/v1/pack?ids=liquid-glass-control-layer,overshoot-toggle,asd-ste100-plain-technical-english',
        '/api/v1/pack?ids=restaurant-bistro&look=vintage&export=design',
        '```',
        '',
        'Optional query parameters: `export` (`design`, `claude`, `agents`, `cursorrules`, or `tokens`) builds a project file, `look` sets the look of an industry template, and `name`, `brief`, `platform`, `mode`, and `accent` describe the project. `format` is `md` (default) or `json`.',
        'Find IDs with `/api/v1/search?q=<topic>&format=md` or at https://uimd.dev/. All parameters: https://uimd.dev/developers#endpoints.',
        '',
      ].join('\n');

      if (asJson) {
        return new Response(
          JSON.stringify(
            {
              usage: '/api/v1/pack?ids=id1,id2&export=design|claude|agents|cursorrules|tokens&look=<look>&format=md|json',
              example: '/api/v1/pack?ids=liquid-glass-control-layer,overshoot-toggle',
              maxIds: MAX_PACK_IDS,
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

    const [catalog, dictionary, foundations, prompts, websites, sounds, styles, fonts, blueprints, ecosystem, industries] = await Promise.all([
      getCatalog(),
      getDictionary(),
      getFoundations(),
      getPrompts(),
      getWebsites(),
      getSounds(),
      getStyles(),
      getFonts(),
      getBlueprints(),
      getEcosystem(),
      getIndustries(),
    ]);

    const projectName = cleanLabel(query.name, MAX_LABEL_LENGTH);
    const targetPlatform = cleanLabel(query.platform, MAX_LABEL_LENGTH);
    const colorMode = cleanLabel(query.mode, MAX_LABEL_LENGTH);
    const rawAccent = cleanLabel(query.accent, MAX_LABEL_LENGTH);
    if (rawAccent && !ACCENT_HEX_RE.test(rawAccent)) {
      return jsonProblemError({
        status: 400,
        code: 'invalid_parameter',
        title: 'Invalid Query Parameter',
        detail: `Parameter "accent" value "${rawAccent}" is not a valid hex color.`,
        resolution: 'Pass a valid hex color such as #0071e3 or omit the parameter.',
        extraFields: { parameter: 'accent', received: rawAccent, allowed: '#RGB, #RGBA, #RRGGBB, or #RRGGBBAA' },
      });
    }
    const accentOverride = rawAccent;

    const idSet = new Set(ids);
    const matchedFoundations = foundations.filter((f) => idSet.has(f.id));
    const matchedPatterns = catalog.filter((p) => idSet.has(p.id));
    const matchedDictionary = dictionary.filter((d) => idSet.has(d.id));
    const matchedPrompts = prompts.filter((pr) => idSet.has(pr.id));
    const matchedWebsites = websites.filter((w) => idSet.has(w.id));
    const matchedSounds = sounds.filter((s) => idSet.has(s.id));
    const matchedStyles = styles.filter((st) => idSet.has(st.id));
    const matchedFonts = fonts.filter((fn) => idSet.has(fn.id));
    const matchedBlueprints = blueprints.filter((bp) => idSet.has(bp.id));
    const matchedEcosystem = ecosystem.filter((e) => idSet.has(e.id));

    const look = readLookId(query.look) ?? 'illustrated';
    const matchedIndustries = industries
      .filter((i) => idSet.has(i.id))
      .map((i) => withLook(i, look))
      .map((i) => ({ ...i, prompt: industryPrompt(i) }));
    const industry = matchedIndustries[0] ?? null;

    const foundSet = new Set([
      ...matchedIndustries.map((i) => i.id),
      ...matchedFoundations.map((f) => f.id),
      ...matchedPatterns.map((p) => p.id),
      ...matchedDictionary.map((d) => d.id),
      ...matchedPrompts.map((p) => p.id),
      ...matchedWebsites.map((w) => w.id),
      ...matchedSounds.map((s) => s.id),
      ...matchedStyles.map((st) => st.id),
      ...matchedFonts.map((fn) => fn.id),
      ...matchedBlueprints.map((bp) => bp.id),
      ...matchedEcosystem.map((e) => e.id),
    ]);
    const missingIds = ids.filter((id) => !foundSet.has(id));

    if (ids.length > 0 && foundSet.size === 0) {
      return jsonProblemError({
        status: 404,
        code: 'items_not_found',
        title: 'No Matching Library Items Found',
        detail: `None of the requested IDs matched any library item: ${missingIds.join(', ')}.`,
        resolution: 'Search valid IDs with GET /api/search?q=<topic> or inspect /catalog.json.',
        extraFields: { missing_ids: missingIds },
      });
    }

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
            exportMode: query.export || 'design',
            foundations: matchedFoundations,
            patterns: matchedPatterns,
            dictionary: matchedDictionary,
            sounds: matchedSounds,
            styles: matchedStyles,
            fonts: matchedFonts,
            blueprints: matchedBlueprints,
            prompts: matchedPrompts,
            websites: matchedWebsites,
            industries: matchedIndustries,
            ecosystem: matchedEcosystem,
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

    if (query.export) {
      const platforms = ['web', 'ios', 'desktop'] as const;
      const mode = colorMode.toLowerCase();
      // Some IDs are in two collections. Keep the one that the checkout can pick, so that both give the same file.
      const notIn = (...lists: { id: string }[][]) => {
        const taken = new Set(lists.flat().map((x) => x.id));
        return (x: { id: string }) => !taken.has(x.id);
      };
      const file = buildBrandFile(query.export as BrandExportFormat, {
        name: projectName,
        brief: cleanLabel(query.brief, MAX_BRIEF_LENGTH),
        platform: platforms.find((p) => p === targetPlatform.toLowerCase()) ?? 'cross-platform',
        mode: mode === 'light' || mode === 'dark' ? mode : 'both',
        accent: accentOverride ? normalizeHex(accentOverride) : null,
        kit: matchedStyles[0] ?? (industry ? industryKit(industry) : null),
        font: matchedFonts[0] ?? (industry ? industryFont(industry) : null),
        industry,
        blueprint: matchedBlueprints[0] ?? null,
        patterns: matchedPatterns,
        sounds: matchedSounds,
        foundations: matchedFoundations,
        websites: matchedWebsites,
        prompts: matchedPrompts,
        dictionary: matchedDictionary.filter(notIn(matchedPatterns, matchedFoundations)),
        ecosystem: matchedEcosystem.filter(notIn(matchedFoundations, matchedWebsites)),
      });
      return new Response(file.content, {
        status: 200,
        headers: {
          ...CORS_HEADERS,
          'Content-Type': `${file.mime}; charset=utf-8`,
          'Content-Disposition': `inline; filename="${file.filename}"`,
          'Vary': 'Accept',
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      });
    }

    const heading = `# ${projectName ? `${projectName} — ` : ''}Frontend Build Spec (ui.md)`;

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

    if (matchedIndustries.length > 0) {
      lines.push(`## Industry Templates (${matchedIndustries.length})`, '');
      for (const i of matchedIndustries) lines.push(`### ${i.name} (\`${i.id}\`)`, '', i.prompt, '');
    }

    if (matchedFoundations.length > 0) {
      lines.push(`## Foundations & HIG Rules (${matchedFoundations.length})`, '');
      for (const f of matchedFoundations) {
        lines.push(`### ${f.title} (\`${f.id}\`)`, '', nestMarkdown(f.agentRules, 4), '');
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

    if (matchedDictionary.length > 0) {
      lines.push(`## UI/UX Dictionary Terms (${matchedDictionary.length})`, '');
      for (const d of matchedDictionary) {
        lines.push(`### ${d.term} (\`${d.id}\`)`);
        lines.push(`- Instead of: "${d.vaguePrompt}"`);
        lines.push(`- Avoid: ${d.badLabel} · Use: ${d.goodLabel}`);
        lines.push('', d.prompt, '');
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

    if (matchedEcosystem.length > 0) {
      lines.push(`## Ecosystem Tools (${matchedEcosystem.length})`, '');
      for (const e of matchedEcosystem) {
        lines.push(`### ${e.name} (\`${e.id}\`)`);
        lines.push(`- Best for: ${e.bestFor}`);
        lines.push(`- Instruction: ${e.agentUsage}`);
        lines.push(`- Install or reference: ${e.installOrRef}`);
        lines.push(`- URL: ${e.url}`, '');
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
    return jsonProblemError({
      status: 500,
      code: 'internal_error',
      title: 'Prompt Pack Generation Failed',
      detail: 'Unable to assemble prompt pack from catalog datasets.',
      resolution: 'Retry shortly or inspect /api/health.',
    });
  }
}

export function OPTIONS(): Response {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

// Vercel answers 405 to any method without an export. It sends the headers only.
export { GET as HEAD };
