import { CHARLES_UNEMPLOYED_10_HIGH_CRAFT_UI_EFFECTS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'border-beam',
  title: 'Border beam',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'A tight single-arc luminous comet orbits a 1.5px prompt-card hairline while AI processing is active, keeping waiting states focused without flooding the interior.',
  whenToUse: 'AI prompt boxes, composer inputs, and active reasoning cards where a full-perimeter glow feels too loud.',
  prompt: 'Add a focused single-arc border beam around a dark AI prompt card while processing: mask a narrow conic-gradient comet inside a 1.5px padding border over a solid inner surface with matching inner border-radius (calc(16px - 1.5px)). Rotate strictly via transform: rotate(), fade out cleanly on idle, and freeze to a calm static hairline under prefers-reduced-motion: reduce.',
  timingSpec: '2.6s linear infinite · 1.5px masked arc',
  interactionHint: 'Toggle active · compare Spinner',
  dos: [
    'Keep the luminous arc tight (15–25% of the circle) so the beam reads as a crisp comet rather than a neon box.',
    'Fade the beam smoothly to opacity 0 once processing finishes so idle cards stay quiet.',
  ],
  donts: [
    'Do not leave border beams orbiting idle inputs or marketing cards permanently.',
    'Do not animate border-color gradients with heavy blur that lowers text contrast inside the card.',
  ],
  codeSnippet: `.beam-card { position: relative; border-radius: 16px; padding: 1.5px; overflow: hidden; }
.beam-arc {
  position: absolute; inset: -100%;
  background: conic-gradient(from 0deg, transparent 0deg 275deg, rgba(255,255,255,0.2) 315deg, #60a5fa 345deg, #ffffff 356deg, transparent 360deg);
  animation: border-beam 2.6s linear infinite;
}
.beam-inner { position: relative; z-index: 1; border-radius: calc(16px - 1.5px); background: #09090b; }
@keyframes border-beam { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .beam-arc { animation: none; opacity: 0.35; } }`,
  tags: ['ai', 'border', 'beam', 'loading', 'prompt', 'processing'],
  source: CHARLES_UNEMPLOYED_10_HIGH_CRAFT_UI_EFFECTS,
};
