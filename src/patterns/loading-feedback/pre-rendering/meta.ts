import { MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'pre-rendering',
  title: 'Pre-rendering / Hover prefetch',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Hovering a route or tab prefetches its payload so clicking switches instantaneously.',
  whenToUse: 'Primary navigation tabs, sidebar links, and pagination controls.',
  prompt: 'Trigger data/route prefetching on onPointerEnter and onFocus so clicking navigates at 0ms instead of waiting for a cold fetch.',
  timingSpec: '0ms cached click vs 450ms cold fetch',
  interactionHint: 'Hover tab before clicking',
  touchHint: 'Tap Metrics: the load starts on touch',
  dos: [
    'Prefetch on both hover and keyboard focus.',
    'Deduplicate in-flight requests so repeated hovers cost nothing.',
  ],
  donts: [
    'Do not prefetch heavy destructive endpoints or huge video files.',
    'Do not forget to abort or cache results cleanly.',
  ],
  codeSnippet: `const prefetchCache = new Set<string>();
function prefetchTab(tabId: string) {
  if (prefetchCache.has(tabId)) return;
  if (navigator.connection?.saveData) return;
  prefetchCache.add(tabId);
  void fetch(\`/api/tab/\${encodeURIComponent(tabId)}\`, { priority: 'low' }).catch(() => {
    prefetchCache.delete(tabId);
  });
}
<button
  type="button"
  onPointerEnter={() => prefetchTab(tabId)}
  onFocus={() => prefetchTab(tabId)}
  onClick={() => select(tabId)}
>
  Overview
</button>`,
  tags: ['prefetch', 'performance', 'tabs', 'latency'],
  source: MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE,
};
