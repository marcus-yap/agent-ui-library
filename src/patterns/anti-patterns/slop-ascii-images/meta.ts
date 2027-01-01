import { CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slop-ascii-images',
  title: 'Gratuitous ASCII images',
  category: 'anti-patterns',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Filler ASCII art blocks take up prime hero real estate while communicating nothing useful.',
  whenToUse: 'Show real product previews, interactive demos, or crisp typography.',
  prompt: 'Replace decorative ASCII art filler blocks with an authentic interactive UI preview, a crisp 3-node architecture diagram, or calm negative space that communicates real product state.',
  timingSpec: 'Anti-pattern · toggle Slop / Crafted',
  interactionHint: 'Toggle Slop vs Crafted',
  dos: ['Use ASCII art only in genuine CLI README banners or retro games.'],
  donts: ['Do not dump unreadable ASCII boxes on marketing landing cards.'],
  codeSnippet: `<div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 flex items-center justify-between text-xs">
  <span className="font-medium">Build status</span>
  <span className="font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">100% passing</span>
</div>`,
  tags: ['anti-pattern', 'slop', 'ascii', 'filler'],
  source: CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS,
};
