import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'marquee-edge-fade',
  title: 'Infinite ticker with edge fade',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Smooth horizontal loop with soft transparent edge masks that pauses cleanly on hover.',
  whenToUse: 'Partner logo strips, short testimonial quotes, or supported integration bars.',
  prompt: 'Build a seamless CSS marquee: duplicate the track items once, animate translateX(0 -> -50%) linearly, apply horizontal mask-image edge fades, and pause on hover and reduced-motion.',
  timingSpec: '12s linear infinite · pause on hover',
  interactionHint: 'Hover the strip, or press Pause',
  touchHint: 'Tap Pause',
  dos: [
    'Always pause on hover/focus and stop under prefers-reduced-motion.',
    'Fade both left and right edges with CSS mask-image.',
  ],
  donts: [
    'Do not put critical instructions or long sentences inside a moving ticker.',
    'Do not run high-speed marquees under 8s.',
  ],
  codeSnippet: `.marquee-wrap { mask-image: linear-gradient(to right, transparent, black 14%, black 86%, transparent); }
.marquee-wrap:hover .track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .marquee-wrap .track { animation: none; transform: none; }
}`,
  tags: ['marquee', 'ticker', 'mask', 'landing'],
};
