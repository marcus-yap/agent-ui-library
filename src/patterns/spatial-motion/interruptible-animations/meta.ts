import { MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'interruptible-animations',
  title: 'Interruptible animations',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Rapidly changing targets retarget smoothly mid-flight instead of freezing or snapping awkwardly.',
  whenToUse: 'Tabs, active indicators, hover menus, and fast keyboard navigation.',
  prompt: 'Use interruptible CSS transitions (or spring physics) instead of locked keyframe animations so rapid clicks retarget smoothly from the element current position.',
  timingSpec: '320ms · retargets from live matrix',
  interactionHint: 'Click fast · test Queued',
  dos: [
    'Use CSS transitions on transform for instant mid-flight retargeting.',
    'Compare rapid taps during implementation to verify zero jitter.',
  ],
  donts: [
    'Do not disable pointer input until an animation finishes.',
    'Do not restart keyframes from 0% when a user changes target mid-way.',
  ],
  codeSnippet: `/* Transitions interpolate smoothly from the current computed transform */
.pill { transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1); }`,
  tags: ['interruptible', 'transition', 'responsiveness', 'tabs'],
  source: MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE,
};
