import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'progressive-blur-header',
  title: 'Progressive multi-layer blur',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Stacks masked backdrop-filter layers so scrolled content fades smoothly into blur without a sharp header seam.',
  whenToUse: 'Hero overlays, photo cards, mobile top bars, and editorial sticky headers.',
  prompt: 'Replace a hard-edged sticky blur box with a progressive blur header using layered backdrop-filter masks (linear-gradient transparent -> black) fading softly into content.',
  timingSpec: 'Static compositor blur mask',
  interactionHint: 'Scroll cards underneath',
  dos: [
    'Layer 2–3 subtle blur steps (2px, 6px, 12px) with overlapping vertical masks.',
    'Keep header text crisp above the masked blur layers.',
  ],
  donts: [
    'Do not span massive heavy blur stacks over entire 4K dashboards.',
    'Do not use progressive blur on low-power pages where solid bg is clearer.',
  ],
  codeSnippet: `.prog-blur {
  backdrop-filter: blur(12px);
  -webkit-mask-image: linear-gradient(to bottom, black 35%, transparent 100%);
  mask-image: linear-gradient(to bottom, black 35%, transparent 100%);
}
@media (prefers-reduced-transparency: reduce) {
  .prog-blur { backdrop-filter: none; background: var(--surface); }
}`,
  tags: ['blur', 'scroll', 'header', 'apple', 'rauno'],
};
