/**
 * The starter token presets. The Colors tab copies them, and api/tokens.ts serves them,
 * so relative imports here need a .js extension.
 */
import type { QUERY } from '../../api/_contract.js';

export type TokenPresetId = (typeof QUERY.tokens.preset.schema.enum)[number];

export const APPLE_HIG_TOKENS = {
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

export const DARK_LADDER_TOKENS = {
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

export const MOTION_TOKENS = {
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

export function buildCss(preset: TokenPresetId): string {
  const header = `/* ui.md — ${preset} tokens (MIT) */`;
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

export function buildTailwind(preset: TokenPresetId): string {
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
  return [`/* Tailwind v4 @theme — ui.md (${preset}) */`, block('@theme', themeVars), ''].join('\n\n');
}
