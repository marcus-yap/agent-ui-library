import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'never-scale-from-zero',
  title: 'Never scale from 0',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Starts popover and modal entrances at scale(0.93–0.95) with opacity fade instead of popping cartoonishly from scale(0).',
  whenToUse: 'Dropdowns, popovers, tooltips, dialog cards, and command palettes.',
  prompt: 'Never animate entrances from scale(0). Start at scale(0.94) opacity(0) and settle at scale(1) opacity(1) over 180ms ease-out so surfaces feel grounded.',
  timingSpec: '180ms · ease-out (0.94 → 1)',
  interactionHint: 'Toggle open to compare',
  dos: [
    'Start scale between 0.92 and 0.96 paired with opacity 0.',
    'Use transform-origin aligned to the trigger button.',
  ],
  donts: [
    'Do not animate popovers from scale(0); they look inflatable and slow.',
    'Do not add rubbery overshoot to dense utility menus.',
  ],
  codeSnippet: `.popover {
  opacity: 0;
  transform: scale(0.94);
  transition: opacity 160ms ease-out, transform 180ms ease-out;
}
.popover[data-open="true"] { opacity: 1; transform: scale(1); }
@media (prefers-reduced-motion: reduce) {
  .popover { transform: none; transition: opacity 120ms ease; }
}`,
  tags: ['motion', 'emil-kowalski', 'popover', 'scale', 'ease-out'],
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['saas-dashboard', 'landing-page', 'desktop-tool'],
  whyItWorks:
    'Real objects keep volume and emerge subtly rather than expanding from an invisible point. Starting popovers at 0.93–0.95 with opacity matches natural visual inertia and reads crisper at 60fps.',
  realWorldExamples: ['Emil Kowalski / animations.dev', 'Radix UI / Base UI', 'Linear'],
};
