import { readdirSync } from 'node:fs';

/** Every pattern, from its folder name. */
export const CATALOG_IDS = readdirSync('src/patterns', { withFileTypes: true })
  .filter((category) => category.isDirectory())
  .flatMap((category) => readdirSync(`src/patterns/${category.name}`, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name));
