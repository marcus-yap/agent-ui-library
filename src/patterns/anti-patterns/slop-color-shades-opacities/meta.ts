import { CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slop-color-shades-opacities',
  title: 'Muddy color shades & opacities',
  category: 'anti-patterns',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Mixing five competing translucent accent tints creates low contrast and amateur color harmony.',
  whenToUse: 'Stick to one disciplined neutral ramp and a single intentional accent.',
  prompt: 'Simplify the palette to one clean neutral scale plus one primary accent color. Remove random pastel alpha tints on cards and icons.',
  timingSpec: 'Anti-pattern · toggle Slop / Crafted',
  interactionHint: 'Toggle Slop vs Crafted',
  dos: ['Check text contrast ratios >= 4.5:1 for normal copy.'],
  donts: ['Do not assign blue, teal, amber, pink, and purple to sibling feature items.'],
  codeSnippet: `:root {
  --bg: #f7f7f9;
  --surface: #ffffff;
  --ink: #1d1d1f;
  --ink-muted: #63636c;
  --accent: #0071e3; /* 1 focused accent */
}`,
  tags: ['anti-pattern', 'slop', 'color', 'contrast'],
  source: CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS,
};
