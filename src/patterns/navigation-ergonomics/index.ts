import type { CatalogItem } from '../../types/catalog';
import { inOrder } from '../collect';

/** Display order. A pattern folder that is not listed here goes last. */
const ORDER = [
  'command-menu',
  'shortcut-hints',
  'traveling-tooltip',
  'dropdown-menus',
  'priority-plus-tabs',
  'stretch-tab-indicator',
  'amazon-safe-triangle',
  'hit-slop',
  'breadcrumb-overflow',
  'roving-tabindex',
  'focus-visible-polish',
  'scroll-shadow-sticky-header',
  'checkbox-no-dead-zone',
  'url-synced-filter-state',
  'alignment-line-reduction',
  'zero-flicker-hover-gaps',
  'details-fragment-deep-link',
  'brushing-and-linking',
  'notion-slash-command-menu',
  'create-menu-morph',
];

export const NAVIGATION_ERGONOMICS_ITEMS: CatalogItem[] = inOrder(
  import.meta.glob<CatalogItem>('./*/meta.ts', { eager: true, import: 'meta' }),
  ORDER,
);
