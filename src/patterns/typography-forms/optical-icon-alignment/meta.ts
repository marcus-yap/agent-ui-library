import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'optical-icon-alignment',
  title: 'Optical icon alignment',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Nudges asymmetrical shapes like Play triangles slightly right so they look truly centered to the eye.',
  whenToUse: 'Play buttons, directional arrows inside circles, and chevron badges.',
  prompt: 'Optically align asymmetrical icons inside circular buttons (for example, shift a Play triangle ~2px right from its bounding box center).',
  timingSpec: 'Visual centroid vs box center',
  interactionHint: 'Toggle Optical vs Geometric',
  dos: [
    'Trust the visual center of mass over raw bounding box math.',
    'Verify alignment against a temporary crosshair grid.',
  ],
  donts: [
    'Do not blindly leave solid triangles mathematically centered; they always lean left.',
    'Do not apply random offsets to symmetrical icons like + or ×.',
  ],
  codeSnippet: `.btn-play {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 9999px;
}
.play-icon { transform: translateX(0.1em); }
[dir="rtl"] .play-icon { transform: translateX(-0.1em); scale: -1 1; }`,
  tags: ['icons', 'alignment', 'optical', 'polish'],
};
