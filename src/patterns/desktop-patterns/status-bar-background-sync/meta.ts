import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'status-bar-background-sync',
  title: 'Quiet status bar progress',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'A slim 24px footer bar shows live sync, branch, and background tasks without interrupting active work.',
  whenToUse: 'Desktop IDEs (VS Code), local-first apps, sync clients, and design suites.',
  prompt: 'Place non-blocking background activity inside a compact 24px bottom status bar with subtle spinner + tabular count, opening an activity popover on click.',
  timingSpec: '24px fixed chrome · 150ms popover',
  interactionHint: 'Click status bar',
  dos: [
    'Keep status bar copy short and scannable with tabular numerals.',
    'Reserve modal progress bars exclusively for blocking foreground steps.',
  ],
  donts: [
    'Do not pop annoying toast banners every time background sync runs.',
    'Do not cram multi-line logs directly into the status bar.',
  ],
  codeSnippet: `<footer className="h-6 px-3 border-t text-[10.5px] flex items-center justify-between">
  <span>main · Synced</span><span className="tabular-nums">0 errors</span>
</footer>`,
  tags: ['desktop', 'vscode', 'status-bar', 'sync', 'background'],
};
