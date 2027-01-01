import { MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'stale-while-revalidate',
  title: 'Stale-while-revalidate',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Displays cached data instantly at 0ms while refreshing silently in the background.',
  whenToUse: 'Dashboards, account stats, feeds, and recently viewed pages.',
  prompt: 'Follow stale-while-revalidate: render cached data immediately with no blank loading screen, fetch fresh data in the background, and update numbers smoothly on arrival.',
  timingSpec: '0ms cached render · background refresh pill',
  interactionHint: 'Click Refresh',
  dos: [
    'Show a subtle "Updating..." pill without wiping the visible table.',
    'Keep tabular numbers aligned when values refresh.',
  ],
  donts: [
    'Do not flash a full-page skeleton every time a user refocuses the tab.',
    'Do not hide timestamps on critical real-time prices.',
  ],
  codeSnippet: `// Render cache immediately, refresh asynchronously
const [data, setData] = useState(() => readCache(key));
const refresh = async () => { setRefreshing(true); setData(await fetchFresh()); setRefreshing(false); };`,
  tags: ['cache', 'swr', 'performance', 'data'],
  source: MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE,
};
