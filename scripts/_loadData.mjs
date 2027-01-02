import { loadTs } from './_loadTs.mjs';

const [catalog, categories, dictionary, ecosystem, fonts, foundations, prompts, sounds, styles, websites, industries] =
  await Promise.all(
    ['catalog', 'categories', 'dictionary', 'ecosystem', 'fonts', 'foundations', 'prompts', 'sounds', 'styles', 'websites', 'industries'].map(
      (name) => loadTs(`src/data/${name}.ts`),
    ),
  );

/** Every content collection, loaded once from `src/data`. */
export const data = {
  items: catalog.CATALOG,
  categories: categories.CATEGORIES,
  promptCategories: categories.PROMPT_CATEGORIES,
  ecosystemCategories: categories.ECOSYSTEM_CATEGORIES,
  websiteCategories: categories.WEBSITE_CATEGORIES,
  soundCategories: categories.SOUND_CATEGORIES,
  dictionary: dictionary.DICTIONARY_ENTRIES,
  dictionaryCategories: dictionary.DICTIONARY_CATEGORIES,
  ecosystem: ecosystem.ECOSYSTEM_RESOURCES,
  fontPairings: fonts.FONT_PAIRINGS,
  foundations: foundations.FOUNDATION_CHAPTERS,
  prompts: prompts.PROMPT_LIBRARY,
  sounds: sounds.SOUND_LIBRARY,
  soundPrinciples: sounds.SOUND_PRINCIPLES,
  styleKits: styles.STYLE_KITS,
  layoutBlueprints: styles.LAYOUT_BLUEPRINTS,
  websites: websites.WEBSITES_LIBRARY,
  industries: industries.INDUSTRIES,
  industrySectors: industries.INDUSTRY_SECTORS,
};
