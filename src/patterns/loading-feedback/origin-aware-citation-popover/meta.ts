import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'origin-aware-citation-popover',
  title: 'Origin-aware citation popover',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Expands inline citation details directly from the clicked [1] or [2] badge instead of flashing a detached centered modal.',
  whenToUse: 'AI answers with inline references, footnotes, glossary hints, and diff markers.',
  prompt: 'Anchor citation popovers directly to the clicked inline badge with transform-origin set to the trigger corner (scale 0.94 -> 1 + opacity fade over 170ms ease-out).',
  timingSpec: '170ms ease-out · origin-anchored',
  interactionHint: 'Click [1] or [2]',
  dos: [
    'Close cleanly on Escape or clicking outside the citation popover.',
    'Highlight the active citation badge while its popover is open.',
  ],
  donts: [
    'Do not hijack the full viewport with a modal just to show one footnote.',
    'Do not scale citation popovers from screen center.',
  ],
  codeSnippet: `.citation-pop {
  transform-origin: top left;
  opacity: 0;
  transform: scale(0.95) translateY(-2px);
  transition: opacity 150ms ease-out, transform 170ms cubic-bezier(0.22, 1, 0.36, 1);
}
.citation-pop[data-open="true"] { opacity: 1; transform: scale(1) translateY(0); }
@media (prefers-reduced-motion: reduce) {
  .citation-pop { transform: none; transition: opacity 120ms ease; }
}`,
  tags: ['ai', 'citation', 'popover', 'origin', 'feedback'],
  platforms: ['web', 'desktop'],
  whyItWorks:
    'Anchoring citation details directly to the clicked inline badge keeps reading position intact instead of flashing a detached full-screen dialog.',
  realWorldExamples: ['Perplexity citations', 'Claude artifacts/sources', 'Wikipedia previews'],
};
