import type { z } from 'zod';
import type * as s from '../schemas/content';

// Content types come from the schemas. Edit src/schemas/content.ts, not this list.
export type CategoryId = z.infer<typeof s.CategoryIdSchema>;
export type DictionaryCategoryId = z.infer<typeof s.DictionaryCategoryIdSchema>;
export type DictionaryEntry = z.infer<typeof s.DictionaryEntrySchema>;
export type EcosystemCategoryId = z.infer<typeof s.EcosystemCategoryIdSchema>;
export type EcosystemResource = z.infer<typeof s.EcosystemResourceSchema>;
export type FontCategoryId = z.infer<typeof s.FontCategoryIdSchema>;
export type FontPairing = z.infer<typeof s.FontPairingSchema>;
export type FoundationCategoryId = z.infer<typeof s.FoundationCategoryIdSchema>;
export type FoundationChapter = z.infer<typeof s.FoundationChapterSchema>;
export type FoundationMetric = z.infer<typeof s.FoundationMetricSchema>;
export type FoundationRule = z.infer<typeof s.FoundationRuleSchema>;
export type Industry = z.infer<typeof s.IndustrySchema>;
export type IndustryLookId = z.infer<typeof s.IndustryLookIdSchema>;
export type IndustrySectorId = z.infer<typeof s.IndustrySectorIdSchema>;
export type LayoutBlueprint = z.infer<typeof s.LayoutBlueprintSchema>;
export type PatternEnrichment = z.infer<typeof s.PatternEnrichmentSchema>;
export type Platform = z.infer<typeof s.PlatformSchema>;
export type PromptCategoryId = z.infer<typeof s.PromptCategoryIdSchema>;
export type PromptComparison = z.infer<typeof s.PromptComparisonSchema>;
export type PromptEntry = z.infer<typeof s.PromptEntrySchema>;
export type RenderMode = z.infer<typeof s.RenderModeSchema>;
export type SoundCategoryId = z.infer<typeof s.SoundCategoryIdSchema>;
export type SoundEntry = z.infer<typeof s.SoundEntrySchema>;
export type SoundPresetId = z.infer<typeof s.SoundPresetIdSchema>;
export type SourceOrigin = z.infer<typeof s.SourceOriginSchema>;
export type SourceRef = z.infer<typeof s.SourceRefSchema>;
export type StyleKit = z.infer<typeof s.StyleKitSchema>;
export type StylePalette = z.infer<typeof s.StylePaletteSchema>;
export type StylePreviewKind = z.infer<typeof s.StylePreviewKindSchema>;
export type UseCaseId = z.infer<typeof s.UseCaseIdSchema>;
export type WebsiteBreakdown = z.infer<typeof s.WebsiteBreakdownSchema>;
export type WebsiteCategoryId = z.infer<typeof s.WebsiteCategoryIdSchema>;
export type WebsiteEntry = z.infer<typeof s.WebsiteEntrySchema>;
export type WebsitePalette = z.infer<typeof s.WebsitePaletteSchema>;

/** A pattern as authored. `enrichPattern` fills in the optional fields. */
export type CatalogItem = z.infer<typeof s.PatternSourceSchema> & Partial<PatternEnrichment>;

// App-only types.
export interface CategoryMeta {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
  skillPath: string;
}

export interface CustomAccentSelection {
  label?: string;
  hue: number;
  chroma: number;
  hex: string;
}

export type TargetPlatformMode = 'web' | 'ios' | 'desktop' | 'cross-platform';
export type BrandColorMode = 'light' | 'dark' | 'both';

export interface BrandBagState {
  projectName: string;
  /** What the user is building, in their own words. */
  brief: string;
  targetPlatform: TargetPlatformMode;
  colorMode: BrandColorMode;
  styleKitId: string | null;
  fontPairingId: string | null;
  customAccent: CustomAccentSelection | null;
  blueprintId: string | null;
  /** An industry template. It gives the look and the words when no style kit or font is picked. */
  industryId: string | null;
  /** The look of that template. Its words are the same in every look. */
  industryLook: IndustryLookId;
  patternIds: string[];
  soundIds: string[];
  foundationIds: string[];
  websiteIds: string[];
  promptIds: string[];
  previewTintOnSite: boolean;
}
