import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'zero-shift-bold-tabs',
  title: 'Zero-shift bold tabs (inline-grid)',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Reserves bold text width using a hidden inline-grid ::after copy so active tab weight changes cause 0px layout shift.',
  whenToUse: 'Horizontal navigation bars, filter tabs, and segmented buttons that bold the active label.',
  prompt: 'Prevent bold active tabs from shifting neighbors: use display: inline-grid on each tab and render an invisible bold ::after pseudo-element using content: attr(data-text) in grid-area: 1 / 1.',
  timingSpec: '0px horizontal jitter',
  interactionHint: 'Click tabs & toggle fix',
  dos: [
    'Keep data-text synchronized with the visible button label.',
    'Use aria-hidden semantics implicitly (pseudo-elements are hidden from most readers, verify voiceover if duplicated).',
  ],
  donts: [
    'Do not leave neighboring buttons jumping sideways by 2-4px every tab switch.',
    'Do not hardcode brittle fixed pixel widths when text length varies.',
  ],
  codeSnippet: `.tab { display: inline-grid; }
.tab::after {
  content: attr(data-text);
  font-weight: 700; height: 0; overflow: hidden; visibility: hidden;
  grid-area: 1 / 1;
}`,
  tags: ['tabs', 'typography', 'cls', 'css', 'navigation'],
  platforms: ['web', 'desktop'],
  whyItWorks:
    'Reserving the bold advance width inside the same inline-grid cell eliminates horizontal tab jumps when active labels gain weight.',
  realWorldExamples: ['Stripe Docs', 'Linear nav bars', 'GitHub tabs'],
};
