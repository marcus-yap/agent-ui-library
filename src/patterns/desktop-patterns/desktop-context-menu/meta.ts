import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'desktop-context-menu',
  title: 'Right-click context menu',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Right-clicking opens a pointer-anchored menu with keyboard shortcuts, separators, and edge clamping.',
  whenToUse: 'Desktop web apps, canvases, file trees, code editors, and data tables.',
  prompt: 'Implement a custom context menu on onContextMenu: preventDefault, anchor cleanly inside container bounds so it never clips off-screen, include hairline separators + shortcut hints, and close on Esc or outside click.',
  timingSpec: 'Enter: 140ms ease-out · Exit: 90ms ease-in',
  interactionHint: 'Right-click (or click trigger)',
  touchHint: 'Hold your finger on the box',
  dos: [
    'Clamp X/Y so the menu flips neatly near right or bottom edges.',
    'Keep destructive options separated at the bottom.',
  ],
  donts: [
    'Do not hijack right-click inside ordinary text inputs or links where Copy/Paste is expected.',
    'Do not omit keyboard Shift+F10 or visible menu button alternatives.',
  ],
  codeSnippet: `const x = Math.min(container.width - menuW - 8, localX);
const y = Math.min(container.height - menuH - 8, localY);`,
  tags: ['desktop', 'macos', 'windows', 'menu', 'right-click'],
};
