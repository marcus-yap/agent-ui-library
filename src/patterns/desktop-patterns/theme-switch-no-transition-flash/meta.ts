import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'theme-switch-no-transition-flash',
  title: 'Instant theme swap (no lag flash)',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Temporarily suppresses CSS transitions during light/dark toggling so cards, headers, and borders flip in one crisp frame.',
  whenToUse: 'Apps with theme toggles where buttons, cards, and borders have different transition durations.',
  prompt: 'When switching between light and dark themes, add a .theme-switching class setting transition: none !important on descendants, toggle .dark, force reflow, and remove the class next frame so every surface flips atomically.',
  timingSpec: '0ms atomic flip (vs mismatched fade lag)',
  interactionHint: 'Toggle Atomic vs Laggy',
  dos: [
    'Use a blocking <head> script to apply the saved theme before first paint.',
    'Re-enable interactive hover transitions immediately on the next animation frame.',
  ],
  donts: [
    'Do not let borders flip in 100ms while backgrounds lag for 500ms.',
    'Do not ship white refresh flashes when a user saved dark mode.',
  ],
  codeSnippet: `.theme-switching * { transition: none !important; }
root.classList.add('theme-switching');
root.classList.toggle('dark');
void document.body.offsetHeight;
root.classList.remove('theme-switching');`,
  tags: ['desktop', 'theme', 'dark-mode', 'css', 'polish'],
};
