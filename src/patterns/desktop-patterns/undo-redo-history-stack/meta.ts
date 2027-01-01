import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'undo-redo-history-stack',
  title: 'Undo / Redo history stack',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Tracks discrete user edits in a reversible past/present/future stack with live step readout.',
  whenToUse: 'Desktop editors, design tools, kanban boards, and multi-field builders.',
  prompt: 'Maintain an explicit undo/redo history array (past, index, present): push snapshots on commit, clear redo branch on new edit, wire ⌘Z / ⌘⇧Z, and disable buttons accurately at boundaries.',
  timingSpec: '0ms instant state travel',
  interactionHint: 'Toggle cells, click Undo / Redo',
  dos: [
    'Cap history length sensibly (e.g., 50–100 snapshots) to protect memory.',
    'Debounce continuous text typing so Undo reverts whole phrases, not single letters.',
  ],
  donts: [
    'Do not leave Redo enabled after a new edit diverges history.',
    'Do not intercept ⌘Z inside native text inputs.',
  ],
  codeSnippet: `const nextHistory = history.slice(0, index + 1);
nextHistory.push(nextState);
setHistory(nextHistory); setIndex(nextHistory.length - 1);`,
  tags: ['desktop', 'editor', 'undo', 'redo', 'history'],
};
