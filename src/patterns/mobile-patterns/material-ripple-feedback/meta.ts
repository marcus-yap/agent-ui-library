import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'material-ripple-feedback',
  title: 'Material 3 origin ripple',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'A translucent circle expands directly from the exact tap point to confirm touch input.',
  whenToUse: 'Android-inspired buttons, list tiles, and surface cards needing instant spatial confirmation.',
  prompt: 'Add a Material-style origin ripple on pointerdown: spawn a rounded-full span at exact local (x, y) coordinates and animate transform scale(0 -> 3.6) with opacity fade over 480ms.',
  timingSpec: '480ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Click anywhere on card',
  dos: [
    'Use overflow: hidden on the clipped surface container.',
    'Clean up finished ripple elements automatically after animation ends.',
  ],
  donts: [
    'Do not keep ripple opacity overly dark or muddy.',
    'Do not fire ripples simultaneously with aggressive bounce scales.',
  ],
  codeSnippet: `const x = e.clientX - rect.left;
const y = e.clientY - rect.top;
// Animate circle from (x, y) via scale(0 -> 3.6) and fade out`,
  tags: ['android', 'material', 'ripple', 'touch', 'mobile'],
};
