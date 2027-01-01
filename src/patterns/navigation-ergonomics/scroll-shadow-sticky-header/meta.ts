import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'scroll-shadow-sticky-header',
  title: 'Scroll-shadow sticky header',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Sticky table headers stay seamless at rest and fade in a subtle bottom line once rows scroll beneath.',
  whenToUse: 'Scrollable tables, sidebars, drawers, and modal bodies.',
  prompt: 'Show a subtle bottom divider/shadow on sticky headers only when scrollTop > 0 so resting panels stay clean without extra borders.',
  timingSpec: '160ms opacity transition',
  interactionHint: 'Scroll rows below',
  dos: [
    'Start with zero border at scrollTop === 0.',
    'Keep shadow very light so it implies depth without visual weight.',
  ],
  donts: [
    'Do not stack heavy 2px black dividers above scrollable lists.',
    'Do not forget an opaque background on sticky headers.',
  ],
  codeSnippet: `.sticky-head {
  position: sticky; top: 0; background: var(--surface);
  transition: box-shadow 160ms ease;
}
.sticky-head[data-stuck="true"] {
  box-shadow: 0 1px 0 var(--ring), 0 6px 12px -6px rgba(0,0,0,0.08);
}`,
  tags: ['scroll', 'sticky', 'header', 'depth'],
};
