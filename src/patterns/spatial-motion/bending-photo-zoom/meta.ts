import { CHARLES_UNEMPLOYED_10_PREMIUM_UI_ANIMATIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'bending-photo-zoom',
  title: 'Bending photo zoom',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'A photo card subtly curves in 3D perspective as it scales up on click or tap.',
  whenToUse: 'Media galleries, album covers, and editorial hero thumbnails.',
  prompt: 'Add a subtle bending zoom on click/tap: animate perspective(800px) rotateX(6deg) -> rotateX(0deg) while scaling from 1 to 1.22 with ease-out.',
  timingSpec: '360ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Click photo card',
  dos: [
    'Keep perspective tilt subtle (4-8deg) so images stay crisp.',
    'Pair with crisp shadow depth growth while zoomed.',
  ],
  donts: [
    'Do not distort text-heavy screenshots with strong 3D skew.',
    'Do not clip the zoomed edge harshly without enough stage margin.',
  ],
  codeSnippet: `.photo-card {
  transition: transform 360ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 360ms ease;
}
.photo-card[data-zoomed="true"] {
  transform: perspective(700px) rotateX(0deg) scale(1.22);
}
@media (prefers-reduced-motion: reduce) {
  .photo-card { transition: opacity 160ms ease; }
  .photo-card[data-zoomed="true"] { transform: scale(1.06); }
}`,
  tags: ['photo', 'zoom', 'perspective', '3d'],
  source: CHARLES_UNEMPLOYED_10_PREMIUM_UI_ANIMATIONS,
};
