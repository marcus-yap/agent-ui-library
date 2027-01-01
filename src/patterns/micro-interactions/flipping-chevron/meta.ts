import { CHARLES_UNEMPLOYED_10_INSANE_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'flipping-chevron',
  title: 'Flipping chevron',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'A disclosure chevron flips 180 degrees smoothly in lockstep with its collapsible panel.',
  whenToUse: 'Accordions, settings groups, FAQ items, and expandable sidebars.',
  prompt: 'Add a flipping chevron disclosure: rotate the chevron 180deg over 220ms ease-out while expanding the panel using grid-template-rows 0fr to 1fr.',
  timingSpec: '220ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Click row',
  dos: [
    'Use CSS grid-template-rows (0fr -> 1fr) for jitter-free height expansion.',
    'Sync chevron rotation duration with the panel height animation.',
  ],
  donts: [
    'Do not animate max-height: 9999px; it distorts easing timing.',
    'Do not leave the inner content mounted in tab order when collapsed.',
  ],
  codeSnippet: `.panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 220ms ease-out; }
.panel[data-open="true"] { grid-template-rows: 1fr; }
.panel-inner { overflow: hidden; }
.chevron { transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1); }
.chevron[data-open="true"] { transform: rotate(180deg); }
@media (prefers-reduced-motion: reduce) {
  .panel, .chevron { transition-duration: 0.01ms; }
}`,
  tags: ['accordion', 'chevron', 'disclosure', 'height'],
  source: CHARLES_UNEMPLOYED_10_INSANE_TRANSITIONS,
};
