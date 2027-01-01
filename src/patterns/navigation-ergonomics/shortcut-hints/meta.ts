import { MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'shortcut-hints',
  title: 'Shortcut hints',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Context menus display subtle right-aligned keycaps (⌘C, ⌘V, ⌘D, ⌫) so power users learn shortcuts naturally.',
  whenToUse: 'Context menus, toolbars, modal headers, and command rows.',
  prompt: 'Render crisp right-aligned keyboard shortcut hints using <kbd> elements in muted monospace, highlighting subtly when the action fires.',
  timingSpec: '120ms press flash',
  interactionHint: 'Click rows to trigger',
  dos: [
    'Detect Mac (⌘) vs Windows/Linux (Ctrl) labels cleanly.',
    'Align keycaps flush right in a consistent column.',
  ],
  donts: [
    'Do not print raw text like "[CTRL+SHIFT+P]" inline inside labels.',
    'Do not display fake shortcut badges that are not wired up.',
  ],
  codeSnippet: `<kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">⌘C</kbd>`,
  tags: ['shortcuts', 'menu', 'kbd', 'ergonomics'],
  source: MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE,
};
