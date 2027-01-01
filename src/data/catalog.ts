import type { CatalogItem } from '../types/catalog';
import { MICRO_INTERACTION_ITEMS } from '../patterns/micro-interactions';
import { SPATIAL_MOTION_ITEMS } from '../patterns/spatial-motion';
import { LOADING_FEEDBACK_ITEMS } from '../patterns/loading-feedback';
import { NAVIGATION_ERGONOMICS_ITEMS } from '../patterns/navigation-ergonomics';
import { TYPOGRAPHY_FORMS_ITEMS } from '../patterns/typography-forms';
import { MOBILE_PATTERN_ITEMS } from '../patterns/mobile-patterns';
import { DESKTOP_PATTERN_ITEMS } from '../patterns/desktop-patterns';
import { ANTI_PATTERN_ITEMS } from '../patterns/anti-patterns';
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
