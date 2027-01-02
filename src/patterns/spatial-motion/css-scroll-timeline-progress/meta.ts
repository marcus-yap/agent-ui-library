import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'css-scroll-timeline-progress',
  title: 'Pure CSS scroll-driven progress (scroll())',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Drives a bidirectional horizontal or vertical progress bar directly on the compositor using animation-timeline: scroll(x) with zero JS listeners.',
  whenToUse: 'Horizontal card rails, reading progress bars, carousels, and galleries.',
  prompt: 'Replace JS scrollLeft/scrollTop progress listeners with CSS animation-timeline: scroll(x) (or scroll(root)) scaling a progress bar via transform: scaleX(). Keep reduced-motion safe.',
  timingSpec: 'Compositor scroll-linked · 0ms JS overhead',
  interactionHint: 'Scroll cards horizontally',
  touchHint: 'Swipe the cards',
  dos: [
    'Attach animation-timeline to the actual scrollable container axis.',
    'Use transform: scaleX() with transform-origin: left for GPU execution.',
  ],
  donts: [
    'Do not run React setState inside raw scroll events for simple visual bars.',
    'Do not drive pagination logic purely from CSS scroll progress.',
  ],
  codeSnippet: `.progress-bar {
  transform-origin: left;
  animation: grow linear both;
  animation-timeline: scroll(x);
}
@keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }`,
  tags: ['scroll', 'css', 'progress', 'baseline', 'performance'],
  platforms: ['web', 'desktop'],
  whyItWorks:
    'Driving progress bars via CSS animation-timeline: scroll() executes on the compositor thread with zero JS scroll handlers or main-thread jank.',
  realWorldExamples: ['Modern editorial reading bars', 'Chrome Dev blog', 'MDN'],
};
