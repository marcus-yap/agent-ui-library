import { SARAEVUPLOADS_10_WEB_ANIMATIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'back-to-top-button',
  title: 'Back to top button',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'A compact return button fades in only after the user scrolls past a sensible depth.',
  whenToUse: 'Long articles, catalog galleries, and infinite feeds.',
  prompt: 'Show a floating back-to-top button once scrollTop exceeds threshold (e.g., 160px in contained view, 600px on full page); hide when near top and scroll smoothly on click.',
  timingSpec: '200ms · ease-out fade + translateY',
  interactionHint: 'Scroll down, click ↑',
  dos: [
    'Use pointer-events: none when hidden so invisible buttons never capture clicks.',
    'Place it consistently away from mobile bottom nav bars.',
  ],
  donts: [
    'Do not show the button when already at the top of the page.',
    'Do not bounce the arrow endlessly.',
  ],
  codeSnippet: `.to-top {
  opacity: 0; transform: translateY(8px); pointer-events: none;
  transition: opacity 200ms ease, transform 200ms ease;
}
.to-top[data-visible="true"] { opacity: 1; transform: translateY(0); pointer-events: auto; }`,
  tags: ['scroll', 'navigation', 'button', 'utility'],
  source: SARAEVUPLOADS_10_WEB_ANIMATIONS,
};
