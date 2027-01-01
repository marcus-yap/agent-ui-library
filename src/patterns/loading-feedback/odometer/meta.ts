import { CHARLES_UNEMPLOYED_10_HIGH_CRAFT_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'odometer',
  title: 'Odometer',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Numeric digits roll vertically like mechanical reels whenever the displayed value changes.',
  whenToUse: 'Goal sliders, counters, cart totals, and live dashboard KPIs.',
  prompt: 'Build an odometer number display: render a vertical strip of digits 0-9 per column with tabular-nums and translateY(calc(var(--digit) * -1em)) on change.',
  timingSpec: '280ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Drag slider',
  dos: [
    'Combine with font-variant-numeric: tabular-nums so widths stay fixed.',
    'Clip each digit column cleanly to height: 1em with overflow: hidden.',
  ],
  donts: [
    'Do not animate high-frequency millisecond timers with slow rolling reels.',
    'Do not forget aria-label with the plain numeric text.',
  ],
  codeSnippet: `.digit-col { height: 1.1em; line-height: 1.1em; overflow: hidden; display: inline-block; }
.digit-strip {
  display: flex; flex-direction: column;
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}`,
  tags: ['numbers', 'counter', 'slider', 'reel'],
  source: CHARLES_UNEMPLOYED_10_HIGH_CRAFT_TRANSITIONS,
};
