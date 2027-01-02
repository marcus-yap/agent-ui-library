import type {
  CatalogItem,
  DictionaryEntry,
  EcosystemResource,
  FontPairing,
  FoundationChapter,
  Industry,
  LayoutBlueprint,
  PromptEntry,
  SoundEntry,
  StyleKit,
  WebsiteEntry,
} from '../types/catalog';

export interface Library {
  patterns: CatalogItem[];
  dictionary: DictionaryEntry[];
  sounds: SoundEntry[];
  styleKits: StyleKit[];
  blueprints: LayoutBlueprint[];
  fonts: FontPairing[];
  foundations: FoundationChapter[];
  prompts: PromptEntry[];
  websites: WebsiteEntry[];
  ecosystem: EcosystemResource[];
  industries: Industry[];
}

let pending: Promise<Library> | null = null;

/** Loads every collection. Only search and the brand bag need them all; each tab loads its own. */
export function loadLibrary(): Promise<Library> {
  pending ??= Promise.all([
    import('./catalog'),
    import('./dictionary'),
    import('./sounds'),
    import('./styles'),
    import('./fonts'),
    import('./foundations'),
    import('./prompts'),
    import('./websites'),
    import('./ecosystem'),
    import('./industries'),
  ]).then(
    ([catalog, dictionary, sounds, styles, fonts, foundations, prompts, websites, ecosystem, industries]) => ({
      patterns: catalog.CATALOG,
      dictionary: dictionary.DICTIONARY_ENTRIES,
      sounds: sounds.SOUND_LIBRARY,
      styleKits: styles.STYLE_KITS,
      blueprints: styles.LAYOUT_BLUEPRINTS,
      fonts: fonts.FONT_PAIRINGS,
      foundations: foundations.FOUNDATION_CHAPTERS,
      prompts: prompts.PROMPT_LIBRARY,
      websites: websites.WEBSITES_LIBRARY,
      ecosystem: ecosystem.ECOSYSTEM_RESOURCES,
      industries: industries.INDUSTRIES,
    }),
    (err) => {
      pending = null;
      throw err;
    },
  );
  return pending;
}
