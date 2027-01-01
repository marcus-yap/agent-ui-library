import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slop-three-column-icon-grid',
  title: '3-column icon-box feature grid',
  category: 'anti-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Three identical tinted icon squares above generic two-line blurbs create forgettable sameness.',
  whenToUse: 'Show actual product value using crisp asymmetric rows or focused previews.',
  prompt: 'Avoid boilerplate 3-column icon-square feature grids. Present capabilities with concise inline lists, clear metrics, or interactive previews.',
  timingSpec: 'Anti-pattern · toggle Slop / Crafted',
  interactionHint: 'Toggle Slop vs Crafted',
  dos: ['Vary layout rhythm based on the real importance of each feature.'],
  donts: ['Do not give every feature an identical colored icon square + buzzword blurb.'],
  codeSnippet: `<div className="p-4 rounded-xl bg-white dark:bg-zinc-900 flex items-center justify-between">
  <div>
    <h3 className="text-sm font-semibold">Search latency</h3>
    <p className="text-xs text-zinc-500">Median query response</p>
  </div>
  <span className="text-lg font-semibold tabular-nums">14 ms</span>
</div>`,
  tags: ['anti-pattern', 'slop', 'layout', 'grid'],
};
