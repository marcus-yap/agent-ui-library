import { SARAEVUPLOADS_10_WEB_ANIMATIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'sticky-frosted-nav',
  title: 'Sticky frosted-glass nav',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'The top bar shrinks slightly and adds a translucent backdrop blur once content scrolls underneath.',
  whenToUse: 'App headers, documentation navs, and sticky toolbars.',
  prompt: 'Create a sticky header that transitions height (56px -> 44px), semi-transparent surface, backdrop-filter: blur(12px), and a bottom hairline ring once scrollTop > 16.',
  timingSpec: '200ms · ease-out',
  interactionHint: 'Scroll · compare Static',
  dos: [
    'Use opaque-enough background alpha (0.78-0.88) so scrolled text never hurts nav legibility.',
    'Keep scrollTop listener passive or lightweight.',
  ],
  donts: [
    'Do not shrink header height with huge layout shifts underneath.',
    'Do not apply heavy blur to dozens of overlapping layers.',
  ],
  codeSnippet: `.nav[data-scrolled="true"] {
  height: 44px;
  backdrop-filter: blur(12px);
  background: color-mix(in srgb, var(--surface) 82%, transparent);
  box-shadow: 0 1px 0 var(--ring);
}
@media (prefers-reduced-motion: reduce) { .nav { transition-duration: 0.01ms; } }`,
  tags: ['nav', 'sticky', 'blur', 'scroll'],
  source: SARAEVUPLOADS_10_WEB_ANIMATIONS,
};
