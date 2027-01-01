import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'scroll-card-depth-stack',
  title: 'Scroll-driven card depth stack',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Stacks sticky feature cards so each underlying card scales down and dims softly as the next card glides over it.',
  whenToUse: 'Case studies, step-by-step product tours, and visual chapters on mobile or desktop.',
  prompt: 'Build a scroll-driven card depth stack using position: sticky cards with incremental top offsets; compute each card burial factor (0..1) as the next card scrolls past and apply scale(1 - burial * 0.07) and subtle opacity/brightness drop so depth reads physically.',
  timingSpec: 'Scroll-linked · scale 1 → 0.93 · sticky stack',
  interactionHint: 'Scroll inside preview frame',
  dos: [
    'Give cards solid opaque surfaces so underlying copy never bleeds through.',
    'Keep vertical step padding comfortable on mobile screens.',
  ],
  donts: [
    'Do not stack more than 4–5 cards without an exit link.',
    'Do not use translucent glass on stacked content cards.',
  ],
  codeSnippet: `// Disable burial transform under prefers-reduced-motion: reduce
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
card.style.transform = reduce ? 'none' : \`scale(\${1 - depth * 0.07})\`;
card.style.opacity = String(reduce ? 1 : 1 - depth * 0.16);`,
  tags: ['apple', 'scroll', 'scrub', 'stack', 'cards', 'sticky', 'depth'],
};
