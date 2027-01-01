import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'loading-button-width-lock',
  title: 'Loading button width lock',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Overlays a spinner inside a CSS grid stack so the button keeps its exact width and never shifts sibling controls.',
  whenToUse: 'Save buttons, checkout CTAs, invite forms, and toolbar actions.',
  prompt: 'Prevent loading buttons from resizing: stack label and spinner in the same CSS grid cell (grid-area: 1 / 1), hide the label with opacity-0 while busy, and preserve exact button width.',
  timingSpec: '0px width jump · 140ms fade',
  interactionHint: 'Click Save to compare',
  dos: [
    'Keep aria-busy="true" and disable duplicate submits while loading.',
    'Center the spinner inside the preserved label footprint.',
  ],
  donts: [
    'Do not swap "Save changes" for "…" and yank sibling Cancel buttons sideways.',
    'Do not rely solely on removing text content during loading.',
  ],
  codeSnippet: `<button className="inline-grid place-items-center" aria-busy={loading}>
  <span className={\`col-start-1 row-start-1 \${loading ? 'opacity-0' : ''}\`}>Save changes</span>
  {loading && <Spinner className="col-start-1 row-start-1" />}
</button>`,
  tags: ['button', 'loading', 'cls', 'vercel', 'layout-shift'],
  platforms: ['web', 'desktop', 'mobile'],
  useCases: ['forms-checkout', 'saas-dashboard', 'ai-app'],
  whyItWorks:
    'Stacking the label and spinner in the same CSS grid cell keeps the hit box width identical during async submits, eliminating distracting sibling shifts and accidental mis-clicks.',
  realWorldExamples: ['Stripe Checkout', 'Vercel Dashboard', 'GitHub'],
};
