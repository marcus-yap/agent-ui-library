import { CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slop-tags-and-pills',
  title: 'Tags & pills overuse',
  category: 'anti-patterns',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'AI covers cards in 5-8 bright pill badges that compete for attention and obscure the real data.',
  whenToUse: 'Avoid pill soup. Keep 0-1 real status badge and render metadata as quiet text.',
  prompt: 'Remove redundant colored tags and pills. Show at most one status pill per card and display secondary metadata as plain muted text separated by middle dots.',
  timingSpec: 'Anti-pattern · toggle Slop / Crafted',
  interactionHint: 'Toggle Slop vs Crafted',
  dos: ['Use a pill only when it signals actionable filter state or urgent status.'],
  donts: ['Do not wrap every category, date, version, and keyword in a bordered pill.'],
  codeSnippet: `<article className="p-4 rounded-xl bg-white dark:bg-zinc-900 space-y-1">
  <h3 className="text-sm font-semibold">Deploy workflow</h3>
  <p className="text-xs text-zinc-500">Actions · Updated 2d ago · v2.1</p>
</article>`,
  tags: ['anti-pattern', 'slop', 'badges', 'noise'],
  source: CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS,
};
