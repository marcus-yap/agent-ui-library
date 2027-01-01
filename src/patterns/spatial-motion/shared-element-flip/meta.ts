import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'shared-element-flip',
  title: 'Shared-element FLIP morph',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Measures First and Last bounding rects, Inverts with transform, and Plays smoothly to rest at 60fps.',
  whenToUse: 'Expanding list cards into details or moving selected items between containers.',
  prompt: 'Animate this card transition using the FLIP technique: capture getBoundingClientRect() before and after layout change, apply inverse translate/scale at 0ms, then transition to identity on the next frame.',
  timingSpec: '300ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Click any tile',
  dos: [
    'Apply transform-origin: top left so rect deltas calculate cleanly.',
    'Fall back cleanly if rect widths are zero.',
  ],
  donts: [
    'Do not animate width/height/top/left directly during card morphs.',
    'Do not skip requestAnimationFrame between invert and play.',
  ],
  codeSnippet: `const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) {
  const dx = first.left - last.left, dy = first.top - last.top;
  el.style.transform = \`translate(\${dx}px, \${dy}px) scale(\${first.width / last.width})\`;
  requestAnimationFrame(() => { el.style.transition = 'transform 300ms ease-out'; el.style.transform = 'none'; });
}`,
  tags: ['flip', 'shared-element', 'morph', 'layout'],
};
