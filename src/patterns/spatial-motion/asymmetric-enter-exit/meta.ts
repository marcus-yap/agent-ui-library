import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'asymmetric-enter-exit',
  title: 'Asymmetric enter/exit timing',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Overlays open with deliberate polish (240ms) and close faster (130ms) so the UI feels nimble.',
  whenToUse: 'Popovers, modals, drawers, tooltips, and menus.',
  prompt: 'Apply asymmetric timing to all overlays: slower ease-out entrances (220-260ms) and ~40% faster ease-in exits (120-150ms).',
  timingSpec: 'Enter: 240ms ease-out · Exit: 130ms ease-in',
  interactionHint: 'Click Toggle popovers',
  dos: [
    'Give exits zero bounce and short duration.',
    'Compare side-by-side when tuning motion tokens.',
  ],
  donts: [
    'Do not leave exits dragging at 350-500ms.',
    'Do not use identical slow cubic-beziers for both open and close.',
  ],
  codeSnippet: `.popover-enter { transition: transform 240ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out; }
.popover-exit  { transition: transform 130ms ease-in, opacity 110ms ease-in; }
@media (prefers-reduced-motion: reduce) {
  .popover-enter, .popover-exit { transition: opacity 120ms ease; transform: none; }
}`,
  tags: ['timing', 'easing', 'popover', 'asymmetric'],
};
