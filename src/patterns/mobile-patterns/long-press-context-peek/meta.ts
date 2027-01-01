import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'long-press-context-peek',
  title: 'Long-press context peek',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Holding a tile blurs the background gently, scales the preview up, and reveals a floating menu.',
  whenToUse: 'Mobile photo grids, chat messages, and bookmark tiles.',
  prompt: 'Add a long-press context peek: after holding 320ms, apply subtle backdrop blur, elevate the focused card with scale(1.04), and animate a compact action menu below it.',
  timingSpec: '320ms hold trigger · 200ms ease-out peek',
  interactionHint: 'Hold card or tap Peek',
  dos: [
    'Add a subtle tap/button alternative for desktop and keyboard users.',
    'Dismiss cleanly on backdrop tap or Escape.',
  ],
  donts: [
    'Do not trigger accidental peeks during quick scrolling.',
    'Do not exceed 800ms hold duration or users assume it is broken.',
  ],
  codeSnippet: `let timer: number | undefined;
let startPos = { x: 0, y: 0 };
function onDown(e: React.PointerEvent) {
  startPos = { x: e.clientX, y: e.clientY };
  timer = window.setTimeout(() => setPeeking(true), 320);
}
function onMove(e: React.PointerEvent) {
  if (Math.hypot(e.clientX - startPos.x, e.clientY - startPos.y) > 8) clearTimeout(timer);
}
function onUp() { clearTimeout(timer); }
/* Always include a visible aria-haspopup="menu" button alternative */`,
  tags: ['ios', 'context-menu', 'long-press', 'peek', 'mobile'],
};
