import { SARAEVUPLOADS_10_WEB_ANIMATIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'dropdown-menus',
  title: 'Dropdown menus',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Menus anchor tightly to their trigger, separate destructive options cleanly, and close on outside click or Esc.',
  whenToUse: 'Account menus, overflow actions ("..."), and filter selectors.',
  prompt: 'Build an accessible dropdown menu anchored below its trigger with origin-aware scale entrance, hairline separators, outside-click close, and Escape handling.',
  timingSpec: 'Enter: 170ms ease-out · Exit: 110ms ease-in',
  interactionHint: 'Toggle Crafted vs Naive',
  dos: [
    'Place destructive actions at the bottom separated by a subtle hairline.',
    'Keep active item hover highlight crisp with generous row padding.',
  ],
  donts: [
    'Do not let dropdowns overflow off the right edge of narrow screens.',
    'Do not skip Esc dismissal.',
  ],
  codeSnippet: `<div role="menu" className="origin-top-left transition duration-150 ease-out">
  <button role="menuitem">Rename</button>
  <div className="my-1 h-px bg-black/10" />
  <button role="menuitem" className="text-red-600">Delete</button>
</div>`,
  tags: ['dropdown', 'menu', 'popover', 'navigation'],
  source: SARAEVUPLOADS_10_WEB_ANIMATIONS,
};
