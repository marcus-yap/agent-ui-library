import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'reduced-motion-fallback',
  title: 'Reduced-motion fallback',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Replaces large slides and bounces with a gentle opacity crossfade when reduced motion is active.',
  whenToUse: 'Every app that ships movement, parallax, auto-cycling, or scale transitions.',
  prompt: 'Wrap spatial motion inside @media (prefers-reduced-motion: no-preference), and provide instant or subtle opacity-only fallbacks for prefers-reduced-motion: reduce.',
  timingSpec: 'Standard: 320ms slide · Reduced: 140ms fade',
  interactionHint: 'Toggle Reduced motion & Trigger',
  dos: [
    'Preserve state clarity with subtle opacity or border highlights.',
    'Test key transitions with OS reduced-motion enabled.',
  ],
  donts: [
    'Do not turn off helpful focus rings or loading indicators entirely.',
    'Do not keep parallax or spinning decorations running under reduce mode.',
  ],
  codeSnippet: `@media (prefers-reduced-motion: reduce) {
  .animated-panel { transition: opacity 140ms ease !important; transform: none !important; }
}`,
  tags: ['accessibility', 'a11y', 'reduced-motion', 'css'],
};
