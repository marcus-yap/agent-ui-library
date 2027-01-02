import { readFileSync, readdirSync } from 'node:fs';

/** Every pattern, from its folder name. */
export const CATALOG_IDS = readdirSync('src/patterns', { withFileTypes: true })
  .filter((category) => category.isDirectory())
  .flatMap((category) => readdirSync(`src/patterns/${category.name}`, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name));

/** Every industry template, from the generated feed. */
export const INDUSTRY_IDS: string[] = JSON.parse(readFileSync('public/industries.json', 'utf8')).industries.map((item: { id: string }) => item.id);
