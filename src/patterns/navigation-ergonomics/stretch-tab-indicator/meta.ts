import { CHARLES_UNEMPLOYED_10_SATISFYING_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'stretch-tab-indicator',
  title: 'Stretching tab indicator',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'The highlight stretches over the old and new tab, then shrinks to fit the new one.',
  whenToUse: 'Tabs and filters with labels of different widths, where a sliding pill must also change size.',
  prompt: 'Build tabs with a pill highlight that stretches. When the person picks a tab, the highlight first grows to cover both the old and the new tab, then its back edge catches up until it fits the new one. Total 380ms, with the full stretch at 42%. Draw it with clip-path and not with width or left: put a second copy of the tab row, in the selected colors, on top of the first, and clip it to the highlight with inset(top right bottom left round 999px). The label colors then change exactly at the edge of the pill. Hide the copy from screen readers and from the pointer. Measure each tab with offsetLeft and offsetWidth, and measure again when the row resizes. If the person picks another tab during the move, start from the current clip-path. Use role="tablist", role="tab", and aria-selected. Arrow keys move between tabs, Home and End go to the first and last, and only the selected tab is in the tab order. With reduced motion, move the highlight at once.',
  timingSpec: '380ms · full stretch at 42%',
  interactionHint: 'Jump from the first tab to the last',
  dos: [
    'Start each move from where the highlight is now, so fast taps stay smooth.',
    'Measure the tabs again after a resize or a font load.',
    'Keep the label weight the same in both states, so the widths match.',
  ],
  donts: [
    'Do not animate left and width. They cause layout work on each frame.',
    'Do not stretch for longer than 400ms. Tabs are used often.',
    'Do not fade label colors separately. They go out of step with the pill.',
  ],
  codeSnippet: `/** \`layer\` is a copy of the tab row in the selected colors, aria-hidden, on top of the real row. */
export function moveHighlight(layer: HTMLElement, from: HTMLElement | null, to: HTMLElement) {
  const around = (a: HTMLElement, b: HTMLElement) => {
    // Both rows need the same offsetParent. Subtracting layer.offsetLeft removes its padding.
    const left = Math.min(a.offsetLeft, b.offsetLeft) - layer.offsetLeft;
    const right = Math.max(a.offsetLeft + a.offsetWidth, b.offsetLeft + b.offsetWidth) - layer.offsetLeft;
    return \`inset(0px \${layer.offsetWidth - right}px 0px \${left}px round 999px)\`;
  };
  const now = getComputedStyle(layer).clipPath; // correct even in the middle of a move
  const end = around(to, to);
  layer.style.clipPath = end;
  if (!from || from === to || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  layer.getAnimations().forEach((a) => a.cancel());
  layer.animate(
    [
      { clipPath: now, easing: 'cubic-bezier(0.3, 0, 0.3, 1)' },
      { clipPath: around(from, to), offset: 0.42, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      { clipPath: end },
    ],
    { duration: 380 },
  );
}`,
  tags: ['tabs', 'indicator', 'clip-path', 'stretch', 'navigation'],
  source: CHARLES_UNEMPLOYED_10_SATISFYING_TRANSITIONS,
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['saas-dashboard', 'mobile-app', 'desktop-tool'],
  whyItWorks:
    'For a moment the highlight touches both tabs, so the eye sees one object that moved and not two that blinked. The stretch also hides the change in width between a short label and a long one.',
  implementationGuide:
    'Web: the Web Animations API can animate clip-path: inset() between three keyframes. iOS: matchedGeometryEffect with two springs, a fast one for the front edge and a slow one for the back edge. Android: animate the two edges of a custom TabRow indicator with different springs.',
  accessibilityNotes:
    'The copy of the labels needs aria-hidden. Follow the tabs pattern: arrow keys, one tab stop, aria-selected, and a labelled tabpanel. The selected label needs 4.5:1 contrast on the pill. Reduced motion removes the stretch.',
  realWorldExamples: [],
};
