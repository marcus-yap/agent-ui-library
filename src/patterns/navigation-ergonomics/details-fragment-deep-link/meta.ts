import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'details-fragment-deep-link',
  title: 'Native <details> fragment deep-link',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Links directly to an id placed inside a collapsed <details> panel so native browser navigation opens the accordion without JS glue.',
  whenToUse: 'FAQs, help docs, policy disclosures, and settings pages with shareable answers.',
  prompt: 'Put stable fragment id attributes on content INSIDE <details> elements (not on <details> itself) so clicking href="#answer-id" expands the closed disclosure natively.',
  timingSpec: 'Zero JS hashchange listener',
  interactionHint: 'Click Jump to refund link',
  dos: [
    'Place the target id on the inner paragraph or heading inside <details>.',
    'Keep collapsed answer DOM present so search-in-page and fragment links work.',
  ],
  donts: [
    'Do not lazy-mount FAQ text on click if users expect deep links to work.',
    'Do not write brittle manual hashchange listeners where native <details> suffices.',
  ],
  codeSnippet: `<a href="#refund-answer">Jump to refund policy</a>
<details>
  <summary>Refund policy</summary>
  <p id="refund-answer">Full refund within 30 days.</p>
</details>`,
  tags: ['accordion', 'html', 'deep-link', 'accessibility', 'navigation'],
};
