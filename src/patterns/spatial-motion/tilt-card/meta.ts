import { SARAEVUPLOADS_10_WEB_ANIMATIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'tilt-card',
  title: 'Tilt card',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Pointer position rotates the card in 3D space with a subtle specular light reflection.',
  whenToUse: 'Featured showcase cards, membership passes, and product previews.',
  prompt: 'Add a 3D tilt card effect: map pointer position inside the card to rotateX/rotateY (±10deg) with perspective(700px) and a subtle radial sheen.',
  timingSpec: 'Move: 90ms · Reset: 360ms ease-out',
  interactionHint: 'Move pointer across card',
  touchHint: 'Drag across the card',
  dos: [
    'Keep maximum tilt under 12 degrees for calm realism.',
    'Reset cleanly to 0deg on pointerleave.',
  ],
  donts: [
    'Do not tilt data-heavy interactive forms or spreadsheets.',
    'Do not apply harsh white glare that ruins text contrast.',
  ],
  codeSnippet: `const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const rx = reduce ? 0 : (0.5 - py) * 18;
const ry = reduce ? 0 : (px - 0.5) * 18;
card.style.transform = \`perspective(700px) rotateX(\${rx}deg) rotateY(\${ry}deg)\`;`,
  tags: ['3d', 'tilt', 'perspective', 'card'],
  source: SARAEVUPLOADS_10_WEB_ANIMATIONS,
};
