import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'origin-aware-popover',
  title: 'Origin-aware popover scaling',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Menus scale out from their exact trigger button instead of popping awkwardly from the center.',
  whenToUse: 'Dropdowns, context menus, profile menus, and floating tooltips.',
  prompt: 'Set transform-origin on this popover to match its anchor corner (e.g., top right for a top-right trigger) so scale(0.92 -> 1) emerges directly from the button.',
  timingSpec: '180ms · cubic-bezier(0.16, 1, 0.3, 1)',
  interactionHint: 'Compare origin and click trigger',
  dos: [
    'Match transform-origin dynamically if the menu flips near viewport edges.',
    'Start scale near 0.92-0.95 rather than 0.',
  ],
  donts: [
    'Do not scale dropdowns from center when anchored to a button edge.',
    'Do not scale from 0; it feels jerky and slow.',
  ],
  codeSnippet: `.menu {
  transform-origin: top right;
  transition: opacity 160ms ease, transform 180ms cubic-bezier(0.16, 1, 0.3, 1);
}
@media (prefers-reduced-motion: reduce) {
  .menu { transform: none; transition: opacity 120ms ease; }
}`,
  tags: ['popover', 'origin', 'dropdown', 'scale'],
};
