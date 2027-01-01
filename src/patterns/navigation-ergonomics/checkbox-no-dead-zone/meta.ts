import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'checkbox-no-dead-zone',
  title: 'Zero checkbox/label dead zone',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Wraps checkbox and label inside one padded clickable surface so tapping the gap between them still toggles the box.',
  whenToUse: 'Settings rows, consent checkboxes, filter lists, and radio options.',
  prompt: 'Eliminate dead zones between checkboxes and their text labels by wrapping both inside a single <label> row with gap and full-row padding.',
  timingSpec: 'Continuous hit region · WCAG 2.5.8',
  interactionHint: 'Click gap between box & text',
  dos: [
    'Apply cursor: pointer and padding to the outer <label>, not only the text span.',
    'Keep vertical row height >= 36px on desktop and >= 44px on touch.',
  ],
  donts: [
    'Do not put margin-right on <input> outside a clickable label container.',
    'Do not force users to click the exact 14×14px checkbox square.',
  ],
  codeSnippet: `<label className="flex items-center gap-2.5 px-3 py-2 rounded-lg cursor-pointer">
  <input type="checkbox" />
  <span>Enable alerts</span>
</label>`,
  tags: ['checkbox', 'forms', 'vercel', 'a11y', 'hit-area'],
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['forms-checkout', 'saas-dashboard', 'design-audit'],
  whyItWorks:
    'Fitts’s Law applies directly to form labels. Wrapping the checkbox, gap, and text in one <label> surface removes frustrating missed clicks in the margin between box and copy.',
  realWorldExamples: ['Vercel Web Interface Guidelines', 'Stripe Settings', 'GOV.UK Design System'],
};
