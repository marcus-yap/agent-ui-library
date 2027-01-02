import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'bottom-sheet-detents',
  title: 'Multi-detent bottom sheet',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'A draggable mobile sheet snaps cleanly to Peek (25%), Half (55%), and Full (90%) height stops.',
  whenToUse: 'Maps, filters, music players, and secondary editors on mobile viewports.',
  prompt: 'Implement a bottom sheet with three stops at 26%, 56%, and 90% of the container height. The sheet follows the finger 1:1 with transform: translateY(). Past the top stop it follows at a quarter of the speed. On release, add the speed to the position (pixels per millisecond × 120) and go to the nearest stop, so a short flick is enough. If the finger was still for 80ms before release, ignore the speed. Settle in 340ms with cubic-bezier(0.22, 1, 0.36, 1). Set touch-action: none on the part people drag, and treat pointercancel like a release. Dragging needs an alternative: show one button for each stop, with aria-pressed. With reduced motion, go to the stop at once. Lists inside the sheet scroll only at the top stop.',
  timingSpec: '340ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Drag the sheet, or pick a stop',
  touchHint: 'Drag or flick the sheet',
  dos: [
    'Match native iOS presentationDetents behavior for familiar thumb navigation.',
    'Keep the top grabber bar clearly visible with generous touch padding.',
  ],
  donts: [
    'Do not nest scrollable lists awkwardly inside non-locked sheet heights.',
    'Do not trap focus outside the full detent sheet.',
  ],
  codeSnippet: `const STOPS = [0.26, 0.56, 0.9]; // share of the container height

/** Call on pointerup and pointercancel. \`speed\` is upward, in pixels per millisecond. */
export function nextStop(height: number, speed: number, msSinceLastMove: number, container: number) {
  const flick = msSinceLastMove > 80 ? 0 : speed * 120; // a short, fast swipe reaches the next stop
  const end = (height + flick) / container;
  return STOPS.reduce((best, stop) => (Math.abs(stop - end) < Math.abs(best - end) ? stop : best));
}

/** While dragging: past the top stop, follow at a quarter of the speed. */
export function dragHeight(wanted: number, container: number) {
  const top = STOPS[STOPS.length - 1] * container;
  return wanted > top ? top + (wanted - top) / 4 : wanted;
}
// .sheet { touch-action: none; transform: translateY(calc(-1 * var(--height))); }`,
  swiftUiSnippet: `.sheet(isPresented: $showFilters) {
  FilterSheetView()
    .presentationDetents([.fraction(0.26), .medium, .large])
    .presentationDragIndicator(.visible)
    .presentationCornerRadius(24)
}`,
  tags: ['ios', 'sheet', 'detents', 'vaul', 'mobile'],
};
