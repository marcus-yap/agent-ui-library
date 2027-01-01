export type Platform = 'web' | 'mobile' | 'desktop';

export type UseCaseId =
  | 'landing-page'
  | 'saas-dashboard'
  | 'mobile-app'
  | 'desktop-tool'
  | 'ai-app'
  | 'forms-checkout'
  | 'design-audit';

export type CategoryId =
  | 'micro-interactions'
  | 'spatial-motion'
  | 'loading-feedback'
  | 'navigation-ergonomics'
  | 'typography-forms'
  | 'mobile-patterns'
  | 'desktop-patterns'
  | 'anti-patterns';

export type RenderMode = 'css' | 'canvas';

export type SourceOrigin = 'tiktok' | 'curated';

export interface SourceRef {
  creator: string;
  label: string;
  url: string;
}

export interface CatalogItem {
  id: string;
  title: string;
  category: CategoryId;
  renderMode: RenderMode;
  origin: SourceOrigin;
  summary: string;
  whenToUse: string;
  prompt: string;
  timingSpec: string;
  interactionHint: string;
  dos: string[];
  donts: string[];
  codeSnippet: string;
  swiftUiSnippet?: string;
  tags: string[];
  source?: SourceRef;
  // Enriched v2 verbose fields (populated via patternEnrichment.ts)
  platforms?: Platform[];
  useCases?: UseCaseId[];
  whyItWorks?: string;
  implementationGuide?: string;
  accessibilityNotes?: string;
  realWorldExamples?: string[];
  verbosePrompt?: string;
}

export interface PatternEnrichment {
  platforms: Platform[];
  useCases: UseCaseId[];
  whyItWorks: string;
  implementationGuide: string;
  accessibilityNotes: string;
  realWorldExamples: string[];
  verbosePrompt: string;
}

export interface CategoryMeta {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
  skillPath: string;
}

export type PromptCategoryId =
  | 'writing-copy'
  | 'design-anti-slop'
  | 'motion-platform'
  | 'verification-workflow'
  | 'prompt-anti-patterns';

export interface PromptComparison {
  weakLabel: string;
  weakPrompt: string;
  strongLabel: string;
  strongPrompt: string;
}

export interface PromptEntry {
  id: string;
  title: string;
  category: PromptCategoryId;
  origin: SourceOrigin;
  summary: string;
  whenToUse: string;
  prompt: string;
  whyItWorks: string;
  caseStudy?: string;
  recommendedSkills?: string[];
  pitfalls: string[];
  tags: string[];
  comparison?: PromptComparison;
  source?: SourceRef;
}

export type EcosystemCategoryId =
  | 'component-libraries'
  | 'agent-skills'
  | 'motion-guides'
  | 'platform-higs'
  | 'inspiration-archives';

export interface EcosystemResource {
  id: string;
  name: string;
  category: EcosystemCategoryId;
  platforms: Platform[];
  summary: string;
  bestFor: string;
  agentUsage: string;
  installOrRef: string;
  url: string;
  pricing: 'Free' | 'Free / Pro' | 'Paid';
  tags: string[];
}

export type FoundationCategoryId =
  | 'platform-hig'
  | 'web-interface'
  | 'color-surface'
  | 'typography-layout'
  | 'accessibility'
  | 'ux-laws';

export interface FoundationMetric {
  label: string;
  value: string;
  note?: string;
}

export interface FoundationRule {
  rule: string;
  rationale: string;
  bad?: string;
  good?: string;
}

export interface FoundationChapter {
  id: string;
  title: string;
  shortTitle: string;
  category: FoundationCategoryId;
  platforms: Platform[];
  authority: string;
  summary: string;
  whenToApply: string;
  metrics: FoundationMetric[];
  rules: FoundationRule[];
  pitfalls: string[];
  agentRules: string;
  sourceUrl: string;
  sourceLabel: string;
  tags: string[];
}

export type WebsiteCategoryId =
  | 'apple-native'
  | 'dev-tools'
  | 'craft-labs'
  | 'editorial-type'
  | 'consumer-mobile'
  | 'design-systems';

export interface WebsitePalette {
  bg: string;
  surface: string;
  accent: string;
  ink: string;
}

export interface WebsiteBreakdown {
  typography: string;
  surfaces: string;
  signatureDetail: string;
  avoidCopying: string;
}

export interface WebsiteEntry {
  id: string;
  name: string;
  domain: string;
  url: string;
  category: WebsiteCategoryId;
  summary: string;
  whatToStudy: string[];
  breakdown: WebsiteBreakdown;
  notablePatterns: string[];
  palette: WebsitePalette;
  stylePrompt: string;
  tags: string[];
}

export type SoundCategoryId =
  | 'tactile-controls'
  | 'state-feedback'
  | 'gestures-navigation'
  | 'sound-anti-patterns';

export type SoundPresetId =
  | 'micro-click'
  | 'soft-toggle-pop'
  | 'detent-dial-tick'
  | 'mechanical-key-thock'
  | 'checkbox-snap'
  | 'confirm-chime'
  | 'soft-error-thud'
  | 'glass-notification-ping'
  | 'upload-complete-bloom'
  | 'pull-refresh-pop'
  | 'swipe-archive-whoosh'
  | 'hold-confirm-tension'
  | 'slop-harsh-buzzer'
  | 'slop-hover-spam-audio';

export interface SoundEntry {
  id: string;
  title: string;
  category: SoundCategoryId;
  preset: SoundPresetId;
  summary: string;
  whenToUse: string;
  timingSpec: string;
  frequencySpec: string;
  hapticPairing: string;
  prompt: string;
  dos: string[];
  donts: string[];
  codeSnippet: string;
  swiftUiSnippet?: string;
  tags: string[];
  isAntiPattern?: boolean;
}

export interface StylePalette {
  bg: string;
  surface: string;
  accent: string;
  ink: string;
  muted: string;
  border: string;
}

export type StylePreviewKind =
  | 'apple-hig'
  | 'linear-dark'
  | 'swiss-braun'
  | 'editorial-press'
  | 'japandi-stone'
  | 'arch-mono'
  | 'cobalt-consumer'
  | 'brutalist'
  | 'clay3d'
  | 'maison'
  | 'crt-terminal'
  | 'spatial-glass';

export interface StyleKit {
  id: string;
  name: string;
  vibe: string;
  summary: string;
  fontPair: string;
  radiusSpec: string;
  motionSpec: string;
  light: StylePalette;
  dark?: StylePalette;
  defaultDark?: boolean;
  previewKind?: StylePreviewKind;
  displayFontCss?: string;
  bodyFontCss?: string;
  radiusPx?: number;
  designMdPrompt: string;
  cssTokens: string;
  tags: string[];
}

export type FontCategoryId =
  | 'apple-sf'
  | 'sans-saas'
  | 'editorial-serif'
  | 'expressive-brand'
  | 'technical-mono';

export interface FontPairing {
  id: string;
  name: string;
  category: FontCategoryId;
  summary: string;
  displayFont: string;
  bodyFont: string;
  monoFont?: string;
  displayCss: string;
  bodyCss: string;
  monoCss?: string;
  trackingSpec: string;
  leadingSpec: string;
  googleFontsImport?: string;
  swiftUiSnippet?: string;
  bestFor: string;
  prompt: string;
  cssTokens: string;
  tags: string[];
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
  targetPlatform: TargetPlatformMode;
  colorMode: BrandColorMode;
  styleKitId: string | null;
  fontPairingId: string | null;
  customAccent: CustomAccentSelection | null;
  blueprintId: string | null;
  patternIds: string[];
  soundIds: string[];
  foundationIds: string[];
  websiteIds: string[];
  promptIds: string[];
  previewTintOnSite: boolean;
}

export interface LayoutBlueprint {
  id: string;
  name: string;
  bestFor: string;
  summary: string;
  gridSpec: string;
  kind:
    | 'source-list'
    | 'bento-hero'
    | 'split-ide'
    | 'settings-sheet'
    | 'editorial-reader'
    | 'mobile-dock';
  prompt: string;
  tailwindSnippet: string;
  tags: string[];
}

export type DictionaryCategoryId =
  | 'visual-layout'
  | 'behavior-feedback'
  | 'performance-media'
  | 'systems-copy';

export interface DictionaryEntry {
  id: string;
  term: string;
  category: DictionaryCategoryId;
  vaguePrompt: string;
  shortDef: string;
  prompt: string;
  badLabel: string;
  goodLabel: string;
  relatedPatternId?: string;
  relatedFoundationId?: string;
  tags: string[];
}
