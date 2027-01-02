import type { CatalogItem } from '../../types/catalog';
import { inOrder } from '../collect';

/** Display order. A pattern folder that is not listed here goes last. */
const ORDER = [
  'squash-and-stretch-toggle',
  'overshoot-toggle',
  'ring-to-checkbox',
  'icon-swap',
  'morphing-icons',
  'flipping-chevron',
  'icon-to-search-bar',
  'magnetic-button',
  'rim-glow-button',
  'hue-rotation',
  'magnetic-slider',
  'momentum-dial',
  'diagonal-badge-pop',
  'active-press-scale',
  'sliding-segmented-control',
  'copy-to-clipboard-morph',
  'hold-to-confirm',
  'slot-light-pulse',
  'never-scale-from-zero',
  'loading-button-width-lock',
  'wrong-password-shake',
  'zero-shift-bold-tabs',
  'apple-finish-swatch-switcher',
];

export const MICRO_INTERACTION_ITEMS: CatalogItem[] = inOrder(
  import.meta.glob<CatalogItem>('./*/meta.ts', { eager: true, import: 'meta' }),
  ORDER,
);
