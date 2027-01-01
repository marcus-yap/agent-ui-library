import { MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'continuous-corners',
  title: 'Continuous corners',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Smooth superellipse corners transition gradually from straight edges to curves without a sharp tangent snap.',
  whenToUse: 'App icons, hero product frames, and refined large cards.',
  prompt: 'Use smooth continuous squircle curvature (SVG clip/path or corner-shape: squircle where supported) selectively for featured icons and large frames.',
  timingSpec: 'Geometry comparison (zoomed 4×)',
  interactionHint: 'Toggle Standard vs Continuous',
  dos: [
    'Use continuous corners sparingly on hero icons and focal cards.',
    'Always keep crisp CSS border-radius as fallback.',
  ],
  donts: [
    'Do not wrap tiny 14px chips in custom SVG clip paths.',
    'Do not overuse chunky squircles on every inner nested element.',
  ],
  codeSnippet: `.icon-frame {
  border-radius: 26%;
  overflow: hidden;
}
/* Progressive enhancement for superellipse continuous corners */
@supports (corner-shape: squircle) {
  .icon-frame { corner-shape: squircle; border-radius: 36%; }
}`,
  tags: ['corners', 'squircle', 'geometry', 'polish'],
  source: MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE,
};
