import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'figma-number-scrubber',
  title: 'Scrubbable numeric input',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Dragging horizontally across the input label adjusts numeric values continuously (Shift for 10× step).',
  whenToUse: 'Design inspectors, video/audio tools, sliders with exact typing needs, and developer controls.',
  prompt: 'Add Figma-style label scrubbing to numeric inputs: set cursor: ew-resize on the label, increment/decrement on horizontal pointer drag (10× with Shift, 0.1× with Alt), and keep direct typing active inside the input.',
  timingSpec: '0ms scrub · Shift=10× precision modifier',
  interactionHint: 'Drag W / R label horizontally',
  dos: [
    'Use tabular-nums inside the input so digits never shake while scrubbing.',
    'Allow double-click or direct focus inside the input for exact keyboard entry.',
  ],
  donts: [
    'Do not remove standard numeric keyboard entry.',
    'Do not forget min/max clamping.',
  ],
  codeSnippet: `function onScrubberDown(e: React.PointerEvent<HTMLLabelElement>, startVal: number) {
  e.currentTarget.setPointerCapture(e.pointerId);
  const startX = e.clientX;
  const onMove = (ev: PointerEvent) => {
    const mult = ev.shiftKey ? 10 : ev.altKey ? 0.1 : 1;
    const next = startVal + Math.round((ev.clientX - startX) / 2) * mult;
    setValue(Math.min(max, Math.max(min, Number(next.toFixed(1)))));
  };
  const onUp = () => {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
  };
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
}`,
  tags: ['desktop', 'figma', 'inspector', 'input', 'scrub'],
  platforms: ['desktop', 'web'],
  whyItWorks:
    'Scrubbing bridges continuous exploration and exact numeric typing in one control. Designers adjust values visually at 60fps by dragging the label, hold `Shift` for `10×` jumps, and click inside to enter exact integers.',
  realWorldExamples: ['Figma', 'Blender', 'Adobe After Effects', 'Webflow'],
};
