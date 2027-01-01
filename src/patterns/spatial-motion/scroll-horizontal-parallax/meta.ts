import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'scroll-horizontal-parallax',
  title: 'Scroll-driven opposing parallax strip',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Translates two horizontal bands in opposite directions tied smoothly to vertical scroll progress at differential speeds.',
  whenToUse: 'Logo strips, photography filmstrips, UI galleries, and design showcase interstitials.',
  prompt: 'Implement opposing scroll-driven parallax strips: wrap two horizontal tracks in overflow-hidden and translate row 1 by -progress * 42% and row 2 by -(1 - progress) * 42% strictly on GPU transform inside a vertical scroll track.',
  timingSpec: 'Scroll-linked · opposing translateX',
  interactionHint: 'Scroll inside preview frame',
  dos: [
    'Clip the outer wrapper with overflow-hidden so horizontal motion never creates page scrollbars.',
    'Keep travel distance calm (15–35% viewport width) so items remain legible.',
  ],
  donts: [
    'Do not run high-velocity parallax on text blocks users need to read.',
    'Do not animate layout properties like margin-left.',
  ],
  codeSnippet: `const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
rowA.style.transform = reduce ? 'none' : \`translate3d(\${-p * 42}%, 0, 0)\`;
rowB.style.transform = reduce ? 'none' : \`translate3d(\${(p - 1) * 42}%, 0, 0)\`;`,
  tags: ['apple', 'scroll', 'scrub', 'parallax', 'horizontal', 'gallery', 'showcase'],
};
