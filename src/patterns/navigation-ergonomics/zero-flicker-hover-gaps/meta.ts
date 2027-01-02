import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'zero-flicker-hover-gaps',
  title: 'Zero-flicker sidebar hover gaps',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Eliminates hover blink-off dead zones between stacked rows or tabs by merging gap hit area directly onto adjacent items.',
  whenToUse: 'Sidebars, horizontal tab strips, vertical nav lists, and command menus.',
  prompt: 'Remove margin/gap dead zones between adjacent hoverable nav items: apply spacing as inner padding inside each button (or extend hit pseudo-elements) so hovering across rows never blinks off.',
  timingSpec: '0px hover dead zone',
  interactionHint: 'Sweep pointer vertically',
  touchHint: 'Slide your finger down the rows',
  dos: [
    'Use padding inside each item or negative margin compensation to keep visual rhythm.',
    'Animate hover highlights cleanly with crisp color shifts.',
  ],
  donts: [
    'Do not put 8px unhovered flex gaps between rows when using shared hover indicators.',
    'Do not force slow hover transitions to disguise flickering dead space.',
  ],
  codeSnippet: `/* Visual gap via inner padding or ::after hitbox bridging the spacing */
.nav-item { position: relative; }
.nav-item::after { content: ''; position: absolute; inset: -3px 0; }`,
  tags: ['sidebar', 'hover', 'ergonomics', 'navigation', 'tabs'],
  platforms: ['web', 'desktop'],
  whyItWorks:
    'Bridging the dead space between stacked sidebar rows keeps hover feedback solid as users sweep vertically through menus.',
  realWorldExamples: ['Linear sidebar', 'Arc browser tabs', 'Raycast menus'],
};
