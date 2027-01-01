import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'active-press-scale',
  title: 'Active press scale',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Buttons compress slightly to scale(0.97) on pointer-down to simulate real key travel.',
  whenToUse: 'Every primary button, icon button, and interactive chip across an app.',
  prompt: 'Add tactile active press feedback to buttons: apply transform: scale(0.97) on :active with a fast 100ms ease-out transition.',
  timingSpec: '100ms · ease-out',
  interactionHint: 'Press and hold buttons',
  dos: [
    'Keep compression subtle (0.96 to 0.98) so text stays crisp.',
    'Combine with fast color darken on press.',
  ],
  donts: [
    'Do not apply active scale to large full-width reading containers.',
    'Do not use slow transitions above 160ms on pointer-down.',
  ],
  codeSnippet: `.btn {
  transition: transform 100ms ease-out, background-color 140ms ease;
}
.btn:active {
  transform: scale(0.97);
}
@media (prefers-reduced-motion: reduce) {
  .btn:active { transform: none; }
}`,
  tags: ['button', 'tactile', 'press', 'scale'],
};
