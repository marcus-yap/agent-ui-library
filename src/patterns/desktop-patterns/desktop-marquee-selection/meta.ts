import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'desktop-marquee-selection',
  title: 'Marquee lasso multi-select',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Dragging across empty canvas draws a translucent rectangle that live-selects every intersecting item.',
  whenToUse: 'File managers, photo grids, node canvases, and whiteboard tools.',
  prompt: 'Implement marquee lasso selection: record drag origin on empty canvas pointerdown, compute normalized bounding rect, test AABB intersection against item refs, and highlight matched items live.',
  timingSpec: '0ms frame-synced rectangle',
  interactionHint: 'Drag across tiles',
  dos: [
    'Render a crisp translucent fill (8–12% accent) with a 1px solid border.',
    'Support Shift-drag or click to add/remove individual selections.',
  ],
  donts: [
    'Do not accidentally trigger browser text highlighting while dragging (use select-none).',
    'Do not leave stale selection rects stuck if pointer releases outside the window.',
  ],
  codeSnippet: `type Rect = { left: number; top: number; right: number; bottom: number };
function rectFromDrag(x0: number, y0: number, x1: number, y1: number): Rect {
  return { left: Math.min(x0, x1), top: Math.min(y0, y1), right: Math.max(x0, x1), bottom: Math.max(y0, y1) };
}
function intersects(a: Rect, b: DOMRect): boolean {
  return !(b.right < a.left || b.left > a.right || b.bottom < a.top || b.top > a.bottom);
}
const nextSelected = itemRefs.flatMap((el, i) => (el && intersects(dragRect, el.getBoundingClientRect()) ? [i] : []));`,
  tags: ['desktop', 'finder', 'figma', 'canvas', 'select'],
};
