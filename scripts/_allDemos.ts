import { CATEGORIES } from '../src/data/categories';
import { loadDemos } from '../src/patterns/loadDemos';

/** Every demo map by category. Loaded here because loadTs() closes its runner after the import. */
export const demosByCategory = Object.fromEntries(
  await Promise.all(CATEGORIES.map(async ({ id }) => [id, await loadDemos(id)] as const)),
);
