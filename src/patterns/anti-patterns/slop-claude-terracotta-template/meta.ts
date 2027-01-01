import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slop-claude-terracotta-template',
  title: 'Claude slop (cream + terracotta + fake chart)',
  category: 'anti-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Replacing purple AI slop often lands in recognizable cream-and-terracotta templates with one italic serif word and fake +12.4% charts.',
  whenToUse: 'Sample a fresh 3-color palette directly from real subject photography and keep one disciplined font family.',
  prompt: 'Avoid the cream/terracotta "Claude slop" default (#FAF6F0 + #C96442 button + headline with 1 italic serif word + fake 1,284 +12.4% chart). Sample a 3-color palette from real photography and tighten display tracking (-4% at >=100px).',
  timingSpec: 'Anti-pattern · toggle Slop / Crafted',
  interactionHint: 'Toggle Slop vs Crafted',
  dos: ['Use real photography or concrete domain metrics instead of mock KPI dashboards.'],
  donts: ['Do not put one italic serif word inside every sans-serif hero headline.'],
  codeSnippet: `:root {
  --bg: #1c2620;      /* sampled from pine shadow */
  --ink: #f4f1e9;     /* crisp warm off-white */
  --muted: #c6c4bc;   /* >= 7:1 contrast on dark moss */
  --accent: #e5b869;  /* sampled sunlight highlight */
}`,
  tags: ['anti-pattern', 'slop', 'palette', 'typography', 'dashboard'],
  platforms: ['web', 'desktop'],
  useCases: ['design-audit', 'landing-page'],
  whyItWorks:
    'Moving away from purple SaaS templates often lands in a second recognizable AI cliché: cream canvas, terracotta CTA, one italic serif word, and fake KPI charts. Sampling real photography breaks the pattern immediately.',
  realWorldExamples: ['Photo-derived editorial palettes', 'Stripe Press', 'Independent studio sites'],
};
