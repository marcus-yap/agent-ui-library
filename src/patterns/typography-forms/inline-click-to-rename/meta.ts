import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'inline-click-to-rename',
  title: 'Inline click-to-rename',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Clicking a document title swaps directly into an identically styled input — Enter saves, Escape reverts.',
  whenToUse: 'Projects, documents, folders, playlists, and workspace headers (Notion / Linear style).',
  prompt: 'Implement inline click-to-rename: render heading and input with identical font size/weight/padding so zero layout shift occurs; auto-select text on click, commit on Enter/blur, revert on Escape.',
  timingSpec: '0ms seamless swap',
  interactionHint: 'Click title to rename',
  dos: [
    'Reject blank whitespace-only names by reverting safely to the prior title.',
    'Show a subtle hover background tint so users discover editability.',
  ],
  donts: [
    'Do not shift adjacent icons vertically when switching into edit mode.',
    'Do not open a heavy modal dialog just to rename one short title.',
  ],
  codeSnippet: `function commit() {
  const clean = draft.trim();
  if (clean) setTitle(clean);
  else setDraft(title);
  setEditing(false);
}
<input
  value={draft}
  onChange={(e) => setDraft(e.target.value)}
  onBlur={commit}
  onKeyDown={(e) => {
    if (e.key === 'Enter') commit();
    if (e.key === 'Escape') { setDraft(title); setEditing(false); }
  }}
  className="font-semibold text-inherit bg-transparent outline-none ring-2 ring-blue-500 rounded px-1 -mx-1"
/>`,
  tags: ['forms', 'inline', 'rename', 'notion', 'linear'],
};
