import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slop-purple-cyan-glow',
  title: 'Neon SaaS glow, ambient orbs & fake hype',
  category: 'anti-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Purple-to-cyan gradients, drifting ambient orbs, pastel wash backgrounds, glowing pricing tiers, and invented testimonials scream AI template.',
  whenToUse: 'Anchor UI on solid neutral surfaces, one honest accent, equal-height pricing tiers, and real grounded metrics.',
  prompt: 'Remove purple-cyan gradients, washed pastel backgrounds, drifting blurred orbs, glowing "MOST POPULAR" cards, and placeholder testimonials ("Sarah, Head of Growth"). Use crisp solid surfaces, one solid accent button, and real attributed stats.',
  timingSpec: 'Anti-pattern · toggle Slop / Crafted',
  interactionHint: 'Toggle Slop vs Crafted',
  dos: ['Highlight recommended plans quietly with one crisp border ring and show real units/sources.'],
  donts: ['Do not generate dark indigo neon glow themes, fake metrics, or invented quotes unprompted.'],
  codeSnippet: `/* Crafted: crisp neutral base + solid button */
.surface { background: var(--bg); }
.btn-primary { background: #111113; color: #fff; }`,
  tags: ['anti-pattern', 'slop', 'neon', 'gradients', 'orbs', 'pricing', 'testimonials', 'color'],
};
