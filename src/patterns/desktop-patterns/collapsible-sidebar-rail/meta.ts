import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'collapsible-sidebar-rail',
  title: 'Collapsible sidebar & hover-peek',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Collapsing the sidebar maximizes canvas width while hovering the left edge peeks navigation temporarily.',
  whenToUse: 'Focused document editors, browsers (Arc), Linear, and analytics workbenches.',
  prompt: 'Allow collapsing the desktop sidebar smoothly; while collapsed, hovering a 12px left edge trigger floats the sidebar over content as a crisp shadow drawer without shifting the main layout.',
  timingSpec: '220ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Collapse, then hover left edge',
  touchHint: 'Swipe right to peek',
  dos: [
    'Keep a clear toggle button + shortcut hint (e.g., ⌘\\) visible.',
    'Use overlay positioning during hover-peek so content never reflows.',
  ],
  donts: [
    'Do not shift the whole document layout sideways every time the pointer grazes the left edge.',
    'Do not hide the reopen button from touch/keyboard users.',
  ],
  codeSnippet: `.workspace[data-collapsed="true"] { grid-template-columns: 0px minmax(0, 1fr); }
.sidebar-peek {
  position: fixed; inset: 0 auto 0 0; width: 240px;
  transform: translateX(-100%);
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
  box-shadow: 12px 0 32px -12px rgba(0, 0, 0, 0.25);
}
.sidebar-peek[data-open="true"] { transform: translateX(0); }
@media (prefers-reduced-motion: reduce) { .sidebar-peek { transition-duration: 0.01ms; } }`,
  tags: ['desktop', 'sidebar', 'arc', 'navigation', 'layout'],
};
