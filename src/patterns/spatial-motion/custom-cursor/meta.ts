import { SARAEVUPLOADS_10_WEB_ANIMATIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'custom-cursor',
  title: 'Custom cursor',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'A responsive custom pointer ring expands and swaps context labels over interactive zones.',
  whenToUse: 'Creative portfolios or interactive visual sandboxes — scoped carefully.',
  prompt: 'Create a lightweight custom cursor ring that tracks pointer position smoothly via transform: translate3d, expands over interactive targets, and hides on touch devices.',
  timingSpec: 'rAF lerp or 90ms transform follow',
  interactionHint: 'Move pointer inside box',
  touchHint: 'Drag inside the box',
  dos: [
    'Keep native pointer usable inside forms, inputs, and text selection areas.',
    'Disable on @media (pointer: coarse).',
  ],
  donts: [
    'Do not hijack the cursor in productivity tools, checkouts, or dashboards.',
    'Do not add lag above 120ms; it feels broken.',
  ],
  codeSnippet: `.custom-cursor {
  position: fixed; top: 0; left: 0;
  pointer-events: none;
  z-index: 999;
  transition: width 160ms ease-out, height 160ms ease-out, opacity 120ms ease;
}
/* Update via rAF: cursorEl.style.transform = translate3d(x, y, 0) translate(-50%, -50%) */
@media (pointer: coarse), (prefers-reduced-motion: reduce) {
  .custom-cursor { display: none; }
}`,
  tags: ['cursor', 'pointer', 'interactive', 'portfolio'],
  source: SARAEVUPLOADS_10_WEB_ANIMATIONS,
};
