import { CHARLES_UNEMPLOYED_10_HIGH_CRAFT_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'ring-to-checkbox',
  title: 'Ring to checkbox',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'An empty ring fills with solid color while an SVG checkmark draws across in one sequence.',
  whenToUse: 'Task completion lists, onboarding steps, and confirmation states.',
  prompt: 'Animate this checkbox as a ring-to-checkbox transition: fill the ring smoothly and draw the checkmark SVG path with stroke-dashoffset.',
  timingSpec: '220ms fill + 260ms stroke draw (100ms delay)',
  interactionHint: 'Click circle',
  dos: [
    'Start the checkmark stroke slightly after the ring fill starts.',
    'Keep the SVG stroke-linecap and stroke-linejoin rounded.',
  ],
  donts: [
    'Do not delay the checked aria state while the animation plays.',
    'Do not scale the icon container above 1.15x.',
  ],
  codeSnippet: `.check-path {
  stroke-dasharray: 24;
  stroke-dashoffset: 24;
  animation: draw 260ms ease-out 100ms forwards;
}
@keyframes draw { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) {
  .check-path { animation: none; stroke-dashoffset: 0; }
}`,
  tags: ['checkbox', 'svg', 'stroke', 'completion'],
  source: CHARLES_UNEMPLOYED_10_HIGH_CRAFT_TRANSITIONS,
};
