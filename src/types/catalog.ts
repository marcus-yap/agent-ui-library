export type CategoryId =
  | 'micro-interactions'
  | 'spatial-motion'
  | 'loading-feedback'
  | 'navigation-ergonomics'
  | 'typography-forms'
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
}

export interface CategoryMeta {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
  skillPath: string;
}
