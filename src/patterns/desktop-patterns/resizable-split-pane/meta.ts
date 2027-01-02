import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'resizable-split-pane',
  title: 'Resizable split pane',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'A draggable vertical divider resizes neighboring panes smoothly with min/max clamps and double-click reset.',
  whenToUse: 'IDEs, email clients, documentation split views, and inspector sidebars.',
  prompt: 'Build a resizable split pane: track pointer drag on a 1px divider with an expanded 10px hit area, clamp width between 25% and 75%, highlight on hover, and reset to 50% on double-click.',
  timingSpec: '0ms drag tracking · 120ms rail highlight',
  interactionHint: 'Drag divider (2× click resets)',
  touchHint: 'Drag the divider',
  dos: [
    'Give the thin visual divider a wider invisible hit rail (8–12px).',
    'Persist user-preferred split sizes in localStorage.',
  ],
  donts: [
    'Do not let users collapse a pane to 0px accidentally without a restore toggle.',
    'Do not highlight text in sibling panes while dragging the divider.',
  ],
  codeSnippet: `const pct = Math.max(25, Math.min(75, ((e.clientX - rect.left) / rect.width) * 100));
leftPane.style.width = \`\${pct}%\`;`,
  tags: ['desktop', 'layout', 'split-pane', 'resize', 'ide'],
};
