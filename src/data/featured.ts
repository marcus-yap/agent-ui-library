import { meta as holdToConfirm } from '../patterns/micro-interactions/hold-to-confirm/meta';
import { meta as magneticSlider } from '../patterns/micro-interactions/magnetic-slider/meta';
import { meta as zeroShiftBoldTabs } from '../patterns/micro-interactions/zero-shift-bold-tabs/meta';
import { meta as interruptibleAnimations } from '../patterns/spatial-motion/interruptible-animations/meta';
import { meta as optimisticUpdates } from '../patterns/loading-feedback/optimistic-updates/meta';
import { meta as dynamicIslandMorph } from '../patterns/mobile-patterns/dynamic-island-morph/meta';
import type { CatalogItem } from '../types/catalog';

/**
 * Patterns to try on the homepage, in order. Each demo must work with touch, make sense in a
 * few seconds, and be at most 110px tall so that it fits the smallest stage.
 */
export const HERO_PICKS: CatalogItem[] = [
  magneticSlider,
  dynamicIslandMorph,
  holdToConfirm,
  interruptibleAnimations,
  optimisticUpdates,
  zeroShiftBoldTabs,
];

/** The first cards in the pattern gallery: details that improve almost any product, across every category. */
export const GALLERY_LEAD_IDS = [
  'hold-to-confirm',
  'undo-toasts',
  'interruptible-animations',
  'origin-aware-popover',
  'command-menu',
  'hit-slop',
  'tabular-numbers',
  'concentric-border-radii',
  'bottom-sheet-detents',
  'resizable-split-pane',
  'reduced-motion-fallback',
  'slop-three-column-icon-grid',
];
