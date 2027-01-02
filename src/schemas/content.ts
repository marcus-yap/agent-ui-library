/**
 * The shape of every content collection. These schemas are the only definition:
 * TypeScript types (src/types/catalog.ts), build-time validation
 * (scripts/verify-catalog.mjs), and OpenAPI components all come from them.
 * Import types only from app code, so Zod stays out of the browser bundle.
 */
import { z } from 'zod';

const text = z.string().min(1);
const list = z.array(text).min(1);

export const PlatformSchema = z.enum(['web', 'mobile', 'desktop']);
export const UseCaseIdSchema = z.enum([
  'landing-page',
  'saas-dashboard',
  'mobile-app',
  'desktop-tool',
  'ai-app',
  'forms-checkout',
  'design-audit',
]);
export const CategoryIdSchema = z.enum([
  'micro-interactions',
  'spatial-motion',
  'loading-feedback',
  'navigation-ergonomics',
  'typography-forms',
  'mobile-patterns',
  'desktop-patterns',
  'anti-patterns',
]);
export const RenderModeSchema = z.enum(['css', 'canvas']);
export const SourceOriginSchema = z.enum(['tiktok', 'curated']);
export const SourceRefSchema = z.object({ creator: text, label: text, url: z.url() });

/** What an author must write in src/patterns/<category>/<id>/meta.ts. */
export const PatternSourceSchema = z.object({
  id: text,
  title: text,
  category: CategoryIdSchema,
  renderMode: RenderModeSchema,
  origin: SourceOriginSchema,
  summary: text,
  whenToUse: text,
  prompt: z.string().min(110),
  timingSpec: text,
  interactionHint: text,
  /** What to do on a touch screen, when it is not the same. */
  touchHint: text.optional(),
  dos: list,
  donts: list,
  codeSnippet: z.string().min(110),
  swiftUiSnippet: text.optional(),
  tags: list,
  source: SourceRefSchema.optional(),
});

/** What src/data/patternEnrichment.ts fills in when meta.ts leaves it out. */
export const PatternEnrichmentSchema = z.object({
  platforms: z.array(PlatformSchema).min(1),
  useCases: z.array(UseCaseIdSchema),
  whyItWorks: text,
  implementationGuide: text,
  accessibilityNotes: text,
  realWorldExamples: z.array(text),
  verbosePrompt: text,
});

/** A pattern as published in catalog.json. */
export const PatternSchema = PatternSourceSchema.extend(PatternEnrichmentSchema.shape);

export const DictionaryCategoryIdSchema = z.enum(['visual-layout', 'behavior-feedback', 'performance-media', 'systems-copy']);
export const DictionaryEntrySchema = z.object({
  id: text,
  term: text,
  category: DictionaryCategoryIdSchema,
  vaguePrompt: text,
  shortDef: text,
  prompt: text,
  badLabel: text,
  goodLabel: text,
  relatedPatternId: text.optional(),
  relatedFoundationId: text.optional(),
  tags: list,
});

export const FoundationCategoryIdSchema = z.enum([
  'platform-hig',
  'web-interface',
  'color-surface',
  'typography-layout',
  'accessibility',
  'ux-laws',
]);
export const FoundationMetricSchema = z.object({ label: text, value: text, note: text.optional() });
export const FoundationRuleSchema = z.object({
  rule: text,
  rationale: text,
  bad: text.optional(),
  good: text.optional(),
});
export const FoundationChapterSchema = z.object({
  id: text,
  title: text,
  shortTitle: text,
  category: FoundationCategoryIdSchema,
  platforms: z.array(PlatformSchema).min(1),
  authority: text,
  summary: text,
  whenToApply: text,
  metrics: z.array(FoundationMetricSchema).min(1),
  rules: z.array(FoundationRuleSchema).min(1),
  pitfalls: list,
  agentRules: text,
  sourceUrl: z.url(),
  sourceLabel: text,
  tags: list,
});

export const PromptCategoryIdSchema = z.enum([
  'writing-copy',
  'design-anti-slop',
  'motion-platform',
  'verification-workflow',
  'prompt-anti-patterns',
]);
export const PromptComparisonSchema = z.object({
  weakLabel: text,
  weakPrompt: text,
  strongLabel: text,
  strongPrompt: text,
});
export const PromptEntrySchema = z.object({
  id: text,
  title: text,
  category: PromptCategoryIdSchema,
  origin: SourceOriginSchema,
  summary: text,
  whenToUse: text,
  prompt: text,
  whyItWorks: text,
  caseStudy: text.optional(),
  recommendedSkills: z.array(text).optional(),
  pitfalls: list,
  tags: list,
  comparison: PromptComparisonSchema.optional(),
  source: SourceRefSchema.optional(),
});

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/);
export const WebsiteCategoryIdSchema = z.enum([
  'apple-native',
  'dev-tools',
  'craft-labs',
  'editorial-type',
  'consumer-mobile',
  'design-systems',
  'fintech-banking',
  'ecommerce-retail',
  'public-sector',
  'data-viz',
  'ai-products',
  'hospitality-travel',
  'nonprofit-impact',
]);
export const WebsitePaletteSchema = z.object({ bg: hex, surface: hex, accent: hex, ink: hex });
const breakdownText = z.string().min(20);
export const WebsiteBreakdownSchema = z.object({
  typography: breakdownText,
  surfaces: breakdownText,
  signatureDetail: breakdownText,
  avoidCopying: breakdownText,
});
export const WebsiteEntrySchema = z.object({
  id: text,
  name: text,
  domain: text,
  url: z.url(),
  category: WebsiteCategoryIdSchema,
  summary: text,
  whatToStudy: list,
  breakdown: WebsiteBreakdownSchema,
  notablePatterns: list,
  palette: WebsitePaletteSchema,
  stylePrompt: text,
  tags: list,
});

export const SoundCategoryIdSchema = z.enum([
  'tactile-controls',
  'state-feedback',
  'gestures-navigation',
  'sound-anti-patterns',
]);
export const SoundPresetIdSchema = z.enum([
  'micro-click',
  'soft-toggle-pop',
  'detent-dial-tick',
  'mechanical-key-thock',
  'checkbox-snap',
  'confirm-chime',
  'soft-error-thud',
  'glass-notification-ping',
  'upload-complete-bloom',
  'pull-refresh-pop',
  'swipe-archive-whoosh',
  'hold-confirm-tension',
  'slop-harsh-buzzer',
  'slop-hover-spam-audio',
]);
export const SoundEntrySchema = z.object({
  id: text,
  title: text,
  category: SoundCategoryIdSchema,
  preset: SoundPresetIdSchema,
  summary: text,
  whenToUse: text,
  timingSpec: text,
  frequencySpec: text,
  hapticPairing: text,
  prompt: text,
  dos: list,
  donts: list,
  codeSnippet: text.min(110),
  swiftUiSnippet: text.optional(),
  tags: list,
  isAntiPattern: z.boolean().optional(),
});

export const StylePaletteSchema = z.object({
  bg: text,
  surface: text,
  accent: text,
  ink: text,
  muted: text,
  border: text,
});
export const StylePreviewKindSchema = z.enum([
  'apple-hig',
  'linear-dark',
  'swiss-braun',
  'editorial-press',
  'japandi-stone',
  'arch-mono',
  'cobalt-consumer',
  'brutalist',
  'clay3d',
  'maison',
  'crt-terminal',
  'spatial-glass',
  'kinetic-type',
  'collage',
  'maximalist',
  'art-led',
  'bento',
  'turntable-3d',
  'pixel-art',
]);
export const StyleKitSchema = z.object({
  id: text,
  name: text,
  vibe: text,
  summary: text,
  fontPair: text,
  radiusSpec: text,
  motionSpec: text,
  light: StylePaletteSchema,
  dark: StylePaletteSchema.optional(),
  defaultDark: z.boolean().optional(),
  previewKind: StylePreviewKindSchema.optional(),
  displayFontCss: text.optional(),
  bodyFontCss: text.optional(),
  radiusPx: z.number().optional(),
  designMdPrompt: text,
  cssTokens: text,
  tags: list,
});

export const FontCategoryIdSchema = z.enum([
  'apple-sf',
  'sans-saas',
  'editorial-serif',
  'expressive-brand',
  'technical-mono',
]);
export const FontPairingSchema = z.object({
  id: text,
  name: text,
  category: FontCategoryIdSchema,
  summary: text,
  displayFont: text,
  bodyFont: text,
  monoFont: text.optional(),
  displayCss: text,
  bodyCss: text,
  monoCss: text.optional(),
  trackingSpec: text,
  leadingSpec: text,
  googleFontsImport: text.optional(),
  swiftUiSnippet: text.optional(),
  bestFor: text,
  prompt: text,
  cssTokens: text,
  tags: list,
});

export const LayoutBlueprintSchema = z.object({
  id: text,
  name: text,
  bestFor: text,
  summary: text,
  gridSpec: text,
  kind: z.enum(['source-list', 'bento-hero', 'split-ide', 'settings-sheet', 'editorial-reader', 'mobile-dock']),
  prompt: text,
  tailwindSnippet: text,
  tags: list,
});

export const IndustrySectorIdSchema = z.enum([
  'food-drink',
  'beauty-health',
  'hospitality',
  'retail',
  'professional-services',
  'services',
  'products',
  'tech',
  'education-community',
]);
export const IndustryLookIdSchema = z.enum([
  'minimalist',
  'modern-clean',
  'sleek-premium',
  'luxury',
  'editorial',
  'bold',
  'playful',
  'illustrated',
  'vibrant',
  'retro',
  'vintage',
  'classic',
  'artisanal',
  'corporate',
  'clinical',
  'dark-moody',
  'futuristic',
  'industrial',
]);
/** A template for one kind of business: its look, its words, and what it needs. */
export const IndustrySchema = z.object({
  id: text,
  name: text,
  sector: IndustrySectorIdSchema,
  /** An invented business, used in the preview and the sample copy. */
  business: text,
  /** The look that the site shows first. It is one of `styles`. */
  defaultLook: IndustryLookIdSchema,
  /** The looks that fit this trade. `example` is a real site in that look, left out when none was checked. */
  styles: z.array(z.object({ id: IndustryLookIdSchema, example: z.object({ name: text, url: z.url() }).optional() })).min(3).max(6),
  summary: text,
  visitor: text,
  /** The one thing people remember. The preview shows it. */
  idea: text,
  /** Fills "What are you building?" in the checkout. */
  brief: text.max(300),
  /** The illustrated look if `styles` has it, and the default look if not. */
  look: z.object({
    /** The one mode this brand is made for. */
    mode: z.enum(['light', 'dark']),
    colors: StylePaletteSchema,
    radiusPx: z.number(),
    radiusSpec: text,
    motionSpec: text,
    direction: list,
    displayFont: text,
    bodyFont: text,
    displayCss: text,
    bodyCss: text,
    /** Left out for system fonts. */
    fontImport: text.optional(),
    trackingSpec: text,
    leadingSpec: text,
  }),
  voice: z.object({ tone: text, say: list, avoid: list }),
  copy: z.array(z.object({ where: text, text })).min(4),
  sections: z.array(z.object({ name: text, purpose: text })).min(3),
  mustHave: list,
  avoid: list,
  images: text,
  picks: z.object({ patternIds: list, foundationIds: list, promptIds: list }),
  tags: list,
});

export const EcosystemCategoryIdSchema = z.enum([
  'component-libraries',
  'agent-skills',
  'motion-guides',
  'platform-higs',
  'inspiration-archives',
]);
export const EcosystemResourceSchema = z.object({
  id: text,
  name: text,
  category: EcosystemCategoryIdSchema,
  platforms: z.array(PlatformSchema).min(1),
  summary: text,
  bestFor: text,
  agentUsage: text,
  installOrRef: text,
  url: z.url(),
  pricing: z.enum(['Free', 'Free / Pro', 'Paid']),
  tags: list,
});
