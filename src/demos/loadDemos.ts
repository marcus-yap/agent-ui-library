import type { ComponentType } from 'react';
import type { CategoryId } from '../types/catalog';

export type DemoMap = Record<string, ComponentType>;

// One chunk per pattern category, fetched when the first demo in that category is needed.
const LOADERS: Record<CategoryId, () => Promise<DemoMap>> = {
  'micro-interactions': () => import('./microInteractions').then((m) => m.MICRO_INTERACTION_DEMOS),
  'spatial-motion': () => import('./spatialMotion').then((m) => m.SPATIAL_MOTION_DEMOS),
  'loading-feedback': () => import('./loadingFeedback').then((m) => m.LOADING_FEEDBACK_DEMOS),
  'navigation-ergonomics': () => import('./navigationErgonomics').then((m) => m.NAVIGATION_ERGONOMICS_DEMOS),
  'typography-forms': () => import('./typographyForms').then((m) => m.TYPOGRAPHY_FORMS_DEMOS),
  'mobile-patterns': () => import('./mobilePatterns').then((m) => m.MOBILE_PATTERN_DEMOS),
  'desktop-patterns': () => import('./desktopPatterns').then((m) => m.DESKTOP_PATTERN_DEMOS),
  'anti-patterns': () => import('./antiPatterns').then((m) => m.ANTI_PATTERN_DEMOS),
};

const cache = new Map<CategoryId, Promise<DemoMap>>();

export function loadDemos(category: CategoryId): Promise<DemoMap> {
  let pending = cache.get(category);
  if (!pending) {
    pending = LOADERS[category]();
    cache.set(category, pending);
    pending.catch(() => cache.delete(category)); // allow a retry after a network failure
  }
  return pending;
}
