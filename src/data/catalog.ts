import type { CatalogItem } from '../types/catalog';
import { MICRO_INTERACTION_ITEMS } from './items/microInteractions';
import { SPATIAL_MOTION_ITEMS } from './items/spatialMotion';
import { LOADING_FEEDBACK_ITEMS } from './items/loadingFeedback';
import { NAVIGATION_ERGONOMICS_ITEMS } from './items/navigationErgonomics';
import { TYPOGRAPHY_FORMS_ITEMS } from './items/typographyForms';
import { ANTI_PATTERN_ITEMS } from './items/antiPatterns';

export const CATALOG: CatalogItem[] = [
  ...MICRO_INTERACTION_ITEMS,
  ...SPATIAL_MOTION_ITEMS,
  ...LOADING_FEEDBACK_ITEMS,
  ...NAVIGATION_ERGONOMICS_ITEMS,
  ...TYPOGRAPHY_FORMS_ITEMS,
  ...ANTI_PATTERN_ITEMS,
];

export const CATALOG_MAP: Record<string, CatalogItem> = Object.fromEntries(
  CATALOG.map((item) => [item.id, item]),
);
