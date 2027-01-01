import { CHARLES_UNEMPLOYED_10_HIGH_CRAFT_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'arc-paths',
  title: 'Arc paths',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Elements fly along a curved arc by giving X and Y different easing curves.',
  whenToUse: 'Add-to-cart thumbnails, bookmark pins, and saving items into a dock icon.',
  prompt: 'Animate this item along a curved arc path into the target cart badge by applying linear timing to translateX and cubic-bezier(0.2, 0.9, 0.4, 1.3) or quadratic Bezier motion to translateY.',
  timingSpec: '520ms · X: ease-in-out · Y: arc lift curve',
  interactionHint: 'Toggle Arc / Straight & add',
  dos: [
    'Split horizontal and vertical transforms on nested wrappers for pure CSS arcs.',
    'Pop the destination badge briefly on arrival.',
  ],
  donts: [
    'Do not fly objects slower than 650ms or the action feels sluggish.',
    'Do not block clicking Add again while the previous item flies.',
  ],
  codeSnippet: `.fly-x { transition: transform 520ms cubic-bezier(0.25, 0.46, 0.45, 0.94); }
.fly-y { transition: transform 520ms cubic-bezier(0.18, -0.45, 0.4, 1.0); }
@media (prefers-reduced-motion: reduce) {
  .fly-x, .fly-y { transition-duration: 0.01ms; }
}`,
  tags: ['arc', 'bezier', 'cart', 'spatial'],
  source: CHARLES_UNEMPLOYED_10_HIGH_CRAFT_TRANSITIONS,
};
