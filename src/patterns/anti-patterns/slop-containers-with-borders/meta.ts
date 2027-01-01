import { CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slop-containers-with-borders',
  title: 'Bordered card soup & visual clutter',
  category: 'anti-patterns',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Nesting bordered boxes inside bordered boxes, fake telemetry widgets, and unreadable 9-box diagrams fatigues users.',
  whenToUse: 'Keep surface nesting to 1-2 levels, 1 core fact per card, and 3-5 clear nodes per diagram.',
  prompt: 'Flatten nested bordered boxes, strip fake CPU/latency gauges, and simplify box-and-arrow diagrams to 3-5 scannable nodes using whitespace and subtle surface shifts.',
  timingSpec: 'Anti-pattern · toggle Slop / Crafted',
  interactionHint: 'Toggle Slop vs Crafted',
  dos: ['Use open layouts with subtle hairline rings only on top-level cards.'],
  donts: ['Do not put borders on every heading/stat, fake telemetry chrome, or 8px spaghetti diagrams.'],
  codeSnippet: `/* Flatten inner wrappers and show one real metric */
<article className="card-shell p-4 space-y-1">
  <div className="text-xs text-zinc-500">Active users</div>
  <div className="text-2xl font-semibold tabular-nums">1,482</div>
</article>`,
  tags: ['anti-pattern', 'slop', 'borders', 'nesting', 'clutter', 'diagrams'],
  source: CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS,
};
