import type { CatalogItem } from '../../types/catalog';
import { inOrder } from '../collect';

/** Display order. A pattern folder that is not listed here goes last. */
const ORDER = [
  'ios-rubber-band-overscroll',
  'pull-to-refresh-spring',
  'dynamic-island-morph',
  'swipe-row-actions',
  'floating-tab-bar',
  'bottom-sheet-detents',
  'long-press-context-peek',
  'thumb-zone-ergonomics',
  'material-ripple-feedback',
  'fab-speed-dial',
  'double-tap-zoom-media',
  'haptic-tick-wheel-picker',
  'biometric-auth-sheet',
  'mobile-snackbar-vs-banner',
  'liquid-glass-control-layer',
  'adaptive-nav-breakpoints',
  'container-query-card',
  'apple-large-title-collapse',
];

export const MOBILE_PATTERN_ITEMS: CatalogItem[] = inOrder(
  import.meta.glob<CatalogItem>('./*/meta.ts', { eager: true, import: 'meta' }),
  ORDER,
);
