import { CHARLES_UNEMPLOYED_10_HIGH_CRAFT_UI_EFFECTS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'create-menu-morph',
  title: 'Create menu morph',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'A compact + Create pill smoothly morphs its own surface dimensions and border radius into a multi-item creation card instead of spawning a detached popup.',
  whenToUse: 'Workspace headers, document toolbars, kanban boards, and desktop sidebars with primary creation actions.',
  prompt: 'Build a Create menu morph button: morph one shared container between a compact "+ Create" pill (104x34px, border-radius: 9999px) and an expanded action card (216x132px, border-radius: 16px) listing Document, Spreadsheet, Board, and Folder. Transition width, height, border-radius, background-color, and box-shadow over 240ms cubic-bezier(0.22, 1, 0.36, 1) without transition-all. Rotate the + icon 45deg into a close icon, stagger rows in slightly, close on Escape or item selection, restore focus to the trigger button, and disable transitions under prefers-reduced-motion: reduce.',
  timingSpec: '240ms cubic-bezier(0.22, 1, 0.36, 1) · shared surface',
  interactionHint: 'Click + Create · compare Pop',
  dos: [
    'Rotate the same + icon 45deg into close (×) so the trigger remains spatially anchored.',
    'Close cleanly on Escape or item click and restore keyboard focus back to the trigger.',
  ],
  donts: [
    'Do not use transition-all or bounce excessively when opening everyday creation menus.',
    'Do not let overflowing labels clip visibly during the height expansion.',
  ],
  codeSnippet: `.create-surface {
  width: 104px; height: 34px; border-radius: 9999px; overflow: hidden;
  transition: width 240ms cubic-bezier(0.22,1,0.36,1), height 240ms cubic-bezier(0.22,1,0.36,1),
    border-radius 240ms cubic-bezier(0.22,1,0.36,1), background-color 200ms ease, box-shadow 200ms ease;
}
.create-surface[data-open="true"] { width: 216px; height: 132px; border-radius: 16px; }
@media (prefers-reduced-motion: reduce) { .create-surface { transition: none; } }`,
  tags: ['menu', 'morph', 'create', 'popover', 'dropdown', 'button', 'surface'],
  source: CHARLES_UNEMPLOYED_10_HIGH_CRAFT_UI_EFFECTS,
};
