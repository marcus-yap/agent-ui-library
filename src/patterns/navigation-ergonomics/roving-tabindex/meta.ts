import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'roving-tabindex',
  title: 'Roving tabindex',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Only the active toolbar button has tabIndex={0}; Left/Right arrows move focus cleanly inside the group.',
  whenToUse: 'Toolbars, segmented controls, tab lists, and radio groups.',
  prompt: 'Implement roving tabindex on this toolbar: assign tabIndex={0} only to the active item and -1 to siblings, moving focus on ArrowLeft/ArrowRight with wrap-around.',
  timingSpec: 'Keyboard 0ms · 1 Tab stop for entire group',
  interactionHint: 'Focus button & press ← / →',
  touchHint: 'Tap a filter (arrow keys need a keyboard)',
  dos: [
    'Allow users to Tab past an entire toolbar in a single keypress.',
    'Wrap cleanly from last button back to first.',
  ],
  donts: [
    'Do not force keyboard users to press Tab 12 times inside one toolbar.',
    'Do not trap focus inside non-modal toolbars.',
  ],
  codeSnippet: `tabIndex={i === activeIndex ? 0 : -1}
onKeyDown={(e) => {
  if (e.key === 'ArrowRight') focus((i + 1) % items.length);
  if (e.key === 'ArrowLeft') focus((i - 1 + items.length) % items.length);
}}`,
  tags: ['keyboard', 'a11y', 'toolbar', 'tabindex'],
};
