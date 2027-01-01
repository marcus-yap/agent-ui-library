import { MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'view-transitions',
  title: 'View transitions',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Uses the browser View Transitions API (with fallback) to morph a card between list and detail states.',
  whenToUse: 'Gallery-to-detail navigation, filter rearrangements, and route changes.',
  prompt: 'Wrap state changes in document.startViewTransition(() => updateState()) when supported, assigning matching view-transition-name values with a graceful fallback.',
  timingSpec: '260ms · browser compositor morph',
  interactionHint: 'Click card to expand',
  dos: [
    'Feature-detect document.startViewTransition before calling it.',
    'Ensure view-transition-name values are unique in the DOM at any instant.',
  ],
  donts: [
    'Do not crash browsers that lack startViewTransition support.',
    'Do not wrap rapid slider drags inside startViewTransition.',
  ],
  codeSnippet: `if ('startViewTransition' in document) {
  document.startViewTransition(() => setExpanded(prev => !prev));
} else {
  setExpanded(prev => !prev);
}`,
  tags: ['view-transition', 'morph', 'navigation', 'browser-api'],
  source: MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE,
};
