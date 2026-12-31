import { CORS_HEADERS } from './_data.js';
import { jsonProblemError } from './_errors.js';

type PresetId = 'apple-hig' | 'dark-ladder' | 'motion' | 'all';

const VALID_PRESETS = new Set<string>(['apple-hig', 'dark-ladder', 'motion', 'all']);
const VALID_FORMATS = new Set<string>(['css', 'tailwind', 'json']);
const VALID_DOWNLOADS = new Set<string>(['0', '1', 'true', 'false']);

const APPLE_HIG_TOKENS = {
  light: {
    '--bg': '#ffffff',
    '--surface': '#ffffff',
    '--surface-subtle': '#f5f5f7',
    '--surface-hover': '#e8e8ed',
    '--ink': '#1d1d1f',
    '--ink-muted': '#515154',
    '--ink-subtle': '#6e6e73',
    '--accent': '#0071e3',
    '--accent-hover': '#0062c4',
    '--accent-text': '#0066cc',
    '--accent-soft': 'rgba(0, 113, 227, 0.1)',
    '--ring': 'rgba(0, 0, 0, 0.08)',
    '--ring-strong': 'rgba(0, 0, 0, 0.14)',
  },
  dark: {
    '--bg': '#161617',
    '--surface': '#1d1d1f',
    '--surface-subtle': '#242426',
    '--surface-hover': '#2c2c2e',
    '--ink': '#f5f5f7',
    '--ink-muted': '#c7c7cc',
    '--ink-subtle': '#98989d',
    '--accent': '#2997ff',
    '--accent-hover': '#47a6ff',
    '--accent-text': '#64b5ff',
    '--accent-soft': 'rgba(41, 151, 255, 0.16)',
    '--ring': 'rgba(255, 255, 255, 0.1)',
    '--ring-strong': 'rgba(255, 255, 255, 0.18)',
  },
  fonts: {
    '--font-display': '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", system-ui, sans-serif',
    '--font-body': '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", system-ui, sans-serif',
    '--font-mono': '"SF Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  },
};

const DARK_LADDER_TOKENS = {
  dark: {
    '--elev-0': '#121212',
    '--elev-1': '#1e1e1e',
    '--elev-2': '#2d2d2d',
    '--elev-3': '#383838',
    '--hairline': 'rgba(255, 255, 255, 0.09)',
    '--hairline-strong': 'rgba(255, 255, 255, 0.16)',
    '--text-primary': '#e4e4e7',
    '--text-secondary': '#a1a1aa',
    '--hover-tint': 'rgba(255, 255, 255, 0.06)',
  },
};

const MOTION_TOKENS = {
  durations: {
    '--dur-press': '100ms',
    '--dur-micro': '180ms',
    '--dur-transition': '240ms',
    '--dur-spatial': '340ms',
    '--dur-hero': '520ms',
  },
  curves: {
    '--ease-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
    '--ease-in': 'cubic-bezier(0.7, 0, 0.84, 0)',
    '--ease-overshoot': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
};

function block(selector: string, vars: Record<string, string>): string {
  const lines = Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`);
  return `${selector} {\n${lines.join('\n')}\n}`;
}

function buildCss(preset: PresetId): string {
  const header = `/* Agent UI Library — ${preset} tokens (MIT) */`;
  if (preset === 'apple-hig') {
    return [
      header,
      block(':root', { ...APPLE_HIG_TOKENS.fonts, ...APPLE_HIG_TOKENS.light }),
      block('.dark', APPLE_HIG_TOKENS.dark),
      '',
    ].join('\n\n');
  }
  if (preset === 'dark-ladder') {
    return [header, block(':root.dark', DARK_LADDER_TOKENS.dark), ''].join('\n\n');
  }
  if (preset === 'motion') {
    return [
      header,
      block(':root', { ...MOTION_TOKENS.durations, ...MOTION_TOKENS.curves }),
      `@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}`,
      '',
    ].join('\n\n');
  }
  return [
    header,
    block(':root', {
      ...APPLE_HIG_TOKENS.fonts,
      ...APPLE_HIG_TOKENS.light,
      '--radius-sm': '8px',
      '--radius-md': '12px',
      '--radius-lg': '16px',
      '--radius-pill': '9999px',
      ...MOTION_TOKENS.durations,
      ...MOTION_TOKENS.curves,
    }),
    block('.dark', {
      ...APPLE_HIG_TOKENS.dark,
      ...DARK_LADDER_TOKENS.dark,
    }),
    `@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}`,
    '',
  ].join('\n\n');
}

function buildTailwind(preset: PresetId): string {
  const themeVars: Record<string, string> = {};
  if (preset === 'apple-hig' || preset === 'all') {
    themeVars['--font-display'] = APPLE_HIG_TOKENS.fonts['--font-display'];
    themeVars['--font-sans'] = APPLE_HIG_TOKENS.fonts['--font-body'];
    themeVars['--font-mono'] = APPLE_HIG_TOKENS.fonts['--font-mono'];
    themeVars['--color-canvas'] = '#ffffff';
    themeVars['--color-surface-subtle'] = '#f5f5f7';
    themeVars['--color-ink'] = '#1d1d1f';
    themeVars['--color-accent'] = '#0071e3';
  }
  if (preset === 'dark-ladder' || preset === 'all') {
    themeVars['--color-elev-0'] = '#121212';
    themeVars['--color-elev-1'] = '#1e1e1e';
    themeVars['--color-elev-2'] = '#2d2d2d';
    themeVars['--color-elev-3'] = '#383838';
  }
  if (preset === 'motion' || preset === 'all') {
    themeVars['--ease-out-craft'] = MOTION_TOKENS.curves['--ease-out'];
    themeVars['--ease-in-craft'] = MOTION_TOKENS.curves['--ease-in'];
    themeVars['--ease-overshoot'] = MOTION_TOKENS.curves['--ease-overshoot'];
  }
  return [`/* Tailwind v4 @theme — Agent UI Library (${preset}) */`, block('@theme', themeVars), ''].join('\n\n');
}

export function GET(request: Request): Response {
  try {
    const url = new URL(request.url);
    const rawPreset = (url.searchParams.get('preset') ?? '').trim().toLowerCase();
    const rawFormat = (url.searchParams.get('format') ?? '').trim().toLowerCase();
    const rawDownload = (url.searchParams.get('download') ?? '').trim().toLowerCase();

    if (rawPreset && !VALID_PRESETS.has(rawPreset)) {
      const allowed = Array.from(VALID_PRESETS);
      return jsonProblemError({
        status: 400,
        code: 'invalid_parameter',
        title: 'Invalid Query Parameter',
        detail: `Parameter "preset" value "${rawPreset}" is not supported.`,
        resolution: `Pass one of: ${allowed.join(', ')}.`,
        extraFields: { parameter: 'preset', received: rawPreset, allowed },
      });
    }
    if (rawFormat && !VALID_FORMATS.has(rawFormat)) {
      const allowed = Array.from(VALID_FORMATS);
      return jsonProblemError({
        status: 400,
        code: 'invalid_parameter',
        title: 'Invalid Query Parameter',
        detail: `Parameter "format" value "${rawFormat}" is not supported.`,
        resolution: `Pass one of: ${allowed.join(', ')}.`,
        extraFields: { parameter: 'format', received: rawFormat, allowed },
      });
    }
    if (rawDownload && !VALID_DOWNLOADS.has(rawDownload)) {
      const allowed = Array.from(VALID_DOWNLOADS);
      return jsonProblemError({
        status: 400,
        code: 'invalid_parameter',
        title: 'Invalid Query Parameter',
        detail: `Parameter "download" value "${rawDownload}" is not supported.`,
        resolution: `Pass one of: ${allowed.join(', ')}.`,
        extraFields: { parameter: 'download', received: rawDownload, allowed },
      });
    }

    const preset = (rawPreset || 'apple-hig') as PresetId;
    const format = rawFormat || 'css';
    const download = rawDownload === '1' || rawDownload === 'true';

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
