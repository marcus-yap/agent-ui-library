import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'alignment-line-reduction',
  title: 'Alignment-line reduction',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Snaps icons, titles, subtitles, and badges onto 3 shared vertical rails instead of 6 scattered offsets so sidebars read calmly.',
  whenToUse: 'Sidebars, settings pages, dropdown panels, and dense toolbars that feel noisy despite being aligned.',
  prompt: 'Count the distinct vertical alignment rails in this sidebar or settings screen and snap icons, headings, body copy, and trailing badges onto at most 3 shared rails without deleting any content.',
  timingSpec: 'Static grid · 6 rails → 3 shared rails',
  interactionHint: 'Toggle 6 rails vs 3 rails',
  dos: [
    'Share identical left padding tokens across section headers and list rows.',
    'Align trailing badges and counters flush to one consistent right rail.',
  ],
  donts: [
    'Do not indent subtitles slightly differently from their section titles.',
    'Do not add extra divider lines to compensate for messy horizontal alignment.',
  ],
  codeSnippet: `/* Snap icons, labels, and badges to 3 shared rails */
.nav-row {
  display: grid;
  grid-template-columns: 20px 1fr auto;
  gap: 10px;
  align-items: center;
}`,
  tags: ['sidebar', 'alignment', 'grid', 'hierarchy', 'layout'],
  platforms: ['web', 'desktop', 'mobile'],
  useCases: ['saas-dashboard', 'desktop-tool', 'design-audit'],
  whyItWorks:
    'Scattered horizontal indents create subtle visual static even when every element looks individually neat. Snapping existing icons, text, and counters onto 3 shared rails restores calm scanning without deleting content.',
  realWorldExamples: ['Linear Sidebar', 'Raycast Settings', 'macOS System Settings'],
};
