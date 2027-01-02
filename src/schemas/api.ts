/** Response bodies of the JSON API and the static feeds. Source of the OpenAPI components. */
import { z } from 'zod';
import { ERROR_CODES, QUERY } from '../../api/_contract';
import {
  DictionaryEntrySchema,
  EcosystemResourceSchema,
  FontPairingSchema,
  FoundationChapterSchema,
  IndustrySchema,
  LayoutBlueprintSchema,
  PatternSchema,
  PromptEntrySchema,
  SoundEntrySchema,
  StyleKitSchema,
  WebsiteEntrySchema,
} from './content';

const int = z.int().min(0);
const totals = z.object({
  patterns: int,
  dictionary: int,
  sounds: int,
  styleKits: int,
  fonts: int,
  blueprints: int,
  foundations: int,
  prompts: int,
  websites: int,
  industries: int,
  ecosystem: int,
});

const IndustryWithPrompt = IndustrySchema.extend({ prompt: z.string() });

const CategoryMetaItem = z.object({
  id: z.string(),
  title: z.string().optional(),
  shortTitle: z.string().optional(),
  description: z.string().optional(),
  label: z.string().optional(),
});

const ProblemError = z
  .object({
    type: z.url().describe('Stable URI referencing documentation for this error code.'),
    title: z.string().describe('Short human-readable summary of the error.'),
    status: z.int().describe('HTTP status code.'),
    code: z.enum(ERROR_CODES).describe('Stable machine-readable error code.'),
    error: z.string().describe('Alias of `code` for compatibility with simple clients.'),
    message: z.string().describe('Alias of `detail` describing what went wrong.'),
    detail: z.string().describe('Specific explanation of the failure.'),
    resolution: z.string().describe('Actionable instruction for fixing the request.'),
    docs_url: z.url().describe('Developer portal error reference URL.'),
    openapi_url: z.url().describe('OpenAPI 3.1.0 specification URL.'),
  })
  .describe('RFC 9457 Problem Details JSON error returned on all API 4xx and 5xx responses.');

const HealthResponse = z.object({
  status: z.literal('ok'),
  service: z.string(),
  brand: z.string(),
  version: z.string(),
  api_version: z.literal('v1'),
  api_version_date: z.string(),
  versioning_policy_url: z.url(),
  rate_limit: z.object({ requests_per_minute: int, window_seconds: int, scope: z.string() }),
  timestamp: z.iso.datetime(),
  docs_url: z.url(),
  cli_url: z.url(),
  openapi_url: z.url(),
  api_catalog_url: z.url(),
  totals,
  endpoints: z.array(z.string()),
  unversioned_aliases: z.array(z.string()),
});

const resultTypes = QUERY.search.type.schema.enum.filter((type) => type !== 'all');
const SearchResultItem = z.object({
  type: z.enum(resultTypes),
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  category: z.string(),
  platforms: z.array(z.string()).optional(),
  renderMode: z.string().optional(),
  spec: z.string().optional(),
  url: z.url().optional(),
  prompt: z.string().optional(),
  matchedIn: z.string().nullable(),
  matchedVia: z.enum(['exact', 'synonym', 'fuzzy']).nullable(),
});

const SearchResponse = z.object({
  query: z.string(),
  type: z.string(),
  platform: z.string().nullable(),
  render: z.string().nullable(),
  totalMatches: int,
  returned: int,
  results: z.array(SearchResultItem),
});

/** What /api/v1/pack answers in JSON when `ids` is empty. */
const PromptPackUsageResponse = z.object({ usage: z.string(), example: z.string(), maxIds: int });

const PromptPackResponse = z.object({
  requestedCount: int,
  matchedCount: int,
  missingIds: z.array(z.string()),
  projectName: z.string().nullable(),
  targetPlatform: z.string().nullable(),
  colorMode: z.string().nullable(),
  accentOverride: z.string().nullable(),
  exportMode: z.enum(QUERY.pack.export.schema.enum),
  foundations: z.array(FoundationChapterSchema),
  patterns: z.array(PatternSchema),
  dictionary: z.array(DictionaryEntrySchema),
  sounds: z.array(SoundEntrySchema),
  styles: z.array(StyleKitSchema),
  fonts: z.array(FontPairingSchema),
  blueprints: z.array(LayoutBlueprintSchema),
  prompts: z.array(PromptEntrySchema),
  websites: z.array(WebsiteEntrySchema),
  industries: z.array(IndustryWithPrompt),
  ecosystem: z.array(EcosystemResourceSchema),
});

const tokenMap = z.record(z.string(), z.unknown()).optional();
const TokenPresetJsonResponse = z.object({
  preset: z.enum(QUERY.tokens.preset.schema.enum),
  tokens: tokenMap,
  appleHig: tokenMap,
  darkLadder: tokenMap,
  motion: tokenMap,
});

const feed = { name: z.string(), version: z.string(), homepage: z.url() };
const categories = z.array(CategoryMetaItem);

/** Component name in openapi.json → schema. */
export const API_SCHEMAS = {
  CategoryMetaItem,
  ProblemError,
  HealthResponse,
  SearchResultItem,
  SearchResponse,
  PromptPackResponse,
  PromptPackUsageResponse,
  TokenPresetJsonResponse,
  CatalogPatternItem: PatternSchema,
  DictionaryTermItem: DictionaryEntrySchema,
  FoundationChapterItem: FoundationChapterSchema,
  PromptItem: PromptEntrySchema,
  WebsiteItem: WebsiteEntrySchema,
  IndustryItem: IndustryWithPrompt,
  SoundItem: SoundEntrySchema,
  StyleKitItem: StyleKitSchema,
  FontPairingItem: FontPairingSchema,
  LayoutBlueprintItem: LayoutBlueprintSchema,
  EcosystemResourceItem: EcosystemResourceSchema,
  CatalogFeedResponse: z.object({ ...feed, description: z.string(), repository: z.url(), totalPatterns: int, categories, items: z.array(PatternSchema) }),
  DictionaryFeedResponse: z.object({ ...feed, totalTerms: int, categories, terms: z.array(DictionaryEntrySchema) }),
  FoundationsFeedResponse: z.object({ ...feed, totalChapters: int, chapters: z.array(FoundationChapterSchema) }),
  PromptsFeedResponse: z.object({ ...feed, totalPrompts: int, categories, prompts: z.array(PromptEntrySchema) }),
  WebsitesFeedResponse: z.object({ ...feed, totalWebsites: int, categories, websites: z.array(WebsiteEntrySchema) }),
  IndustriesFeedResponse: z.object({ ...feed, totalIndustries: int, categories, looks: z.array(z.object({ id: z.string(), name: z.string(), summary: z.string() })), industries: z.array(IndustryWithPrompt) }),
  SoundsFeedResponse: z.object({
    ...feed,
    totalSounds: int,
    categories,
    principles: z.array(z.unknown()),
    sounds: z.array(SoundEntrySchema),
  }),
  StylesFeedResponse: z.object({
    ...feed,
    totalStyleKits: int,
    totalFonts: int,
    totalBlueprints: int,
    styleKits: z.array(StyleKitSchema),
    fontPairings: z.array(FontPairingSchema),
    layoutBlueprints: z.array(LayoutBlueprintSchema),
  }),
  EcosystemFeedResponse: z.object({ ...feed, totalResources: int, categories, resources: z.array(EcosystemResourceSchema) }),
};

/** JSON Schema for every component, with $refs between them. */
export function openApiComponentSchemas(): Record<string, object> {
  const registry = z.registry<{ id: string }>();
  for (const [id, schema] of Object.entries(API_SCHEMAS)) registry.add(schema, { id });
  const { schemas } = z.toJSONSchema(registry, { io: 'input', uri: (id) => `#/components/schemas/${id}` });
  return Object.fromEntries(
    Object.entries(schemas).map(([id, { $schema: _schema, $id: _id, ...schema }]) => [id, schema]),
  );
}
