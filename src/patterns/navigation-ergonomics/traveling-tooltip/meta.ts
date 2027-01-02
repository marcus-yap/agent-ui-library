import { CHARLES_UNEMPLOYED_10_PREMIUM_UI_ANIMATIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'traveling-tooltip',
  title: 'Traveling tooltip',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Waits 300ms on first hover, then glides one shared tooltip across sibling icons at 0ms delay with no flicker.',
  whenToUse: 'Dense icon toolbars, formatting strips, bottom docks, and editor action rails.',
  prompt: 'Build a grouped traveling tooltip: wait 300ms before the initial tooltip appears, keep a warm window for ~500ms after leaving, and slide one shared tooltip between sibling icons at 0ms delay via translateX() over 200ms cubic-bezier(0.22, 1, 0.36, 1).',
  timingSpec: 'First: 300ms delay · Siblings: 0ms glide (200ms)',
  interactionHint: 'Hover icons across bar',
  touchHint: 'Slide your finger across the icons',
  dos: [
    'Delay the very first appearance to prevent noise, then slide instantly between siblings.',
    'Set pointer-events: none on the tooltip and reset warm state ~500ms after leave.',
  ],
  donts: [
    'Do not force users to wait 300-450ms on every icon while skimming a toolbar.',
    'Do not hide essential button info exclusively in hover tooltips.',
  ],
  codeSnippet: `const delay = groupWarm ? 0 : 300;
.tooltip {
  position: absolute; pointer-events: none;
  transform: translateX(calc(var(--center-x) - 50%));
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 140ms ease;
}`,
  tags: ['tooltip', 'toolbar', 'shared', 'warmup', 'latency', 'motion'],
  source: CHARLES_UNEMPLOYED_10_PREMIUM_UI_ANIMATIONS,
};
