import { CHARLES_UNEMPLOYED_10_SATISFYING_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'momentum-dial',
  title: 'Momentum dial',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Flick the dial and it keeps spinning, slows down, and stops on a whole number. The needle leans with its speed.',
  whenToUse: 'Timers, ages, weights, and other numbers that people set by feel, mostly on touch screens.',
  prompt: 'Build a horizontal number dial: a ruler of tick marks that moves under a fixed needle, with the value above it in tabular figures. Dragging moves the ruler 1:1 with the finger. Keep a smoothed speed while dragging. On release, continue from that speed and slow down exponentially (time constant 300ms). Choose the end value first: round(position + speed * 300), limited to the range. Then ease to it, so the dial always stops on a mark and never jumps at the end. If the finger was still for more than 60ms before release, do not spin. A press catches a spinning dial. Lean the needle up to 28 degrees in proportion to the current speed, turning around its foot, and bring it back to vertical as the dial slows. Make it a role="slider" with a label, aria-valuenow, and a text value ("30 minutes"). Arrow keys move by 1, Page Up and Page Down by 10, Home and End go to the limits. Set touch-action: pan-y so the page still scrolls. With reduced motion, go to the end value at once and keep the needle still. For exact entry, offer a number field too.',
  timingSpec: '300ms exponential slowdown · needle leans up to 28°',
  interactionHint: 'Flick the ruler, or use arrow keys',
  touchHint: 'Flick the ruler',
  dos: [
    'Work out where the dial will stop before it starts to slow down.',
    'Let a press catch the dial while it spins.',
    'Draw only the marks that are on screen.',
  ],
  donts: [
    'Do not snap to a mark after the dial has stopped. It looks like a mistake.',
    'Do not make the dial the only way to enter an exact number.',
    'Do not spin after a slow drag. Only a flick has momentum.',
  ],
  codeSnippet: `const SLOWDOWN = 300; // ms; higher spins for longer

/** Call on release. \`speed\` is in units per millisecond, smoothed during the drag. */
export function glide(
  from: number, speed: number, min: number, max: number,
  show: (value: number, speed: number) => void,
) {
  // Choose the stop first, so the dial lands on a mark and never corrects itself.
  const end = Math.min(max, Math.max(min, Math.round(from + speed * SLOWDOWN)));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { show(end, 0); return () => {}; }
  const distance = end - from;
  const began = performance.now();
  let frame = requestAnimationFrame(function step(now) {
    const left = distance * Math.exp(-Math.max(0, now - began) / SLOWDOWN);
    if (Math.abs(left) < 0.02) return show(end, 0);
    show(end - left, left / SLOWDOWN);
    frame = requestAnimationFrame(step);
  });
  return () => cancelAnimationFrame(frame); // call on pointerdown to catch the dial
}

// Needle: lean with speed, around its foot.
// transform-origin: bottom; transform: rotate(-clamp(speed * 900, -28, 28)deg)`,
  tags: ['dial', 'momentum', 'inertia', 'slider', 'gesture', 'number'],
  source: CHARLES_UNEMPLOYED_10_SATISFYING_TRANSITIONS,
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['mobile-app', 'forms-checkout'],
  whyItWorks:
    'A flick covers a long range in one move, and a slow drag gives fine control. The dial slows the way a real wheel does, so people can judge where it will stop, and the needle shows speed without extra text.',
  implementationGuide:
    'Web: use pointer events with setPointerCapture and requestAnimationFrame. iOS: UIScrollView with scrollViewWillEndDragging(targetContentOffset:) to choose the stop, and a selection haptic for each mark. Android: rememberSnapFlingBehavior in Compose.',
  accessibilityNotes:
    'Use role="slider" with arrow, Page, Home, and End keys. Give the value with its unit in aria-valuetext. Reduced motion removes the spin and the lean. Keep 44px of height for the touch area.',
  realWorldExamples: ['iOS Camera zoom dial'],
};
