import { CHARLES_UNEMPLOYED_10_PREMIUM_UI_ANIMATIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'rim-glow-button',
  title: 'Rim glow button',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'A rotating conic gradient traces a crisp luminous highlight around the button border.',
  whenToUse: 'Single flagship upgrade actions ("Get Pro") or active AI prompt triggers.',
  prompt: 'Add a subtle rim-glow border to this pill button using an oversized rotating conic-gradient pseudo-element masked inside a 1.5px border padding.',
  timingSpec: '2.8s linear infinite rotation (pause on reduced-motion)',
  interactionHint: 'Watch the rim',
  dos: [
    'Limit rim glow to one primary action per viewport.',
    'Use a crisp opaque inner surface so label contrast stays high.',
  ],
  donts: [
    'Do not add wide fuzzy neon drop-shadows across every card.',
    'Do not use rapid strobe rotation under 1.5s.',
  ],
  codeSnippet: `.rim-wrap { position: relative; padding: 1.5px; border-radius: 9999px; overflow: hidden; }
.rim-spin {
  position: absolute; inset: -100%;
  background: conic-gradient(from 0deg, transparent 55%, #3b82f6 78%, #60a5fa 92%, transparent);
  animation: spin 2.8s linear infinite;
}
@media (prefers-reduced-motion: reduce) { .rim-spin { animation: none; } }`,
  tags: ['button', 'glow', 'border', 'conic-gradient'],
  source: CHARLES_UNEMPLOYED_10_PREMIUM_UI_ANIMATIONS,
};
