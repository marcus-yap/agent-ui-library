import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'before-after-slider',
  title: 'Before / after comparison slider',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'A draggable vertical clip divider reveals Before vs. After states seamlessly, with optional velocity-driven follow-through spring curvature while dragging.',
  whenToUse: 'Design case studies, image editors, unslop showcases, and feature demos.',
  prompt: 'Build an accessible before/after comparison slider using clip-path driven by pointer drag and a full-overlay keyboard <input type="range">. Optionally add follow-through spring curvature: track horizontal drag velocity via a requestAnimationFrame critically damped spring so the top and bottom edges of an SVG <clipPath clipPathUnits="objectBoundingBox"> quadratic Bezier divider lag subtly behind the midpoint handle while dragging and settle straight when paused. Respect prefers-reduced-motion: reduce by keeping the divider straight.',
  timingSpec: '0ms midpoint tracking · spring lag settle',
  interactionHint: 'Drag handle · compare Rigid',
  dos: [
    'Use clip-path instead of changing image width so inner pixels never squash.',
    'Pair pointer drag with a real range slider for keyboard/screen-reader parity.',
    'Use React useId() for SVG <clipPath> IDs so multiple sliders on one page never collide.',
  ],
  donts: [
    'Do not stretch or reflow the clipped layer as the handle moves.',
    'Do not hide which side is Before vs. After.',
  ],
  codeSnippet: `// Follow-through curve: midpoint tracks cursor while top/bottom lag by spring bend
const edgeX = clamp((pct - bend * 0.55) / 100, 0.04, 0.96);
const midX = pct / 100;
const ctrlX = clamp(2 * midX - edgeX, 0, 1);
const d = \`M 0 0 L \${edgeX} 0 Q \${ctrlX} 0.5 \${edgeX} 1 L 0 1 Z\`;
// Apply clipPath: url(#uniqueId) (or inset(0 calc(100% - var(--pos)) 0 0) for rigid / reduced-motion)`,
  tags: ['slider', 'compare', 'clip-path', 'showcase', 'follow-through', 'spring', 'curve'],
};
