import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'thumb-zone-ergonomics',
  title: 'Thumb-zone ergonomics',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Places primary actions inside the natural bottom thumb arc instead of hard-to-reach top corners.',
  whenToUse: 'One-handed mobile apps, checkout bars, and quick-capture tools.',
  prompt: 'Design primary mobile actions inside the natural lower thumb zone (bottom 40% of screen), leaving destructive or rare actions higher up.',
  timingSpec: 'Ergonomic reachability layout',
  interactionHint: 'Toggle Good vs Poor zone',
  dos: [
    'Check one-handed reach on 6.1"–6.9" screens during mobile QA.',
    'Leave at least 16px breathing room from screen edges.',
  ],
  donts: [
    'Do not put the primary Save/Next button in the top-left corner on mobile.',
    'Do not crowd destructive Delete right beside the primary CTA.',
  ],
  codeSnippet: `/* Keep primary action pinned in bottom safe zone on mobile */
.mobile-cta { position: fixed; bottom: max(16px, env(safe-area-inset-bottom)); inset-x: 16px; }`,
  tags: ['mobile', 'ergonomics', 'thumb', 'layout'],
};
