import { CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slop-excessive-italics',
  title: 'Typography noise (italics, caps & kerning)',
  category: 'anti-patterns',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Mixing forced italics, wide-tracked ALL CAPS subtitles, and crushed negative kerning (-0.08em) breaks reading rhythm.',
  whenToUse: 'Use sentence case, upright headings, and gentle tracking (-0.02em max on display titles).',
  prompt: 'Remove decorative italics from headings, convert ALL CAPS wide-tracked subtitles to sentence case, set body tracking to 0em, and cap display headline tracking at -0.02em.',
  timingSpec: 'Anti-pattern · toggle Slop / Crafted',
  interactionHint: 'Toggle Slop vs Crafted',
  dos: ['Use font-weight (500-600), size, and sentence case for crisp hierarchy.'],
  donts: ['Do not alternate upright/italic words, track uppercase subtitles wide, or crush kerning below -0.03em.'],
  codeSnippet: `/* Crafted typography defaults */
.headline { font-style: normal; letter-spacing: -0.02em; }
.subtitle { text-transform: none; letter-spacing: 0; }`,
  tags: ['anti-pattern', 'slop', 'typography', 'italics', 'uppercase', 'tracking'],
  source: CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS,
};
