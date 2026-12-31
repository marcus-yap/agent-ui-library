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
  | 'code-craft'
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

export interface WebsiteEntry {
  id: string;
  name: string;
  domain: string;
  url: string;
  category: WebsiteCategoryId;
  summary: string;
  whatToStudy: string[];
  notablePatterns: string[];
  palette: WebsitePalette;
  stylePrompt: string;
  tags: string[];
}
