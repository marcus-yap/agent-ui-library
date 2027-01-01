import { CHARLES_UNEMPLOYED_10_HIGH_CRAFT_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'icon-swap',
  title: 'Icon swap',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Stacked icons crossfade with scale/rotation or optional 4px blur so swaps melt cleanly instead of snapping.',
  whenToUse: 'Play/pause controls, bookmark toggles, theme switchers, and copy buttons.',
  prompt: 'Use an icon-swap transition between stacked icons in the same grid cell: crossfade opacity, scale(0.7 -> 1), and rotate(-20deg -> 0deg) over 180ms ease-out. Optionally add filter: blur(4px) on the exiting icon (disabled under prefers-reduced-motion) to prevent brief double-exposure.',
  timingSpec: '180ms · cubic-bezier(0.2, 0, 0, 1) (+ optional blur 4px)',
  interactionHint: 'Click icon or toggle Blur',
  dos: [
    'Position both icons in the same grid cell so layout never shifts.',
    'Keep optional blur subtle (2-4px) and under 200ms.',
  ],
  donts: [
    'Do not swap icons with a slow 500ms spin.',
    'Do not blur large cards or long body copy during route switches.',
  ],
  codeSnippet: `.icon-layer {
  transition: opacity 180ms ease-out, transform 180ms ease-out, filter 180ms ease-out;
}
.icon-hidden { opacity: 0; transform: scale(0.72) rotate(-20deg); filter: blur(4px); }
.icon-active { opacity: 1; transform: scale(1) rotate(0deg); filter: blur(0); }
@media (prefers-reduced-motion: reduce) {
  .icon-hidden { filter: none; transform: none; }
}`,
  tags: ['icon', 'crossfade', 'blur', 'button', 'state'],
  source: CHARLES_UNEMPLOYED_10_HIGH_CRAFT_TRANSITIONS,
};
