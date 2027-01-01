import { CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slop-overusing-dividers',
  title: 'Overusing dividers',
  category: 'anti-patterns',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Drawing solid horizontal rules between every single item fragments layouts into noisy cages.',
  whenToUse: 'Use whitespace, alignment, and subtle background tints first.',
  prompt: 'Remove unnecessary horizontal rules and borders between rows. Separate items using consistent vertical spacing (gap-3) and subtle hierarchy.',
  timingSpec: 'Anti-pattern · toggle Slop / Crafted',
  interactionHint: 'Toggle Slop vs Crafted',
  dos: ['Reserve hairlines strictly for distinct major sections or dense data tables.'],
  donts: ['Do not wrap every line of a card with a 1px solid border-b.'],
  codeSnippet: `<ul className="flex flex-col gap-3" role="list">
  {items.map((item) => (
    <li key={item.id} className="py-1 text-sm text-zinc-800 dark:text-zinc-200">{item.label}</li>
  ))}
</ul>`,
  tags: ['anti-pattern', 'slop', 'dividers', 'spacing'],
  source: CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS,
};
