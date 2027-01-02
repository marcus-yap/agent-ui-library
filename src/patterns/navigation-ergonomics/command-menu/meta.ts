import { MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'command-menu',
  title: 'Command menu (⌘K)',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'A fast keyboard-driven palette filters actions and jumps anywhere without leaving the home row.',
  whenToUse: 'Apps with 15+ routes, actions, or searchable entities.',
  prompt: 'Build a keyboard-first ⌘K command menu: auto-focus search input, filter items instantaneously, support ArrowUp/ArrowDown/Enter/Esc, and show right-aligned shortcut hints.',
  timingSpec: '180ms enter · 0ms instant filter',
  interactionHint: 'Type or use ↑ ↓ keys',
  touchHint: 'Type, then tap a result',
  dos: [
    'Return focus to the previous trigger element when closed.',
    'Highlight the first matching result automatically.',
  ],
  donts: [
    'Do not hide the only way to navigate inside ⌘K without visible links.',
    'Do not add network lag before showing local route commands.',
  ],
  codeSnippet: `useEffect(() => {
  const onKey = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault(); setOpen(o => !o);
    }
  };
  window.addEventListener('keydown', onKey);
  return () => window.removeEventListener('keydown', onKey);
}, []);`,
  tags: ['command', 'keyboard', 'search', 'palette'],
  source: MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE,
};
