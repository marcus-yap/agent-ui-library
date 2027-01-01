import { MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'blurhash-placeholders',
  title: 'BlurHash placeholders',
  category: 'loading-feedback',
  renderMode: 'canvas',
  origin: 'tiktok',
  summary: 'A tiny color-field canvas paints immediately and crossfades cleanly into the sharp loaded image.',
  whenToUse: 'Photo feeds, hero imagery, and media-heavy cards on slow networks.',
  prompt: 'Render a low-resolution BlurHash color-grid canvas immediately on mount, then crossfade opacity to reveal the sharp image once onLoad fires.',
  timingSpec: '0ms initial field · 380ms sharp crossfade',
  interactionHint: 'Click Reload image',
  dos: [
    'Store the exact aspect ratio alongside the hash string to prevent CLS.',
    'Fade the sharp image over the placeholder rather than swapping instantly.',
  ],
  donts: [
    'Do not leave BlurHash placeholders with mismatched aspect ratios.',
    'Do not decode huge blurs on the main thread inside tight scroll loops.',
  ],
  codeSnippet: `<div className="relative aspect-[16/10] overflow-hidden">
  <canvas ref={blurRef} className="absolute inset-0 w-full h-full" />
  <img onLoad={() => setLoaded(true)} className={loaded ? 'opacity-100' : 'opacity-0'} />
</div>`,
  tags: ['canvas', 'image', 'placeholder', 'perceived-perf'],
  source: MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE,
};
