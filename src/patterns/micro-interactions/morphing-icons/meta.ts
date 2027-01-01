import { CHARLES_UNEMPLOYED_10_INSANE_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'morphing-icons',
  title: 'Morphing icons',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'One SVG geometry animates its bars directly into a close X mark with no opacity swap.',
  whenToUse: 'Mobile menu triggers, drawer toggles, and media controls where continuity matters.',
  prompt: 'Build a morphing SVG icon that rotates and translates the top and bottom hamburger bars into an X while collapsing the middle bar.',
  timingSpec: '240ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Click icon',
  dos: [
    'Share the same stroke width and rounded caps across states.',
    'Use transform-origin: center on every SVG line.',
  ],
  donts: [
    'Do not mix mismatched icon weights when morphing.',
    'Do not animate top/left SVG attributes; use CSS transform.',
  ],
  codeSnippet: `.bar { transform-origin: center; transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease; }
.open .bar-top { transform: translateY(6px) rotate(45deg); }
.open .bar-mid { opacity: 0; transform: scaleX(0); }
.open .bar-bot { transform: translateY(-6px) rotate(-45deg); }
@media (prefers-reduced-motion: reduce) {
  .bar { transition-duration: 0.01ms; }
}`,
  tags: ['icon', 'morph', 'svg', 'menu'],
  source: CHARLES_UNEMPLOYED_10_INSANE_TRANSITIONS,
};
