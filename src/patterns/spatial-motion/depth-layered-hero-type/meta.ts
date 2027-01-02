import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'depth-layered-hero-type',
  title: '3-layer depth hero typography',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Sandwiches oversized display lettering (-4% tracking) between a scenic background and a foreground ridge cutout for editorial depth.',
  whenToUse: 'Flagship landing heroes, travel/outdoor showcases, and editorial launches with crisp photography.',
  prompt: 'Build a 3-layer depth hero: Layer 1 scenic backdrop, Layer 2 oversized display wordmark with -0.04em tracking across the upper sky, and Layer 3 sky-removed foreground silhouette overlapping the lower half of the letters.',
  timingSpec: 'Subtle pointer parallax · compositor transform only',
  interactionHint: 'Hover & toggle depth',
  touchHint: 'Slide across the picture',
  dos: [
    'Eyedropper 1 accent color from the hero photo for the single primary CTA.',
    'Keep headline contrast high against the quiet sky zone behind it.',
  ],
  donts: [
    'Do not hide key body copy behind foreground cutouts.',
    'Do not stack noisy blurred pills over the wordmark.',
  ],
  codeSnippet: `.hero { position: relative; overflow: hidden; }
.hero-wordmark { position: relative; z-index: 10; letter-spacing: -0.04em; }
.hero-foreground { position: absolute; inset: 0; z-index: 20; pointer-events: none; }`,
  tags: ['hero', 'parallax', 'typography', 'depth', 'landing'],
  platforms: ['web', 'desktop'],
  useCases: ['landing-page'],
  whyItWorks:
    'Sandwiching tight display lettering (-4% tracking) between background sky and foreground ridge silhouette produces editorial magazine depth using pure CSS stacking instead of heavy WebGL.',
  realWorldExamples: ['Editorial travel launches', 'Apple Watch Ultra hero', 'Swiss alpine guides'],
};
