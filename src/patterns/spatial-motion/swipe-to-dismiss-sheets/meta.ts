import { MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'swipe-to-dismiss-sheets',
  title: 'Swipe-to-dismiss sheets',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'A mobile bottom sheet follows pointer drag downward and dismisses past threshold or springs back.',
  whenToUse: 'Mobile action sheets, filter drawers, and quick detail overlays.',
  prompt: 'Add swipe-to-dismiss to this bottom sheet: track vertical pointer delta while dragging down, resist upward drag, dismiss past 72px or velocity, else spring back.',
  timingSpec: 'Drag: 0ms · Snap/dismiss: 240ms ease-out',
  interactionHint: 'Drag sheet handle down',
  touchHint: 'Swipe the sheet down',
  dos: [
    'Show a subtle pill drag handle at the top edge.',
    'Fade the backdrop opacity proportionally to drag distance.',
  ],
  donts: [
    'Do not hijack internal scroll content; swipe from handle or top boundary.',
    'Do not leave users without a visible close button for desktop/keyboard.',
  ],
  codeSnippet: `const offset = dy > 0 ? dy : dy * 0.15; // rubber-band upward drag
if (offset > 72) dismiss();
else resetWithSpring();`,
  tags: ['mobile', 'sheet', 'swipe', 'gesture'],
  source: MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE,
};
