import { CHARLES_UNEMPLOYED_10_INSANE_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'hue-rotation',
  title: 'Hue rotation',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'CSS filter: hue-rotate cycles an accent gradient smoothly across the color wheel.',
  whenToUse: 'Playful status accents, live mode badges, or subtle Pro membership highlights.',
  prompt: 'Apply a slow CSS hue-rotate(0deg -> 360deg) animation to this gradient badge text over 3.4s linear infinite, respecting prefers-reduced-motion.',
  timingSpec: '3.4s linear infinite',
  interactionHint: 'Toggle cycling',
  dos: [
    'Apply hue-rotate to small accents or text gradients, not entire layouts.',
    'Disable animation automatically when prefers-reduced-motion is active.',
  ],
  donts: [
    'Do not rotate hues behind long-form body copy.',
    'Do not rely on shifting color alone to convey error or warning status.',
  ],
  codeSnippet: `@keyframes hue-cycle {
  to { filter: hue-rotate(360deg); }
}
.badge-accent {
  background: linear-gradient(90deg, #2563eb, #7c3aed);
  -webkit-background-clip: text;
  color: transparent;
  animation: hue-cycle 3.4s linear infinite;
}
@media (prefers-reduced-motion: reduce) {
  .badge-accent { animation: none; }
}`,
  tags: ['color', 'filter', 'badge', 'accent'],
  source: CHARLES_UNEMPLOYED_10_INSANE_TRANSITIONS,
};
