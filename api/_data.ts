import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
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
} from '../src/types/catalog.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function readPublicText(filename: string): Promise<string> {
  const candidates = [
    path.join(process.cwd(), 'public', filename),
    path.resolve(__dirname, '..', 'public', filename),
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

const memo = new Map<string, Promise<unknown>>();

/** Read a generated file once per function instance. A failed read is retried on the next call. */
function once<T>(filename: string, parse: (raw: string) => T): Promise<T> {
  let pending = memo.get(filename) as Promise<T> | undefined;
  if (!pending) {
    pending = readPublicText(filename).then(parse);
    memo.set(filename, pending);
    pending.catch(() => memo.delete(filename));
  }
  return pending;
}

const feed = <T>(filename: string) => once(filename, (raw) => JSON.parse(raw) as T);
const stylesFeed = () =>
  feed<{ styleKits: StyleKit[]; fontPairings: FontPairing[]; layoutBlueprints: LayoutBlueprint[] }>('styles.json');

export const getCatalog = async () => (await feed<{ items: CatalogItem[] }>('catalog.json')).items;
export const getFoundations = async () => (await feed<{ chapters: FoundationChapter[] }>('foundations.json')).chapters;
export const getPrompts = async () => (await feed<{ prompts: PromptEntry[] }>('prompts.json')).prompts;
export const getWebsites = async () => (await feed<{ websites: WebsiteEntry[] }>('websites.json')).websites;
export const getIndustries = async () => (await feed<{ industries: (Industry & { prompt: string })[] }>('industries.json')).industries;
export const getEcosystem = async () => (await feed<{ resources: EcosystemResource[] }>('ecosystem.json')).resources;
export const getDictionary = async () => (await feed<{ terms: DictionaryEntry[] }>('dictionary.json')).terms;
export const getSounds = async () => (await feed<{ sounds: SoundEntry[] }>('sounds.json')).sounds;
export const getStyles = async () => (await stylesFeed()).styleKits;
export const getFonts = async () => (await stylesFeed()).fontPairings;
export const getBlueprints = async () => (await stylesFeed()).layoutBlueprints;
export const getLlmsTxt = () => once('llms.txt', (raw) => raw);
