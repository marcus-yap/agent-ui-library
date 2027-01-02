import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'container-query-card',
  title: 'Card that adapts to its container',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'One card changes its layout by the space it is given, not by the screen. It works in a sidebar, a grid, or a full page.',
  whenToUse: 'Cards, list items, and widgets that appear in columns of different widths on the same page.',
  prompt: 'Build one card component that reflows by the width of its own container. Use CSS container queries, not media queries and not JavaScript. Wrap the card in an element with container-type: inline-size, because an element cannot query its own size. Write the narrow layout first, with no query: image on top, then the title, one line of detail, and a full-width button. From 24rem of container width, put the image on the left at 8rem and the text beside it. From 32rem, widen the image to 11rem and show the description, cut to two lines. Keep the same HTML and the same reading order in every layout, and do not render a second copy for another size. Use min-width: 0 on the text column, so long titles shorten instead of overflowing. Do not animate the change. Test it in a 240px sidebar, in a three-column grid, and at full width on one page.',
  timingSpec: 'Reflow at 24rem and 32rem of container width · no animation',
  interactionHint: 'Drag the width slider',
  dos: [
    'Put container-type on a wrapper, and name the container when they can nest.',
    'Write the smallest layout as the default, so it also works without container queries.',
    'Choose the steps from the content: change the layout where it starts to look bad.',
  ],
  donts: [
    'Do not use viewport media queries inside a reusable component.',
    'Do not add props such as variant="compact" that each caller must set correctly.',
    'Do not use container-type: size unless the height is fixed. The element collapses.',
  ],
  codeSnippet: `<!-- The wrapper is the container. An element cannot query its own size. -->
<div class="card-slot">
  <article class="card">
    <img class="card-media" src="/coast.jpg" alt="" />
    <div class="card-body">
      <h3>Coast path walk</h3>
      <p class="card-note">Start at the harbour and end at the lighthouse cafe.</p>
      <button type="button">Save</button>
    </div>
  </article>
</div>

<style>
.card-slot { container: card / inline-size; }

/* Narrow slot, and the fallback: stacked */
.card { display: flex; flex-direction: column; overflow: hidden; border-radius: 12px; }
.card-media { width: 100%; height: 140px; object-fit: cover; }
.card-body { min-width: 0; padding: 12px; }
.card-note { display: none; }

@container card (min-width: 24rem) {
  .card { flex-direction: row; }
  .card-media { width: 8rem; height: auto; }
}
@container card (min-width: 32rem) {
  .card-media { width: 11rem; }
  .card-note { display: block; }
}
</style>`,
  tags: ['responsive', 'container-query', 'card', 'layout', 'css', 'mobile'],
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['landing-page', 'saas-dashboard', 'mobile-app'],
  whyItWorks:
    'The screen width says nothing about a card in a sidebar. When the component decides from its own space, it works in every layout, including the ones that nobody has designed yet.',
  implementationGuide:
    'Web: size container queries work in all browsers since early 2023. Tailwind 4: add @container to the wrapper and use @sm: or @min-[24rem]: on the children. SwiftUI: ViewThatFits. Compose: BoxWithConstraints.',
  accessibilityNotes:
    'Keep the DOM order the same as the visual order in every layout. Use rem for the steps, so a larger text size moves the card to the roomier layout. Text that is hidden in the narrow layout must not be the only place for important information.',
  realWorldExamples: [],
};
