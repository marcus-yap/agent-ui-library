import { CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slop-dithering',
  title: 'Gratuitous dithering',
  category: 'anti-patterns',
  renderMode: 'canvas',
  origin: 'tiktok',
  summary: 'Slapping harsh Bayer pixel dithering behind text kills sharpness and looks like visual static.',
  whenToUse: 'Use clean tonal gradients or solid surfaces; reserve dithering for intentional retro art.',
  prompt: 'Remove noisy dithering overlays behind UI text and controls. Use crisp solid neutral surfaces or very subtle tonal depth.',
  timingSpec: 'Canvas Bayer pattern vs clean surface',
  interactionHint: 'Toggle Slop vs Crafted',
  dos: ['Keep text backgrounds smooth and high-contrast.'],
  donts: ['Do not overlay pixel-noise dithering across entire dashboards.'],
  codeSnippet: `.surface-clean {
  background-color: var(--surface, #ffffff);
  color: var(--ink, #1d1d1f);
  box-shadow: 0 0 0 1px rgba(17, 17, 19, 0.08);
}`,
  tags: ['anti-pattern', 'slop', 'canvas', 'texture'],
  source: CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS,
};
