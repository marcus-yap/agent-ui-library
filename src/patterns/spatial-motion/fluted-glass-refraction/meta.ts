import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'fluted-glass-refraction',
  title: 'Fluted / reeded glass lens layering',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Places vertical ribbed refraction strips over rich color art while keeping headline typography cleanly above the glass so letters stay razor-sharp.',
  whenToUse: 'Editorial covers, hero visual frames, and restrained showcase banners.',
  prompt: 'Build a fluted/reeded glass visual panel using repeating linear-gradient vertical ribs + backdrop-filter blur behind the text layer, placing headlines cleanly on top so copy remains sharp.',
  timingSpec: 'Static compositor ribs + crisp top type',
  interactionHint: 'Toggle Type above vs below',
  dos: [
    'Always layer text above the fluted glass ribs, never blurred behind them.',
    'Keep ribbed refraction subtle and confined to one focal frame.',
  ],
  donts: [
    'Do not put dense body paragraphs or form controls behind ribbed glass.',
    'Do not blur navigation links underneath translucent lens strips.',
  ],
  codeSnippet: `.fluted-ribs {
  background: repeating-linear-gradient(
    90deg,
    rgba(255,255,255,0.22) 0px,
    rgba(255,255,255,0.03) 6px,
    rgba(0,0,0,0.12) 12px
  );
  backdrop-filter: blur(8px);
}`,
  tags: ['glass', 'optical', 'hero', 'editorial', 'landing'],
  platforms: ['web', 'desktop'],
  whyItWorks:
    'Vertical refraction strips add editorial materiality over rich gradients or photography while keeping headlines cleanly unblurred on top.',
  realWorldExamples: ['Editorial covers', 'Apple material showcases', 'Studio launches'],
};
