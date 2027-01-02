import type { CatalogItem } from '../../types/catalog';
import { inOrder } from '../collect';

/** Display order. A pattern folder that is not listed here goes last. */
const ORDER = [
  'resizable-split-pane',
  'sortable-sticky-table',
  'figma-number-scrubber',
  'desktop-context-menu',
  'bulk-action-bar',
  'vim-master-detail-list',
  'resizable-table-columns',
  'raycast-action-bar',
  'desktop-marquee-selection',
  'window-file-dropzone',
  'date-range-picker',
  'collapsible-sidebar-rail',
  'macos-dock-magnification',
  'undo-redo-history-stack',
  'inactive-window-dimming',
  'status-bar-background-sync',
  'platform-dialog-button-order',
  'unsaved-changes-guard',
  'theme-switch-no-transition-flash',
  'infinite-canvas-pan-zoom',
  'radial-pie-menu',
];

export const DESKTOP_PATTERN_ITEMS: CatalogItem[] = inOrder(
  import.meta.glob<CatalogItem>('./*/meta.ts', { eager: true, import: 'meta' }),
  ORDER,
);
