import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'oklch-vs-rgb-gradient',
  title: 'OKLCH vs. RGB gradient interpolation',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Interpolates color stops in OKLCH (in oklch) so complementary gradients stay vivid instead of passing through muddy gray.',
  whenToUse: 'Accent strips, brand visuals, status meters, and subtle UI highlights.',
  prompt: 'Specify perceptual OKLCH interpolation (linear-gradient(90deg in oklch, ...)) whenever blending two hues across opposite sides of the color wheel to eliminate dead gray midpoints.',
  timingSpec: 'CSS Color 4 · perceptual midpoint',
  interactionHint: 'Switch color pair',
  dos: [
    'Lower chroma subtly on long UI bars so gradients feel refined.',
    'Always provide an sRGB hex stop fallback automatically handled by modern engines.',
  ],
  donts: [
    'Do not blend pure blue to pure orange in default sRGB without checking the midpoint.',
    'Do not plaster loud rainbows across productivity screens.',
  ],
  codeSnippet: `.grad-vivid {
  /* sRGB fallback for older engines */
  background: linear-gradient(90deg, #2563eb, #f59e0b);
}
@supports (background: linear-gradient(in oklch, red, blue)) {
  .grad-vivid {
    background: linear-gradient(90deg in oklch, #2563eb, #f59e0b);
  }
}`,
  tags: ['oklch', 'color', 'gradient', 'css', 'polish'],
  platforms: ['web', 'mobile', 'desktop'],
  whyItWorks:
    'OKLCH interpolates along perceptual lightness and chroma arcs, keeping complementary hue transitions vivid instead of muddy gray midpoints.',
  realWorldExamples: ['CSS Color 4', 'Tailwind v4 palettes', 'Evil Martians OKLCH'],
};
