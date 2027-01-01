import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'spring-vs-easing-curves',
  title: 'Spring vs. easing curves',
  category: 'spatial-motion',
  renderMode: 'canvas',
  origin: 'curated',
  summary: 'Interactive canvas curve plotter comparing linear, ease-out, spring overshoot, and ease-in-out across Slide, Pop, and Drawer previews.',
  whenToUse: 'Selecting the right motion curve before implementing a new component.',
  prompt: 'Use ease-out (cubic-bezier(0.16, 1, 0.3, 1)) for entrances and state changes, ease-in for exits, spring overshoot sparingly for tactile controls, and reserve linear for spinners/progress.',
  timingSpec: '720ms canvas curve plot',
  interactionHint: 'Pick curve or scenario',
  dos: [
    'Default to ease-out for almost every UI movement.',
    'Use linear only for constant-rate spinners, timers, or color cycles.',
  ],
  donts: [
    'Do not animate modals or drawers with linear timing.',
    'Do not use bouncy springs on serious financial alerts.',
  ],
  codeSnippet: `:root {
  --ease-linear: linear;                        /* spinners, timers, progress */
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);    /* entrances, state changes */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);        /* exits (~40% faster) */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1); /* tactile toggles only */
}
@media (prefers-reduced-motion: reduce) {
  :root { --ease-out: linear; --ease-spring: linear; }
}`,
  tags: ['easing', 'spring', 'linear', 'playbook'],
};
