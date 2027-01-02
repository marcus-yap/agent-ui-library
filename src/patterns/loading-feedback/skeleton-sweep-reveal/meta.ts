import { CHARLES_UNEMPLOYED_10_SATISFYING_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'skeleton-sweep-reveal',
  title: 'Skeleton sweep reveal',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'When the content arrives, a band of light crosses the skeleton and leaves the real content behind it.',
  whenToUse: 'Cards, profiles, and results where the skeleton has the same layout as the content.',
  prompt: 'Reveal loaded content by wiping the skeleton away. Put the skeleton and the content in the same box with the same layout. When the data arrives, move one edge from left to right over 800ms with cubic-bezier(0.45, 0, 0.25, 1): clip the skeleton away on the left of the edge with clip-path and uncover the content behind it. Put a soft 64px band of light on the edge. All three use the same distance, duration, and curve, so they stay together. Do not animate width or left. Run the sweep once, only when content arrives. When loading starts again, show the skeleton at once, with no reverse sweep. In a list, sweep the whole list as one surface, or start each card at most 60ms after the last. If the data arrives in less than 200ms, skip the skeleton and the sweep. Set aria-busy on the box while it loads, hide the skeleton from screen readers, and announce the result once in a role="status" element. With reduced motion, swap with no movement.',
  timingSpec: '800ms cubic-bezier(0.45, 0, 0.25, 1) · once per load',
  interactionHint: 'Load again',
  dos: [
    'Give the skeleton the exact layout of the content, so nothing shifts.',
    'Use one duration and curve for the skeleton, the content, and the light.',
    'Let people use the content as soon as it is there. The sweep must not block clicks.',
  ],
  donts: [
    'Do not hold back content to show the animation.',
    'Do not loop the sweep. A repeating shine means "still loading".',
    'Do not sweep each row of a long list separately.',
  ],
  codeSnippet: `/* <div class="card" data-state="loading | ready">
     <div class="skeleton" aria-hidden="true">…</div>
     <div class="content">…</div>
     <span class="light" aria-hidden="true"></span>
   </div> */
.card { position: relative; overflow: hidden; --band: 64px; }
.skeleton, .content, .light { position: absolute; inset: 0; }

.card[data-state='loading'] {
  .skeleton { clip-path: inset(0); }
  .content  { clip-path: inset(0 100% 0 0); visibility: hidden; }
  .light    { transform: translateX(-100%); opacity: 0; }
}
/* All three edges travel the same distance: the card plus the band. */
.card[data-state='ready'] {
  .skeleton { clip-path: inset(0 0 0 calc(100% + var(--band))); }
  .content  { clip-path: inset(0 calc(-1 * var(--band)) 0 0); }
  .light    { transform: translateX(var(--band)); }
  .skeleton, .content { transition: clip-path 800ms cubic-bezier(0.45, 0, 0.25, 1); }
  .light { transition: transform 800ms cubic-bezier(0.45, 0, 0.25, 1); }
}
.light { pointer-events: none; }
.light::after {
  content: ''; position: absolute; inset: 0 0 0 auto; width: var(--band);
  background: linear-gradient(to right, transparent, rgb(255 255 255 / 0.8));
}
@media (prefers-reduced-motion: reduce) {
  .card .skeleton, .card .content { transition: none; }
  .light { display: none; }
}`,
  tags: ['skeleton', 'loading', 'reveal', 'clip-path', 'shimmer'],
  source: CHARLES_UNEMPLOYED_10_SATISFYING_TRANSITIONS,
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['saas-dashboard', 'ai-app', 'mobile-app'],
  whyItWorks:
    'A skeleton that disappears in one frame makes people look twice to find what changed. A moving edge leads the eye across the card in reading order and shows that the new content took the place of the gray shapes.',
  implementationGuide:
    'Web: animate clip-path: inset() on both layers and transform on the light. All of them run without layout work. iOS: use a mask with a moving LinearGradient. Android: drawWithContent with clipRect in Compose.',
  accessibilityNotes:
    'Set aria-busy on the container and aria-hidden on the skeleton. Keep unloaded content out of the tab order with visibility: hidden. Announce once when it finishes. Reduced motion removes the sweep.',
  realWorldExamples: [],
};
