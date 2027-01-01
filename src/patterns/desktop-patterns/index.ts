import type { CatalogItem } from '../../types/catalog';
import { inOrder } from '../collect';

/** Display order. A pattern folder that is not listed here goes last. */
const ORDER = [
  'resizable-split-pane',
  'figma-number-scrubber',
  'desktop-context-menu',
  'vim-master-detail-list',
  'raycast-action-bar',
  'desktop-marquee-selection',
  'window-file-dropzone',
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
