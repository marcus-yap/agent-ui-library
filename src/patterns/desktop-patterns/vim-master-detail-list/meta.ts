import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'vim-master-detail-list',
  title: 'Keyboard master-detail (j/k)',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Pressing j/k or ↑/↓ glides down a list while updating the adjacent preview pane at 0ms.',
  whenToUse: 'Email triage, issue trackers (Linear), log viewers, and documentation browsers.',
  prompt: 'Build a keyboard-first master-detail list supporting j/k and ArrowUp/ArrowDown navigation with instant preview pane updates and automatic scroll-into-view on selection.',
  timingSpec: '0ms selection swap',
  interactionHint: 'Click list & press j / k',
  touchHint: 'Tap a row (j and k need a keyboard)',
  dos: [
    'Ignore j/k global shortcuts whenever focus is inside an input or textarea.',
    'Show clear active row contrast independent of mouse hover.',
  ],
  donts: [
    'Do not add fake spinner lag when switching between locally loaded previews.',
    'Do not lose track of the active row when scrolling quickly.',
  ],
  codeSnippet: `if (e.key === 'j' || e.key === 'ArrowDown') setIdx(i => Math.min(items.length - 1, i + 1));
if (e.key === 'k' || e.key === 'ArrowUp') setIdx(i => Math.max(0, i - 1));`,
  tags: ['desktop', 'keyboard', 'linear', 'superhuman', 'list'],
};
