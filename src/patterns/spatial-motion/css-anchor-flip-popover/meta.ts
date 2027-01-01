import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'css-anchor-flip-popover',
  title: 'CSS anchor flip popover (flip-block)',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Automatically flips a menu above or below its trigger near viewport edges using CSS position-try: flip-block instead of manual getBoundingClientRect JS.',
  whenToUse: 'Dropdown menus, row overflow actions, tooltips, and date pickers near screen edges.',
  prompt: 'Use CSS Anchor Positioning (popovertarget + position-try: flip-block) so menus flip above or below their trigger automatically when hitting viewport bounds without clipping.',
  timingSpec: 'Native CSS edge-collision flip',
  interactionHint: 'Move trigger Top vs Bottom',
  dos: [
    'Check ancestor overflow: hidden does not clip non-popover absolute menus.',
    'Keep keyboard Escape dismissal and focus return intact.',
  ],
  donts: [
    'Do not ship downward-only menus that clip off the bottom of short laptops.',
    'Do not write fragile hardcoded pixel offsets for menu flip thresholds.',
  ],
  codeSnippet: `.menu-trigger { anchor-name: --menu-btn; }
.menu[popover] {
  position-anchor: --menu-btn;
  position-area: block-end span-inline-end;
  position-try-fallbacks: flip-block, flip-inline;
  margin-block: 6px;
}
@supports not (position-anchor: --a) {
  .menu[popover] { position: fixed; inset: auto 16px 16px auto; }
}`,
  tags: ['popover', 'css', 'anchor', 'menu', 'navigation'],
  platforms: ['web', 'desktop'],
  whyItWorks:
    'Declarative position-try: flip-block offloads viewport edge detection directly to the browser layout engine instead of brittle manual bounding-box math.',
  realWorldExamples: ['Native Popover API menus', 'Radix / Floating UI flip', 'Linear'],
};
