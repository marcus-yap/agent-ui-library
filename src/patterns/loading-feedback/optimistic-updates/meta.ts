import { MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'optimistic-updates',
  title: 'Optimistic updates',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'UI updates immediately at 0ms on click while the network request completes in the background.',
  whenToUse: 'Likes, bookmarks, status toggles, quick comments, and todo checks.',
  prompt: 'Implement optimistic UI: update local state immediately on user click, send the async request in parallel, show a subtle sync indicator, and reconcile on response.',
  timingSpec: '0ms UI update · ~600ms background sync',
  interactionHint: 'Toggle mode & click Like',
  dos: [
    'Keep a quiet non-blocking sync indicator if helpful.',
    'Always handle failure rollback gracefully.',
  ],
  donts: [
    'Do not block likes or toggles behind a 600ms server spinner.',
    'Do not use optimistic success for irreversible payments without confirmation.',
  ],
  codeSnippet: `const next = !liked;
setLiked(next);
setSyncing(true);
try { await api.setLike(next); }
catch { setLiked(!next); }
finally { setSyncing(false); }`,
  tags: ['optimistic', 'latency', 'performance', 'state'],
  source: MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE,
};
