import { MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'skeleton-loaders',
  title: 'Skeleton loaders',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Content-shaped shimmer blocks reserve exact layout geometry until real data arrives.',
  whenToUse: 'Profile cards, feeds, tables, and initial dashboard loads.',
  prompt: 'Replace generic spinners with layout-matching skeleton loaders using subtle shimmer bars that crossfade into real content with zero CLS.',
  timingSpec: '1.4s shimmer · 180ms content fade',
  interactionHint: 'Compare Skeleton vs Spinner',
  dos: [
    'Match avatar, heading, and paragraph heights closely to prevent layout shift.',
    'Keep shimmer contrast soft (12-24% neutral alpha).',
  ],
  donts: [
    'Do not show skeletons for cached instant local transitions.',
    'Do not animate high-contrast neon gradients across skeletons.',
  ],
  codeSnippet: `.skeleton {
  background: linear-gradient(90deg, rgba(113,113,122,.12) 25%, rgba(113,113,122,.24) 50%, rgba(113,113,122,.12) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s ease-in-out infinite;
}`,
  tags: ['loading', 'skeleton', 'cls', 'shimmer'],
  source: MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE,
};
