import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function readPublicText(filename: string): Promise<string> {
  const candidates = [
    path.join(process.cwd(), 'public', filename),
    path.resolve(__dirname, '..', 'public', filename),
    path.join(process.cwd(), filename),
    path.resolve(__dirname, '..', filename),
  ];

  for (const filePath of candidates) {
    try {
      return await fs.readFile(filePath, 'utf8');
    } catch {
      // try next candidate
    }
  }
  throw new Error(`Unable to locate static data file: ${filename}`);
}

export interface CatalogItemData {
  id: string;
  title: string;
  category: string;
  renderMode: string;
  summary: string;
  whenToUse: string;
  prompt: string;
  timingSpec: string;
  dos: string[];
  donts: string[];
  codeSnippet: string;
  tags: string[];
  platforms?: string[];
  useCases?: string[];
  accessibilityNotes?: string;
}

export interface FoundationData {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  platforms: string[];
  authority: string;
  summary: string;
  agentRules: string;
  tags: string[];
}

export interface PromptData {
  id: string;
  title: string;
  category: string;
  summary: string;
  whenToUse: string;
  prompt: string;
  whyItWorks: string;
  tags: string[];
}

export interface WebsiteData {
  id: string;
  name: string;
  domain: string;
  url: string;
  category: string;
  summary: string;
  whatToStudy: string[];
  notablePatterns: string[];
  palette: {
    bg: string;
    surface: string;
    accent: string;
    ink: string;
  };
  stylePrompt: string;
  tags: string[];
}

export interface EcosystemData {
  id: string;
  name: string;
  category: string;
  platforms: string[];
  summary: string;
  bestFor: string;
  agentUsage: string;
  installOrRef: string;
  url: string;
  pricing: string;
  tags: string[];
}

export interface DictionaryData {
  id: string;
  term: string;
  category: string;
  vaguePrompt: string;
  shortDef: string;
  prompt: string;
  badLabel: string;
  goodLabel: string;
  relatedPatternId?: string;
  relatedFoundationId?: string;
  tags: string[];
}

export interface SoundData {
  id: string;
  title: string;
  category: string;
  preset: string;
  summary: string;
  whenToUse: string;
  timingSpec: string;
  frequencySpec: string;
  hapticPairing: string;
  prompt: string;
  dos: string[];
  donts: string[];
  codeSnippet: string;
  tags: string[];
}

export interface StyleKitData {
  id: string;
  name: string;
  vibe: string;
  summary: string;
  fontPair: string;
  radiusSpec: string;
  motionSpec: string;
  designMdPrompt: string;
  cssTokens: string;
  tags: string[];
}

export interface FontPairingData {
  id: string;
  name: string;
  category: string;
  summary: string;
  displayFont: string;
  bodyFont: string;
  monoFont?: string;
  displayCss: string;
  bodyCss: string;
  monoCss?: string;
  trackingSpec: string;
  leadingSpec: string;
  swiftUiSnippet?: string;
  bestFor: string;
  prompt: string;
  cssTokens: string;
  tags: string[];
}

export interface BlueprintData {
  id: string;
  name: string;
  bestFor: string;
  summary: string;
  gridSpec: string;
  kind: string;
  prompt: string;
  tailwindSnippet: string;
  tags: string[];
}

let catalogMemo: Promise<CatalogItemData[]> | null = null;
let foundationsMemo: Promise<FoundationData[]> | null = null;
let promptsMemo: Promise<PromptData[]> | null = null;
let websitesMemo: Promise<WebsiteData[]> | null = null;
let ecosystemMemo: Promise<EcosystemData[]> | null = null;
let dictionaryMemo: Promise<DictionaryData[]> | null = null;
let soundsMemo: Promise<SoundData[]> | null = null;
let stylesMemo: Promise<StyleKitData[]> | null = null;
let fontsMemo: Promise<FontPairingData[]> | null = null;
let blueprintsMemo: Promise<BlueprintData[]> | null = null;
let llmsMemo: Promise<string> | null = null;

export function getCatalog(): Promise<CatalogItemData[]> {
  if (!catalogMemo) {
    catalogMemo = readPublicText('catalog.json').then((raw) => {
      const parsed = JSON.parse(raw) as { items?: CatalogItemData[] };
      return parsed.items ?? [];
    });
  }
  return catalogMemo;
}

export function getFoundations(): Promise<FoundationData[]> {
  if (!foundationsMemo) {
    foundationsMemo = readPublicText('foundations.json').then((raw) => {
      const parsed = JSON.parse(raw) as { chapters?: FoundationData[] };
      return parsed.chapters ?? [];
    });
  }
  return foundationsMemo;
}

export function getPrompts(): Promise<PromptData[]> {
  if (!promptsMemo) {
    promptsMemo = readPublicText('prompts.json').then((raw) => {
      const parsed = JSON.parse(raw) as { prompts?: PromptData[] };
      return parsed.prompts ?? [];
    });
  }
  return promptsMemo;
}

export function getWebsites(): Promise<WebsiteData[]> {
  if (!websitesMemo) {
    websitesMemo = readPublicText('websites.json').then((raw) => {
      const parsed = JSON.parse(raw) as { websites?: WebsiteData[] };
      return parsed.websites ?? [];
    });
  }
  return websitesMemo;
}

export function getEcosystem(): Promise<EcosystemData[]> {
  if (!ecosystemMemo) {
    ecosystemMemo = readPublicText('ecosystem.json').then((raw) => {
      const parsed = JSON.parse(raw) as { resources?: EcosystemData[] };
      return parsed.resources ?? [];
    });
  }
  return ecosystemMemo;
}

export function getDictionary(): Promise<DictionaryData[]> {
  if (!dictionaryMemo) {
    dictionaryMemo = readPublicText('dictionary.json').then((raw) => {
      const parsed = JSON.parse(raw) as { terms?: DictionaryData[] };
      return parsed.terms ?? [];
    });
  }
  return dictionaryMemo;
}

export function getSounds(): Promise<SoundData[]> {
  if (!soundsMemo) {
    soundsMemo = readPublicText('sounds.json').then((raw) => {
      const parsed = JSON.parse(raw) as { sounds?: SoundData[] };
      return parsed.sounds ?? [];
    });
  }
  return soundsMemo;
}

export function getStyles(): Promise<StyleKitData[]> {
  if (!stylesMemo) {
    stylesMemo = readPublicText('styles.json').then((raw) => {
      const parsed = JSON.parse(raw) as { styleKits?: StyleKitData[] };
      return parsed.styleKits ?? [];
    });
  }
  return stylesMemo;
}

export function getFonts(): Promise<FontPairingData[]> {
  if (!fontsMemo) {
    fontsMemo = readPublicText('styles.json').then((raw) => {
      const parsed = JSON.parse(raw) as { fontPairings?: FontPairingData[] };
      return parsed.fontPairings ?? [];
    });
  }
  return fontsMemo;
}

export function getBlueprints(): Promise<BlueprintData[]> {
  if (!blueprintsMemo) {
    blueprintsMemo = readPublicText('styles.json').then((raw) => {
      const parsed = JSON.parse(raw) as { layoutBlueprints?: BlueprintData[] };
      return parsed.layoutBlueprints ?? [];
    });
  }
  return blueprintsMemo;
}

export function getLlmsTxt(): Promise<string> {
  if (!llmsMemo) {
    llmsMemo = readPublicText('llms.txt');
  }
  return llmsMemo;
}

export function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  const parts = acceptHeader.split(',').map((part) => {
    const [mediaRaw, ...params] = part.trim().split(';');
    const media = (mediaRaw ?? '').trim().toLowerCase();
    let q = 1;
    for (const p of params) {
      const m = p.trim().match(/^q=([0-9.]+)$/i);
      if (m) {
        const parsed = Number.parseFloat(m[1]);
        if (Number.isFinite(parsed)) q = parsed;
      }
    }
    return { media, q };
  });
  const mdEntry = parts.find((p) => p.media === 'text/markdown');
  if (!mdEntry || mdEntry.q <= 0) return false;
  const htmlEntry = parts.find((p) => p.media === 'text/html');
  if (htmlEntry && htmlEntry.q > mdEntry.q) return false;
  return true;
}

export const API_VERSION = 'v1';
export const API_VERSION_DATE = '2026-01-01';
export const SUPPORTED_API_VERSIONS = new Set(['v1', '1', '2026-01-01']);
export const RATE_LIMIT_MAX = 120;
export const RATE_LIMIT_WINDOW_SECONDS = 60;

export const API_STANDARD_HEADERS: Record<string, string> = {
  'API-Version': API_VERSION_DATE,
  'X-API-Version': API_VERSION,
  'RateLimit-Policy': `"default";q=${RATE_LIMIT_MAX};w=${RATE_LIMIT_WINDOW_SECONDS}`,
  'X-RateLimit-Limit': String(RATE_LIMIT_MAX),
};

export const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Accept, Content-Type, X-API-Version, If-None-Match',
  'Access-Control-Expose-Headers':
    'RateLimit-Policy, RateLimit, Retry-After, X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset, API-Version, X-API-Version, Deprecation, Sunset',
  ...API_STANDARD_HEADERS,
};
