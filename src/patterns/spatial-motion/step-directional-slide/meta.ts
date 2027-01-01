import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'step-directional-slide',
  title: 'Directional stepper slide',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Slides multi-step content in from the right on Next and from the left on Back so users keep a clear mental map of progress.',
  whenToUse: 'Onboarding wizards, checkout flows, multi-page forms, and setup dialogs.',
  prompt: 'In multi-step flows, track travel direction (+1 forward, -1 back) and slide incoming content from ±18px with opacity fade over 220ms ease-out instead of a flat crossfade.',
  timingSpec: '220ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Click Back/Next · compare',
  dos: [
    'Pair slide direction with clear step progress readout (1 / 3).',
    'Honor prefers-reduced-motion with a simple opacity fade.',
  ],
  donts: [
    'Do not slide every step leftward even when the user clicks Back.',
    'Do not animate massive 400px slides on small modal cards.',
  ],
  codeSnippet: `.step-pane[data-dir="1"]  { --from-x: 18px; }
.step-pane[data-dir="-1"] { --from-x: -18px; }
.step-pane {
  animation: step-slide 220ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes step-slide {
  from { opacity: 0; transform: translateX(var(--from-x, 18px)); }
  to   { opacity: 1; transform: translateX(0); }
}
@media (prefers-reduced-motion: reduce) {
  .step-pane { --from-x: 0px; animation-duration: 120ms; }
}`,
  tags: ['wizard', 'stepper', 'direction', 'forms', 'mobile'],
};
