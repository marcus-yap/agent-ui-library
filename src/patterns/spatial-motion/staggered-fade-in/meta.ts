import { CHARLES_UNEMPLOYED_10_PREMIUM_UI_ANIMATIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'staggered-fade-in',
  title: 'Staggered fade-in',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Reveals headline words or sibling list items sequentially with tight 30–55ms steps (capped at 300ms total).',
  whenToUse: 'Short hero headlines, dropdown groups, radial menus, and compact card reveals.',
  prompt: 'Stagger sibling items or headline words with transition-delay: calc(var(--i) * 40ms) (30-50ms step, capped around 300ms total). Combine opacity 0->1, translateY(6px->0), and optional blur(4px->0) on short headings; disable blur and offsets under prefers-reduced-motion.',
  timingSpec: '220-360ms each · 30-55ms step (cap 300ms)',
  interactionHint: 'Toggle Headline / List & replay',
  dos: [
    'Keep stagger steps tight (30-50ms) and cap total sequence wait at ~300ms.',
    'Reserve blur-fade reveals for short phrases under 16 words.',
  ],
  donts: [
    'Do not stagger 40 rows by 80ms (3+ seconds wait).',
    'Do not leave text invisible if JS fails to run.',
  ],
  codeSnippet: `.stagger-item {
  transition: opacity 280ms ease-out, transform 280ms cubic-bezier(0.22, 1, 0.36, 1), filter 280ms ease-out;
  transition-delay: calc(min(var(--i), 6) * 45ms);
}
.is-hidden .stagger-item { opacity: 0; transform: translateY(6px); filter: blur(4px); }
@media (prefers-reduced-motion: reduce) {
  .stagger-item { transition-delay: 0ms; filter: none; transform: none; }
}`,
  tags: ['stagger', 'text', 'list', 'menu', 'blur', 'reveal'],
  source: CHARLES_UNEMPLOYED_10_PREMIUM_UI_ANIMATIONS,
};
