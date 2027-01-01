import type { ComponentType } from 'react';
import type { CategoryId } from '../types/catalog';

export type DemoMap = Record<string, ComponentType>;

// One chunk per pattern category, fetched when the first demo in that category is needed.
const LOADERS: Record<CategoryId, () => Promise<DemoMap>> = {
  'micro-interactions': () => import('./micro-interactions/demos').then((m) => m.DEMOS),
  'spatial-motion': () => import('./spatial-motion/demos').then((m) => m.DEMOS),
  'loading-feedback': () => import('./loading-feedback/demos').then((m) => m.DEMOS),
  'navigation-ergonomics': () => import('./navigation-ergonomics/demos').then((m) => m.DEMOS),
  'typography-forms': () => import('./typography-forms/demos').then((m) => m.DEMOS),
  'mobile-patterns': () => import('./mobile-patterns/demos').then((m) => m.DEMOS),
  'desktop-patterns': () => import('./desktop-patterns/demos').then((m) => m.DEMOS),
  'anti-patterns': () => import('./anti-patterns/demos').then((m) => m.DEMOS),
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
