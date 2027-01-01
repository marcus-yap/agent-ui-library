import { MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'tabular-numbers',
  title: 'Tabular numbers',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Locks every digit to the same advance width so live timers, counts, and prices never jitter.',
  whenToUse: 'Stopwatches, tables, price columns, pagination counts, and metrics.',
  prompt: 'Apply font-variant-numeric: tabular-nums to all dynamic numbers, clocks, counters, and aligned price columns so digits stay rock-steady.',
  timingSpec: 'CSS numeric glyph alignment',
  interactionHint: 'Watch live timer compare',
  dos: [
    'Enable tabular-nums globally on numeric table cells and badges.',
    'Check that your font includes tnum OpenType figures (Inter, Geist, SF Pro do).',
  ],
  donts: [
    'Do not switch whole sentences to monospace just to align numbers.',
    'Do not let proportional 1s and 8s shake a live timer horizontally.',
  ],
  codeSnippet: `.metric, .price, td.num {
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
}
/* Tailwind v4: className="tabular-nums text-right" */
td.num { text-align: right; }`,
  tags: ['typography', 'numbers', 'tables', 'css'],
  source: MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE,
};
