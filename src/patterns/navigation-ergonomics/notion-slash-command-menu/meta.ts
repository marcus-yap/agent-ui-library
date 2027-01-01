import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'notion-slash-command-menu',
  title: 'Caret-anchored slash menu (/)',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Opens a filterable inline command popover right beneath the composer when typing /, supporting Arrow Up/Down and Enter insertion.',
  whenToUse: 'Block editors, AI chat composers, note apps, and markdown writing tools.',
  prompt: 'Implement a Notion-style slash command menu: detect "/" followed by filter letters, anchor a compact floating popover directly to the input/caret with transform-origin top-left, support ArrowUp/ArrowDown/Enter/Escape without losing input focus, and replace the "/query" token cleanly when an item is inserted.',
  timingSpec: '140ms ease-out · keyboard-first',
  interactionHint: 'Type / or click trigger',
  dos: [
    'Filter options live as the user types immediately after /.',
    'Close cleanly on Escape, Backspace past /, or outside click.',
  ],
  donts: [
    'Do not steal focus away from the text input while arrowing through suggestions.',
    'Do not trap users when no command matches — offer dismiss on Space or Enter.',
  ],
  codeSnippet: `if (value.includes('/')) {
  const q = value.slice(value.lastIndexOf('/') + 1).toLowerCase();
  setMatches(BLOCKS.filter(b => b.label.toLowerCase().includes(q)));
}`,
  tags: ['notion', 'slash', 'editor', 'command', 'keyboard', 'menu', 'ai'],
};
