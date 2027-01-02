import { CHARLES_UNEMPLOYED_10_PREMIUM_UI_ANIMATIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'gap-opening-reorder',
  title: 'Gap-opening reorder',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Dragging a list row causes neighboring rows to slide smoothly apart and open a clear drop slot.',
  whenToUse: 'Sortable task lists, playlist editors, and priority queues.',
  prompt: 'Build a gap-opening reorderable list: elevate the dragged row, track its target index, and translate sibling rows smoothly by ±rowHeight to open the drop gap.',
  timingSpec: '200ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Drag row · compare Instant',
  touchHint: 'Drag a row, or tap its arrow',
  dos: [
    'Animate sibling displacement with transform only (zero reflow).',
    'Elevate the active row slightly with shadow and scale(1.02).',
  ],
  donts: [
    'Do not snap neighboring items instantaneously without motion.',
    'Do not forget touch-action: none on the drag handle.',
  ],
  codeSnippet: `// Each non-dragged row computes its visual slot shift
const shiftY = getVisualShift(index, fromIdx, overIdx) * ROW_HEIGHT;
row.style.transform = \`translateY(\${shiftY}px)\`;
/* @media (prefers-reduced-motion: reduce) { .reorder-row { transition-duration: 0.01ms; } } */`,
  tags: ['reorder', 'sortable', 'drag', 'list'],
  source: CHARLES_UNEMPLOYED_10_PREMIUM_UI_ANIMATIONS,
};
