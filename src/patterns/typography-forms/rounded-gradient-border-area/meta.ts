import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'rounded-gradient-border-area',
  title: 'Rounded gradient border (border-area)',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Paints a smooth rounded gradient outline directly on the element without wrapper divs or broken square border-image corners.',
  whenToUse: 'Selected plan cards, single highlighted actions, and active input frames.',
  prompt: 'Avoid border-image (which breaks border-radius) and extra wrapper divs. Paint rounded gradient borders cleanly using background-clip: padding-box, border-box (or progressive background-clip: border-area).',
  timingSpec: 'Zero extra wrapper DOM',
  interactionHint: 'Toggle border-area vs border-image',
  dos: [
    'Keep the solid inner fill opaque so label contrast never drops.',
    'Include a crisp solid border fallback when gradients are unavailable.',
  ],
  donts: [
    'Do not use border-image on rounded cards; it renders harsh square corners.',
    'Do not put animated gradient borders on every card in a grid.',
  ],
  codeSnippet: `.ring-card {
  border: 2px solid transparent;
  border-radius: 14px;
  background:
    linear-gradient(var(--surface), var(--surface)) padding-box,
    linear-gradient(120deg in oklch, #2563eb, #0ea5e9) border-box;
}`,
  tags: ['borders', 'gradient', 'css', 'radius', 'polish'],
};
