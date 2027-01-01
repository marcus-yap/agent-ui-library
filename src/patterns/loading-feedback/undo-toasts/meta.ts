import { MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'undo-toasts',
  title: 'Undo toasts',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Low-risk deletes happen immediately and offer a timed Undo toast instead of a nagging dialog.',
  whenToUse: 'Archiving emails, removing list items, clearing notifications, and dismissing rows.',
  prompt: 'Replace confirm() dialogs for reversible deletes with an Undo toast: remove the row immediately, show an Undo button with a 4.5s progress bar, and restore on click.',
  timingSpec: '4.5s linear countdown · 180ms enter',
  interactionHint: 'Click Archive, then Undo',
  dos: [
    'Restore the item to its exact original position on Undo.',
    'Pause the dismiss timer while the user hovers the toast.',
  ],
  donts: [
    'Do not use confirm dialogs for easily reversible archive actions.',
    'Do not auto-dismiss error messages too fast.',
  ],
  codeSnippet: `const archive = (item) => {
  setItems(prev => prev.filter(i => i.id !== item.id));
  setLastDeleted(item);
};
const undo = () => { if (lastDeleted) setItems(prev => [...prev, lastDeleted]); };`,
  tags: ['undo', 'toast', 'delete', 'ux'],
  source: MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE,
};
