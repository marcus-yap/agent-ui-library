import { CHARLES_UNEMPLOYED_10_HIGH_CRAFT_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'genie-effect',
  title: 'Genie effect',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'A window or note panel compresses and pulls straight into its corner dock icon.',
  whenToUse: 'Minimizing floating tools, chat widgets, and picture-in-picture panels.',
  prompt: 'Animate this panel with a genie-style minimize transition anchored at transform-origin: bottom right, scaling down with subtle skew toward its dock icon.',
  timingSpec: '320ms · cubic-bezier(0.4, 0, 0.2, 1)',
  interactionHint: 'Click Minimize / Dock icon',
  dos: [
    'Anchor transform-origin exactly to the dock button location.',
    'Keep the dock icon highlighted so the user knows where the panel went.',
  ],
  donts: [
    'Do not shrink to the viewport center when the trigger is in a corner.',
    'Do not run long multi-second distortion warps.',
  ],
  codeSnippet: `.panel {
  transform-origin: bottom right;
  transition: transform 320ms cubic-bezier(0.4, 0, 0.2, 1), opacity 240ms ease;
}
.panel.minimized { transform: translate(24px, 24px) scale(0.12) skewX(-18deg); opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .panel { transition: opacity 140ms ease; }
  .panel.minimized { transform: none; }
}`,
  tags: ['minimize', 'dock', 'window', 'origin'],
  source: CHARLES_UNEMPLOYED_10_HIGH_CRAFT_TRANSITIONS,
};
