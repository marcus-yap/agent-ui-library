import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'mobile-snackbar-vs-banner',
  title: 'Snackbar vs. top banner',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Places reversible action feedback in a bottom snackbar while reserving top banners for incoming alerts.',
  whenToUse: 'Mobile notifications where users need to act with their thumb or glance while reading.',
  prompt: 'Use bottom snackbars (above the tab bar and safe area) for action confirmations with Undo/Retry, and top banners (clearing the status bar) only for incoming system/chat alerts.',
  timingSpec: 'Enter: 220ms ease-out · Exit: 130ms ease-in',
  interactionHint: 'Trigger Bottom or Top',
  dos: [
    'Keep snackbar copy to 1 concise line plus optional 1-word action.',
    'Offset bottom snackbars cleanly above floating tab bars.',
  ],
  donts: [
    'Do not cover the primary bottom action button permanently.',
    'Do not put a 3-sentence essay inside a mobile toast.',
  ],
  codeSnippet: `.snackbar { bottom: calc(56px + env(safe-area-inset-bottom)); }
.banner   { top: max(12px, env(safe-area-inset-top)); }`,
  tags: ['mobile', 'android', 'ios', 'toast', 'notification'],
};
