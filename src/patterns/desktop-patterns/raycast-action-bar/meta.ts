import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'raycast-action-bar',
  title: 'Command bar with action footer',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'A desktop command window pairs filtered results with a persistent bottom footer for primary and secondary actions.',
  whenToUse: 'Launcher palettes, global search modals, and developer power tools.',
  prompt: 'Add a Raycast-style persistent action footer to your command menu showing the primary Enter action on the right and an expandable Actions menu (⌘K) listing secondary commands.',
  timingSpec: '0ms filter · 140ms action popover',
  interactionHint: 'Click Actions footer',
  dos: [
    'Always show the single default Enter action clearly on the bottom right.',
    'Support arrow navigation across both results and the action submenu.',
  ],
  donts: [
    'Do not cram 6 colored buttons into every search result row.',
    'Do not hide the shortcut keycap for secondary actions.',
  ],
  codeSnippet: `<footer className="h-9 px-3 border-t flex items-center justify-between text-[11px]">
  <span>Raycast-style palette</span>
  <div className="flex gap-3"><kbd>↵ Open</kbd><kbd>⌘K Actions</kbd></div>
</footer>`,
  tags: ['desktop', 'raycast', 'command', 'palette', 'keyboard'],
  platforms: ['desktop', 'web'],
  whyItWorks:
    'Separating primary selection (`Enter`) from contextual secondary actions (`⌘K`) keeps every search result row ultra-scannable while exposing dozens of power actions without clutter.',
  realWorldExamples: ['Raycast', 'Linear', 'Alfred', 'Arc Command Bar'],
};
