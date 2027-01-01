import { CHARLES_UNEMPLOYED_10_HIGH_CRAFT_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'icon-to-search-bar',
  title: 'Icon to search bar',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'A compact icon button expands smoothly into an active search input with a clear button.',
  whenToUse: 'Toolbars and compact headers that need search without permanent horizontal clutter.',
  prompt: 'Morph this search icon button into an expandable search input on click, auto-focus the field, and collapse it cleanly on blur if empty or Escape.',
  timingSpec: '260ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Click search icon',
  dos: [
    'Focus the input immediately when expanded.',
    'Keep the icon pinned to the left edge during expansion.',
  ],
  donts: [
    'Do not collapse the bar while the user still has query text inside.',
    'Do not hide the primary search action on dedicated search pages.',
  ],
  codeSnippet: `.search-shell {
  width: 38px;
  transition: width 260ms cubic-bezier(0.22, 1, 0.36, 1), background-color 180ms ease;
}
.search-shell[data-open="true"] { width: 220px; }
@media (prefers-reduced-motion: reduce) {
  .search-shell { transition-duration: 0.01ms; }
}`,
  tags: ['search', 'morph', 'toolbar', 'input'],
  source: CHARLES_UNEMPLOYED_10_HIGH_CRAFT_TRANSITIONS,
};
