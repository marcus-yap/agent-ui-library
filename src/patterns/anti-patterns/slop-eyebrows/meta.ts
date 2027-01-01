import { CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slop-eyebrows',
  title: 'Eyebrow & section-number spam',
  category: 'anti-patterns',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Sparkled uppercase eyebrow pills and arbitrary "01 /", "02 /" prefixes on unordered sections add synthetic noise.',
  whenToUse: 'Start sections straight with a direct heading; reserve numbers for sequential steps.',
  prompt: 'Delete decorative sparkle eyebrow labels and arbitrary "01 /", "02 /" prefixes from unordered sections and cards.',
  timingSpec: 'Anti-pattern · toggle Slop / Crafted',
  interactionHint: 'Toggle Slop vs Crafted',
  dos: ['Use clear scannable headings; reserve numbers for ordered instructions.'],
  donts: ['Do not put "✦ NEXT-GEN" eyebrows or "01 · Features" on unordered blocks.'],
  codeSnippet: `<section className="space-y-1.5">
  <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Keyboard shortcuts</h2>
  <p className="text-sm text-zinc-600 dark:text-zinc-400">Press Command+K anywhere to jump.</p>
</section>`,
  tags: ['anti-pattern', 'slop', 'eyebrow', 'numbers', 'headings'],
  source: CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS,
};
