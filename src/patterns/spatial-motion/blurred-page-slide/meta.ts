import { CHARLES_UNEMPLOYED_10_PREMIUM_UI_ANIMATIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'blurred-page-slide',
  title: 'Blurred page slide',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Sub-views glide horizontally with brief directional motion blur during mid-flight travel.',
  whenToUse: 'Step wizards, nested settings navigation, and tabbed card carousels.',
  prompt: 'Animate view transitions with a blurred slide: cross-translate outgoing and incoming panels while applying filter: blur(4px) briefly mid-transition.',
  timingSpec: '280ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Click Next / Back',
  dos: [
    'Keep blur subtle (3-6px) and return to blur(0px) sharply at rest.',
    'Respect forward vs. backward slide direction.',
  ],
  donts: [
    'Do not keep blur active on resting text.',
    'Do not animate large full-4K canvases with heavy CSS blur filters.',
  ],
  codeSnippet: `.view-enter { opacity: 0; transform: translateX(28px); filter: blur(4px); }
.view-active { opacity: 1; transform: translateX(0); filter: blur(0); }
@media (prefers-reduced-motion: reduce) {
  .view-enter { transform: none; filter: none; }
}`,
  tags: ['slide', 'blur', 'navigation', 'wizard'],
  source: CHARLES_UNEMPLOYED_10_PREMIUM_UI_ANIMATIONS,
};
