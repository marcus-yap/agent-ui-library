import { readFileSync, readdirSync } from 'node:fs';

/** Every pattern, from its folder name. */
export const CATALOG_IDS = readdirSync('src/patterns', { withFileTypes: true })
  .filter((category) => category.isDirectory())
  .flatMap((category) => readdirSync(`src/patterns/${category.name}`, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name));

const feed: { looks: { id: string }[]; industries: { id: string; styles: { id: string }[] }[] } = JSON.parse(readFileSync('public/industries.json', 'utf8'));
/** Every industry template, from the generated feed. */
export const INDUSTRY_IDS = feed.industries.map((item) => item.id);
/** Each look, and the templates that offer it. */
export const LOOKS = feed.looks.map(({ id }) => ({ look: id, industryIds: feed.industries.filter((item) => item.styles.some((style) => style.id === id)).map((item) => item.id) }));
