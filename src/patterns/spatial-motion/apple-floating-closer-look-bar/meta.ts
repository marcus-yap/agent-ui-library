import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'apple-floating-closer-look-bar',
  title: 'Apple floating "Closer look" pill',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Glides a section-scoped frosted action pill into view while the reader is inside a chapter and tucks it away cleanly past the boundary.',
  whenToUse: 'Long product pages, editorial case studies, and deep-dive technical chapters offering optional inspection.',
  prompt: 'Create a section-scoped floating frosted action pill ("+ Take a closer look") anchored to the bottom center of a chapter wrapper: reveal it (translateY 0, opacity 1) strictly while the chapter intersects the viewport, open a compact inline spec sheet on click, and tuck it away once scrolled outside.',
  timingSpec: '240ms cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Scroll chapter & click pill',
  dos: [
    'Scope visibility strictly to its relevant chapter instead of sticking globally forever.',
    'Pair the pill with an explicit Close button inside the expanded sheet.',
  ],
  donts: [
    'Do not stack multiple floating promotional pills over the same bottom area.',
    'Do not leave the pill covering footer links.',
  ],
  codeSnippet: `const visible = scrollTop > 24 && scrollTop < maxScroll - 24;
pill.style.transform = visible ? 'translateY(0)' : 'translateY(140%)';`,
  tags: ['apple', 'pill', 'floating', 'glass', 'chapter', 'scroll', 'landing'],
};
