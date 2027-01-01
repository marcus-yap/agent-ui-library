import { CHARLES_UNEMPLOYED_PULL_TO_REFRESH_ORIGIN } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'pull-to-refresh-spring',
  title: 'Pull-to-refresh spring',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Pulling a feed down past the threshold fills a progress ring, refreshes items, and springs cleanly back.',
  whenToUse: 'Mobile inboxes, social feeds, weather apps, and live status lists.',
  prompt: 'Implement pull-to-refresh: track downward drag at scrollTop === 0 with 0.5x resistance, rotate/fill a circular arc toward 52px threshold, show a spinner while refreshing, then collapse smoothly.',
  timingSpec: '52px trigger threshold · 280ms settle',
  interactionHint: 'Pull down · compare Instant',
  dos: [
    'Pair threshold crossing with a crisp visual tick (and haptic impact on native iOS/Android).',
    'Keep a quiet Refresh button or auto-refresh fallback for desktop/keyboard users.',
  ],
  donts: [
    'Do not trigger refresh from accidental 12px micro-swipes.',
    'Do not wipe existing rows while refreshing; update them in place.',
  ],
  codeSnippet: `const progress = Math.min(1, Math.max(0, pull / 52));
arc.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - progress));`,
  swiftUiSnippet: `List(items) { item in
  ItemRow(item: item)
}
.refreshable {
  await store.reload()
}
.sensoryFeedback(.impact(weight: .light), trigger: store.lastRefreshedAt)`,
  tags: ['ios', 'android', 'refresh', 'gesture', 'mobile'],
  source: CHARLES_UNEMPLOYED_PULL_TO_REFRESH_ORIGIN,
  platforms: ['mobile'],
  whyItWorks:
    'First popularized by Loren Brichter in Tweetie, pull-to-refresh turns an instinctive overscroll tug into an intuitive command — hiding refresh chrome when unneeded while keeping it reachable with one thumb.',
  realWorldExamples: ['Tweetie (origin)', 'Apple Mail', 'GitHub Mobile', 'Spotify'],
};
