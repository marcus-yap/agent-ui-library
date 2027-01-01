import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'url-synced-filter-state',
  title: 'URL-synced filter state',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Mirrors active tabs, search queries, and sort options into URL query params so reload and sharing keep the exact view.',
  whenToUse: 'Directories, dashboards, documentation search, tables, and multi-tab settings.',
  prompt: 'Store shareable filter, tab, and sort state inside URL search params (URLSearchParams / history.replaceState) so copying the URL or refreshing restores the identical view.',
  timingSpec: '0ms replaceState · zero scroll jump',
  interactionHint: 'Toggle filters & inspect URL',
  dos: [
    'Use replaceState for keystrokes so browser Back does not step through every letter.',
    'Omit default values to keep shared URLs short and clean.',
  ],
  donts: [
    'Do not keep critical list filters exclusively inside ephemeral React useState.',
    'Do not push a new history entry on every search character.',
  ],
  codeSnippet: `const params = new URLSearchParams(window.location.search);
if (filter === 'all') params.delete('status');
else params.set('status', filter);
history.replaceState(null, '', \`?\${params.toString()}\`);`,
  tags: ['url', 'state', 'vercel', 'navigation', 'sharing'],
  platforms: ['web', 'desktop'],
  useCases: ['saas-dashboard', 'ai-app', 'desktop-tool'],
  whyItWorks:
    'Treating the URL as source of truth makes every filtered view bookmarkable, reload-safe, and shareable in Slack or GitHub issues without copying step-by-step instructions.',
  realWorldExamples: ['GitHub Issues', 'Linear Views', 'Vercel Logs', 'nuqs'],
};
