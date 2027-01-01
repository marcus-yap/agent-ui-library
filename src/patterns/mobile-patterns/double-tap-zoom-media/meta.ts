import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'double-tap-zoom-media',
  title: 'Double-tap coordinate zoom',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Double-tapping any spot on a photo zooms 2× anchored directly to those coordinates.',
  whenToUse: 'Image lightboxes, maps, product galleries, and document previews.',
  prompt: 'Implement double-tap zoom anchored at the tap point: set transform-origin to exact percentage (px%, py%) and toggle scale(1 -> 2) with 280ms cubic-bezier(0.22, 1, 0.36, 1).',
  timingSpec: '280ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Double-click photo',
  dos: [
    'Anchor zoom to the tapped coordinates so the subject stays under the user finger.',
    'Always allow double-tap or Escape to return to 1× fit.',
  ],
  donts: [
    'Do not always zoom into dead center when the user tapped a corner detail.',
    'Do not skip pinch-to-zoom compatibility on real mobile devices.',
  ],
  codeSnippet: `const ox = ((e.clientX - rect.left) / rect.width) * 100;
const oy = ((e.clientY - rect.top) / rect.height) * 100;
img.style.transformOrigin = \`\${ox}% \${oy}%\`;`,
  tags: ['mobile', 'media', 'zoom', 'gesture'],
};
