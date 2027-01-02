import { MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'predictive-back',
  title: 'Predictive back',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Dragging from the left edge shrinks the current screen and peeks the previous screen underneath.',
  whenToUse: 'Mobile web apps, embedded drawers, and multi-step detail stacks.',
  prompt: 'Build a predictive back gesture: drag from the left edge to translate and scale down the foreground screen while brightening and translating the previous view behind it.',
  timingSpec: 'Gesture-driven · release threshold 42%',
  interactionHint: 'Drag from left edge',
  touchHint: 'Swipe right from the left edge',
  dos: [
    'Scale down the active page subtly (1 -> 0.88) as the user swipes.',
    'Give immediate tactile visual preview of where back leads.',
  ],
  donts: [
    'Do not trigger destructive form discards without confirmation.',
    'Do not conflict with native horizontal carousels.',
  ],
  codeSnippet: `foreground.style.transform = \`translateX(\${dx}px) scale(\${1 - p * 0.1})\`;
background.style.transform = \`translateX(\${-24 + p * 24}px)\`;`,
  tags: ['mobile', 'gesture', 'navigation', 'back'],
  source: MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE,
};
