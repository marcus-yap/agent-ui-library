import type { CatalogItem } from '../types/catalog';
import { MICRO_INTERACTION_ITEMS } from './items/microInteractions';
import { SPATIAL_MOTION_ITEMS } from './items/spatialMotion';
import { LOADING_FEEDBACK_ITEMS } from './items/loadingFeedback';
import { NAVIGATION_ERGONOMICS_ITEMS } from './items/navigationErgonomics';
import { TYPOGRAPHY_FORMS_ITEMS } from './items/typographyForms';
import { MOBILE_PATTERN_ITEMS } from './items/mobilePatterns';
import { DESKTOP_PATTERN_ITEMS } from './items/desktopPatterns';
import { ANTI_PATTERN_ITEMS } from './items/antiPatterns';
import { enrichPattern } from './patternEnrichment';

const RAW_CATALOG: CatalogItem[] = [
  ...MICRO_INTERACTION_ITEMS,
  ...SPATIAL_MOTION_ITEMS,
  ...LOADING_FEEDBACK_ITEMS,
  ...NAVIGATION_ERGONOMICS_ITEMS,
  ...TYPOGRAPHY_FORMS_ITEMS,
  ...MOBILE_PATTERN_ITEMS,
  ...DESKTOP_PATTERN_ITEMS,
  ...ANTI_PATTERN_ITEMS,
];

export const CATALOG: CatalogItem[] = RAW_CATALOG.map(enrichPattern);

export const CATALOG_MAP: Record<string, CatalogItem> = Object.fromEntries(
  CATALOG.map((item) => [item.id, item]),
);
