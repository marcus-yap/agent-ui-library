import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'double-tap-zoom-media',
  title: 'Double-tap coordinate zoom',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Double-tapping any spot on a photo zooms 2× anchored directly to those coordinates.',
  whenToUse: 'Image lightboxes, maps, product galleries, and document previews.',
  prompt: 'Implement double-tap zoom on a photo. Detect two taps within 320ms and 28px with pointer events, because dblclick is not reliable on touch. Zoom to 2.2× and keep the tapped point under the finger: with transform-origin 0 0, set x = tapX - tapX * scale and y = tapY - tapY * scale, limited so that no edge shows. Animate the transform for 300ms with cubic-bezier(0.22, 1, 0.36, 1). While zoomed, a drag pans the photo 1:1 and stops at the edges. A second double tap goes back to fit. Use touch-action: pan-y at fit size so the page scrolls, and touch-action: none while zoomed. Add a Zoom in button for people who cannot double-tap. In a full-screen viewer, support pinch too. With reduced motion, zoom at once.',
  timingSpec: '300ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Double-click photo',
  touchHint: 'Double-tap the photo, then drag it',
  dos: [
    'Anchor zoom to the tapped coordinates so the subject stays under the user finger.',
    'Let people drag the photo while it is zoomed.',
    'Always allow double-tap or Escape to return to 1× fit.',
  ],
  donts: [
    'Do not always zoom into dead center when the user tapped a corner detail.',
    'Do not skip pinch-to-zoom compatibility on real mobile devices.',
  ],
  codeSnippet: `const SCALE = 2.2;
const limit = (n: number, size: number) => Math.min(0, Math.max(size - size * SCALE, n));
let last = { time: 0, x: 0, y: 0 };

/** Call on pointerup when the finger did not move. Returns the new view, or null for a single tap. */
export function onTap(e: PointerEvent, zoomed: boolean) {
  const near = Math.hypot(e.clientX - last.x, e.clientY - last.y) < 28;
  if (e.timeStamp - last.time > 320 || !near) {
    last = { time: e.timeStamp, x: e.clientX, y: e.clientY };
    return null;
  }
  last = { time: 0, x: 0, y: 0 };
  if (zoomed) return { scale: 1, x: 0, y: 0 };
  const box = (e.currentTarget as HTMLElement).getBoundingClientRect();
  const x = e.clientX - box.left;
  const y = e.clientY - box.top;
  // transform-origin: 0 0; the tapped point stays under the finger.
  return { scale: SCALE, x: limit(x - x * SCALE, box.width), y: limit(y - y * SCALE, box.height) };
}`,
  tags: ['mobile', 'media', 'zoom', 'gesture'],
};
