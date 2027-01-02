import { CATEGORY_MAP } from '../../data/categories';
import type {
  CatalogItem,
  DictionaryEntry,
  EcosystemResource,
  FontPairing,
  FoundationChapter,
  Industry,
  PromptEntry,
  SoundEntry,
  StyleKit,
  WebsiteEntry,
} from '../../types/catalog';
import {
  rankDictionary,
  rankEcosystem,
  rankFonts,
  rankFoundations,
  rankIndustries,
  rankPatterns,
  rankPrompts,
  rankSounds,
  rankStyleKits,
  rankWebsites,
  type SearchMatch,
} from '../../utils/smartSearch';

interface EntryByKind {
  pattern: CatalogItem;
  dictionary: DictionaryEntry;
  sound: SoundEntry;
  style: StyleKit;
  font: FontPairing;
  foundation: FoundationChapter;
  prompt: PromptEntry;
  website: WebsiteEntry;
  industry: Industry;
  ecosystem: EcosystemResource;
}
export type ResultKind = keyof EntryByKind;

export type ResultOf<K extends ResultKind> = {
  [Kind in K]: {
    kind: Kind;
    /** Unique across kinds. The entry has its own ID in `item`. */
    id: string;
    title: string;
    subtitle: string;
    score: number;
    hint: string | null;
    item: EntryByKind[Kind];
  };
}[K];
export type Result = ResultOf<ResultKind>;

export const KIND_TABS: { id: 'all' | ResultKind; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'pattern', label: 'Patterns' },
  { id: 'dictionary', label: 'Dictionary' },
  { id: 'sound', label: 'Sound' },
  { id: 'style', label: 'Styles' },
  { id: 'font', label: 'Fonts' },
  { id: 'foundation', label: 'Guides' },
  { id: 'prompt', label: 'Prompts' },
  { id: 'industry', label: 'Templates' },
  { id: 'website', label: 'Websites' },
  { id: 'ecosystem', label: 'Tools' },
];

export interface SearchableLibrary {
  items: CatalogItem[];
  dictionary: DictionaryEntry[];
  sounds: SoundEntry[];
  styleKits: StyleKit[];
  fonts: FontPairing[];
  foundations: FoundationChapter[];
  prompts: PromptEntry[];
  websites: WebsiteEntry[];
  industries: Industry[];
  ecosystem: EcosystemResource[];
}

export type RankedLibrary = { [K in ResultKind]: ResultOf<K>[] };

/** Where a match was found, such as "in Tags · synonym". */
function matchHint({ matchedIn, matchedVia }: SearchMatch<unknown>): string | null {
  const via = matchedVia === 'synonym' || matchedVia === 'fuzzy' ? matchedVia : null;
  return [matchedIn && `in ${matchedIn}`, via].filter(Boolean).join(' · ') || null;
}

/** Rank every collection against the query. An empty query keeps the library order. */
export function rankLibrary(library: SearchableLibrary, query: string): RankedLibrary {
  const q = query.trim();
  const toResults = <K extends ResultKind>(
    kind: K,
    matches: SearchMatch<EntryByKind[K]>[],
    describe: (item: EntryByKind[K]) => { title: string; subtitle: string },
  ) =>
    matches.map((m) => ({
      kind,
      id: `${kind}-${(m.item as { id: string }).id}`,
      ...describe(m.item),
      score: m.score,
      hint: q ? matchHint(m) : null,
      item: m.item,
    })) as ResultOf<K>[];

  return {
    pattern: toResults('pattern', rankPatterns(library.items, q), (p) => ({
      title: p.title,
      subtitle: `${CATEGORY_MAP[p.category].shortTitle} · ${p.summary}`,
    })),
    dictionary: toResults('dictionary', rankDictionary(library.dictionary, q), (d) => ({
      title: d.term,
      subtitle: `“${d.vaguePrompt}” → ${d.shortDef}`,
    })),
    sound: toResults('sound', rankSounds(library.sounds, q), (s) => ({
      title: s.title,
      subtitle: `Sound · ${s.timingSpec}`,
    })),
    style: toResults('style', rankStyleKits(library.styleKits, q), (k) => ({
      title: k.name,
      subtitle: `Style Kit · ${k.vibe}`,
    })),
    font: toResults('font', rankFonts(library.fonts, q), (f) => ({
      title: f.name,
      subtitle: `Font · ${f.displayFont}`,
    })),
    foundation: toResults('foundation', rankFoundations(library.foundations, q), (c) => ({
      title: c.title,
      subtitle: `Guideline · ${c.authority}`,
    })),
    prompt: toResults('prompt', rankPrompts(library.prompts, q), (p) => ({
      title: p.title,
      subtitle: `Prompt · ${p.summary}`,
    })),
    website: toResults('website', rankWebsites(library.websites, q), (w) => ({
      title: w.name,
      subtitle: `Website · ${w.domain}`,
    })),
    industry: toResults('industry', rankIndustries(library.industries, q), (i) => ({
      title: i.name,
      subtitle: `Template · ${i.summary}`,
    })),
    ecosystem: toResults('ecosystem', rankEcosystem(library.ecosystem, q), (r) => ({
      title: r.name,
      subtitle: `Tool · ${r.summary}`,
    })),
  };
}

/** The results to list for one tab. Without a query, "All" shows a few entries of most kinds. */
export function pickResults(ranked: RankedLibrary, tab: 'all' | ResultKind, query: string): Result[] {
  const hasQuery = query.trim() !== '';
  if (tab !== 'all') return ranked[tab].slice(0, hasQuery ? 20 : 12);
  if (!hasQuery) {
    return [
      ...ranked.pattern.slice(0, 2),
      ...ranked.dictionary.slice(0, 2),
      ...ranked.sound.slice(0, 2),
      ...ranked.style.slice(0, 2),
      ...ranked.font.slice(0, 1),
      ...ranked.foundation.slice(0, 2),
      ...ranked.prompt.slice(0, 1),
      ...ranked.industry.slice(0, 1),
    ];
  }
  // Equal scores keep this order.
  return [
    ...ranked.dictionary,
    ...ranked.sound,
    ...ranked.style,
    ...ranked.font,
    ...ranked.foundation,
    ...ranked.pattern,
    ...ranked.industry,
    ...ranked.website,
    ...ranked.prompt,
    ...ranked.ecosystem,
  ]
    .sort((a, b) => b.score - a.score)
    .slice(0, 28);
}
