import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slop-low-contrast-glassmorphism',
  title: 'Low-contrast glassmorphism everywhere',
  category: 'anti-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Translucent frosted panels over busy saturated art drop contrast below readable thresholds.',
  whenToUse: 'Reserve backdrop-filter blur strictly for sticky navs and floating bars.',
  prompt: 'Replace low-contrast glassmorphic cards with crisp opaque surfaces maintaining >= 4.5:1 body contrast and >= 3:1 UI borders. Reserve backdrop-filter blur strictly for floating navigation chrome with a Reduce Transparency fallback.',
  timingSpec: 'Anti-pattern · toggle Slop / Crafted',
  interactionHint: 'Toggle Slop vs Crafted',
  dos: ['Limit backdrop blur to navigation overlays above scrolled text.'],
  donts: ['Do not stack translucent white cards over loud diagonal photos.'],
  codeSnippet: `.surface-card {
  background: var(--surface, #ffffff);
  color: var(--ink, #1d1d1f);
  box-shadow: 0 0 0 1px rgba(17, 17, 19, 0.08), 0 4px 14px -8px rgba(0, 0, 0, 0.14);
}`,
  tags: ['anti-pattern', 'slop', 'glassmorphism', 'contrast'],
};
