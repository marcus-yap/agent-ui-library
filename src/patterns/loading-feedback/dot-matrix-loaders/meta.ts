import { CHARLES_UNEMPLOYED_10_PREMIUM_UI_ANIMATIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'dot-matrix-loaders',
  title: 'Dot matrix loaders',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'One compact 4x4 grid of dots powers four distinct spinners (wave, pulse, spiral, corners).',
  whenToUse: 'Inline status badges, CLI-style AI widgets, and minimal toolbar spinners.',
  prompt: 'Build a 4x4 dot-matrix loader component that accepts a pattern prop (wave, pulse, spiral, corners) using staggered animation-delay on opacity and scale.',
  timingSpec: '1.1s ease-in-out infinite',
  interactionHint: 'Switch pattern & tempo',
  dos: [
    'Use identical matrix dimensions so loader swaps never shift layout.',
    'Respect prefers-reduced-motion with a static partial opacity state.',
  ],
  donts: [
    'Do not render huge flashing matrices across the whole screen.',
    'Do not omit an accessible aria-label or status text.',
  ],
  codeSnippet: `<div className="grid grid-cols-4 gap-1" role="status" aria-label="Loading">
  {delays.map((d, i) => <span key={i} style={{ animation: \`dot 1.1s \${d}ms infinite\` }} />)}
</div>`,
  tags: ['loader', 'dots', 'spinner', 'compact'],
  source: CHARLES_UNEMPLOYED_10_PREMIUM_UI_ANIMATIONS,
};
