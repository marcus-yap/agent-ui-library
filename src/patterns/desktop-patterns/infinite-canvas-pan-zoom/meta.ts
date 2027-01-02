import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'infinite-canvas-pan-zoom',
  title: 'Cursor-anchored canvas pan & zoom',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Pans freely on pointer drag and zooms toward the exact cursor point instead of jumping to top-left, paired with a live % reset pill.',
  whenToUse: 'Design boards, node graphs, image lightboxes, map previews, and whiteboard tools.',
  prompt: 'Implement cursor-anchored pan & zoom: store {x, y, scale} and on zoom adjust offset using tx = mx - (mx - tx) * (nextScale / scale) so the point beneath the pointer stays locked. Clamp scale (0.5..3), support pointer drag pan, and show a 1-click percentage Reset button.',
  timingSpec: '60fps transform translate + scale',
  interactionHint: 'Drag to pan · wheel or +/− zoom',
  touchHint: 'Drag to pan, pinch to zoom',
  dos: [
    'Anchor zoom strictly to cursor coordinates (mx, my), never top-left origin.',
    'Provide accessible + / − / Reset buttons alongside wheel gestures.',
  ],
  donts: [
    'Do not zoom the whole browser document when scrolling over an embedded canvas.',
    'Do not allow users to pan objects permanently off-screen with no Reset button.',
  ],
  codeSnippet: `const ratio = nextScale / prevScale;
const nextX = mx - (mx - tx) * ratio;
const nextY = my - (my - ty) * ratio;`,
  tags: ['figma', 'canvas', 'zoom', 'pan', 'desktop', 'whiteboard', 'map'],
};
