import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'inactive-window-dimming',
  title: 'Inactive window dimming',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Unfocused windows subtly mute their titlebar controls and soften elevation so the active window reads first.',
  whenToUse: 'Multi-window desktop apps, Electron/Tauri workspaces, and floating tool panels.',
  prompt: 'Apply calm inactive window styling when the window blurs: desaturate window chrome lights, lower titlebar text ink slightly, and drop shadow depth compared to the focused window.',
  timingSpec: '160ms ease transition',
  interactionHint: 'Toggle Active / Inactive',
  dos: [
    'Keep content readable inside inactive reference windows while dimming chrome.',
    'Pair window focus state cleanly with keyboard shortcut routing.',
  ],
  donts: [
    'Do not blur the entire content of inactive side-by-side windows.',
    'Do not flash harsh bright rings every time focus switches.',
  ],
  codeSnippet: `.win[data-active="false"] .traffic-dot { background: #a1a1aa; }
.win[data-active="false"] { opacity: 0.9; box-shadow: 0 0 0 1px var(--ring); }`,
  tags: ['desktop', 'macos', 'windows', 'focus', 'chrome'],
};
