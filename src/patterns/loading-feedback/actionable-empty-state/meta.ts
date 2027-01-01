import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'actionable-empty-state',
  title: 'Actionable empty state',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'curated',
  summary: 'An empty screen states what belongs there in one clear line and offers a single primary action.',
  whenToUse: 'Empty search results, fresh workspaces, and cleared notification feeds.',
  prompt: 'Design an actionable empty state with a quiet icon, one concise ASD-STE100 sentence explaining the state, and a single primary CTA to fix it.',
  timingSpec: 'Static layout · crisp hierarchy',
  interactionHint: 'Toggle Clear / Populate',
  dos: [
    'Offer a direct fix ("Clear filter" or "Create project").',
    'Keep tone calm, concise, and helpful.',
  ],
  donts: [
    'Do not leave a blank white box with "No data."',
    'Do not add bloated marketing cartoons or fake AI tips.',
  ],
  codeSnippet: `<div className="text-center py-8">
  <p className="font-medium">No saved prompts</p>
  <p className="text-sm text-zinc-500 mt-1">Save a prompt to reuse it across agents.</p>
  <button className="mt-3">Create prompt</button>
</div>`,
  tags: ['empty-state', 'ux', 'copy', 'clarity'],
};
