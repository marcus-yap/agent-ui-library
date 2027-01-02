import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'border-tracking-grid',
  title: 'Shared border-tracking bento grid',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Uses one shared pointer coordinate on the parent grid so moving the cursor illuminates the 1px borders of adjacent cards simultaneously.',
  whenToUse: 'Developer-tool bento grids, feature matrices, and Linear/Vercel-style dark sections.',
  prompt: 'Build a shared border-tracking grid: attach one onPointerMove handler to the parent container passing --mx/--my CSS vars into each card wrapper (or relative card offsets); render a 1px radial-gradient ring behind each card fill so one virtual light smoothly bridges adjacent borders.',
  timingSpec: '60fps pointer radial mask · 1px border light',
  interactionHint: 'Move cursor across cards',
  touchHint: 'Slide your finger across the cards',
  dos: [
    'Keep the radial illumination tight and understated (18–26% alpha).',
    'Compute coordinates once on the grid wrapper rather than attaching N listeners.',
  ],
  donts: [
    'Do not flood the entire card background with bright neon purple gradients.',
    'Do not rely on border hover glow to convey clickable meaning on touchscreens.',
  ],
  codeSnippet: `.card-border {
  padding: 1px;
  background: radial-gradient(220px circle at var(--x) var(--y), rgba(99,102,241,0.55), transparent 65%);
}`,
  tags: ['vercel', 'linear', 'grid', 'bento', 'border', 'hover', 'cursor', 'spotlight'],
};
