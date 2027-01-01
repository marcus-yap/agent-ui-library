import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'animated-beam-flow',
  title: 'Animated beam data flow',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'A quiet luminous dash travels along a clean 3-node SVG path to illustrate live pipeline flow.',
  whenToUse: 'Architecture diagrams, AI tool-call pipelines, and integration overviews.',
  prompt: 'Render a subtle 3-node SVG pipeline beam using stroke-dasharray: 12 52 and animated stroke-dashoffset over 1.4s linear infinite, respecting prefers-reduced-motion.',
  timingSpec: '1.4s linear infinite (paused on reduce)',
  interactionHint: 'Observe live flow',
  dos: [
    'Keep node count low (3–5 nodes max) with calm hairline connector tracks.',
    'Use a single restrained accent stroke on top of a muted base line.',
  ],
  donts: [
    'Do not build 15-node glowing spaghetti charts.',
    'Do not strobe beams faster than 1s.',
  ],
  codeSnippet: `.beam { stroke-dasharray: 12 52; animation: beam-flow 1.4s linear infinite; }
@keyframes beam-flow { from { stroke-dashoffset: 64; } to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) {
  .beam { animation: none; stroke-dashoffset: 24; }
}`,
  tags: ['svg', 'diagram', 'ai', 'pipeline', 'flow'],
};
