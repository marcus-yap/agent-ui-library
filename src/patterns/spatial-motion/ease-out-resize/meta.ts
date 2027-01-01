import { CHARLES_UNEMPLOYED_10_INSANE_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'ease-out-resize',
  title: 'Ease-out resize',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'A container resizes rapidly at first and decelerates smoothly before coming to rest.',
  whenToUse: 'Expanding cards, inline editors, and dynamic alert panels.',
  prompt: 'Animate container resizing with a strong ease-out curve cubic-bezier(0.16, 1, 0.3, 1) over 360ms so it starts fast and glides to a stop.',
  timingSpec: '360ms · cubic-bezier(0.16, 1, 0.3, 1)',
  interactionHint: 'Click Animate',
  dos: [
    'Start fast so the interface feels instantly responsive.',
    'Prevent inner text reflow flicker during width transitions.',
  ],
  donts: [
    'Do not use linear easing on container size changes.',
    'Do not wait 700ms+ for a simple panel toggle.',
  ],
  codeSnippet: `.card-resize {
  transition: width 360ms cubic-bezier(0.16, 1, 0.3, 1), height 360ms cubic-bezier(0.16, 1, 0.3, 1);
}
@media (prefers-reduced-motion: reduce) {
  .card-resize { transition-duration: 0.01ms; }
}`,
  tags: ['resize', 'ease-out', 'layout', 'card'],
  source: CHARLES_UNEMPLOYED_10_INSANE_TRANSITIONS,
};
