import { CHARLES_UNEMPLOYED_10_SATISFYING_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slot-light-pulse',
  title: 'Light pulse on insert',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'When a card drops into a slot, one ring of light leaves the slot and runs up the edges of the screen.',
  whenToUse: 'A rare success that matters: a pass added, a payment accepted, a device paired, a ticket checked in.',
  prompt: 'Confirm an insert with one pulse of light. The card slides down behind a slot line in 420ms with cubic-bezier(0.5, 0, 0.2, 1), clipped by the slot so it seems to go inside. At the moment it arrives, and not before, a thin ring grows from the slot and fades in 620ms. At the same time, a light on the inside edge of the frame starts at the slot, runs up both sides, and fades, 900ms in total. Make the edge light with an inset box-shadow on a layer, and uncover it with a growing clip-path: circle() centered on the slot. Animate only transform, opacity, and clip-path. Use one warm color. Play it once for each success, and never while waiting or after a failure. Taking the card out has no pulse. On phones, add one success haptic at the same moment. Say the result in text too ("Pass accepted"), in a role="status" element. With reduced motion, keep everything still and fade the edge light in and out once.',
  timingSpec: '420ms insert · 620ms ring · 900ms edge light',
  interactionHint: 'Insert the pass',
  dos: [
    'Start the light exactly when the card arrives.',
    'Use it once for each success, so it keeps its meaning.',
    'Show the result in words as well.',
  ],
  donts: [
    'Do not pulse for everyday actions such as Save.',
    'Do not use many colors or a loop. That looks like a decoration.',
    'Do not flash the whole screen.',
  ],
  codeSnippet: `/** Call when the card has arrived in the slot. Both layers are aria-hidden with pointer-events: none. */
export function pulse(ring: HTMLElement, edge: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    edge.animate([{ opacity: 0 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }], 700);
    return;
  }
  ring.animate(
    [{ transform: 'scale(0.15)', opacity: 0.9 }, { transform: 'scale(1)', opacity: 0 }],
    { duration: 620, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
  );
  // The circle grows from the slot, so the light runs up both sides together.
  edge.animate(
    [
      { clipPath: 'circle(12% at 50% 100%)', opacity: 1 },
      { clipPath: 'circle(125% at 50% 100%)', opacity: 1, offset: 0.55 },
      { clipPath: 'circle(125% at 50% 100%)', opacity: 0 },
    ],
    { duration: 900, easing: 'cubic-bezier(0.33, 1, 0.68, 1)' },
  );
}
/* .ring { border: 2px solid #ffd9a0; border-radius: 50%; opacity: 0; }  centered on the slot
   .edge { inset: 0; border-radius: inherit; opacity: 0;
           box-shadow: inset 0 0 0 2px #ffc980, inset 0 0 18px 2px rgb(255 178 84 / 0.55); } */`,
  tags: ['success', 'light', 'pulse', 'card', 'wallet', 'feedback'],
  source: CHARLES_UNEMPLOYED_10_SATISFYING_TRANSITIONS,
  platforms: ['web', 'mobile'],
  useCases: ['mobile-app', 'forms-checkout'],
  whyItWorks:
    'The light starts where the card went in, so cause and effect are in the same place. It reaches the edges of the screen, which people notice without having to read, and then it is gone.',
  implementationGuide:
    'Web: the Web Animations API on two layers that ignore the pointer. iOS: a success haptic (.sensoryFeedback(.success, trigger:)) with an overlay that uses an animated mask. Android: HapticFeedbackConstants.CONFIRM with a drawWithContent overlay.',
  accessibilityNotes:
    'Hide the light from screen readers and announce the result in text. One pulse is far below the limit of three flashes in one second. Reduced motion removes the slide, the ring, and the spread.',
  realWorldExamples: [],
};
