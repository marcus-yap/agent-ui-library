import { CHARLES_UNEMPLOYED_10_INSANE_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'diagonal-badge-pop',
  title: 'Diagonal badge pop',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'A notification badge slides diagonally outward from the icon center and pops into place.',
  whenToUse: 'Unread notification counters, cart item additions, and inbox updates.',
  prompt: 'Animate this notification badge with a diagonal badge pop: start at translate(-10px, 10px) scale(0.35) opacity(0), overshoot to scale(1.18), and settle at (0,0) scale(1).',
  timingSpec: '340ms · cubic-bezier(0.34, 1.56, 0.64, 1)',
  interactionHint: 'Click bell icon',
  dos: [
    'Add a 2px ring matching the surrounding surface so the badge cuts cleanly.',
    'Re-trigger the subtle pop when the count increments.',
  ],
  donts: [
    'Do not pulse the badge forever after the user sees it.',
    'Do not display raw counts above 99 without truncating to 99+.',
  ],
  codeSnippet: `@keyframes badge-pop {
  0%   { opacity: 0; transform: translate(-10px, 10px) scale(0.35); }
  65%  { opacity: 1; transform: translate(1px, -1px) scale(1.18); }
  100% { opacity: 1; transform: translate(0, 0) scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .badge-pop { animation: none; opacity: 1; transform: none; }
}`,
  tags: ['badge', 'notification', 'pop', 'icon'],
  source: CHARLES_UNEMPLOYED_10_INSANE_TRANSITIONS,
};
