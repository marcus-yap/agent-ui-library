import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'concrete-proof-card',
  title: 'Concrete proof card (vs. emoji claims)',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Replaces vague emoji bullet claims with one tight proof card of real tabular numbers, one specific CTA, and a quiet underlined link.',
  whenToUse: 'Hero trust modules, booking cards, pricing headers, and landing page summary blocks.',
  prompt: 'Replace generic emoji bullet claims ("Fast", "Secure", "Easy") with one compact proof card showing real tabular numbers, one concrete primary CTA label (44-48px tall), and at most one quiet underlined secondary link.',
  timingSpec: 'Static layout · tabular-nums metrics',
  interactionHint: 'Toggle Proof vs Emoji claims',
  dos: [
    'Use concrete verifiable figures (distance, price, capacity, dates).',
    'Name the exact action on the CTA ("See summer dates", not "Get Started").',
  ],
  donts: [
    'Do not list three emoji badges saying "10x faster · 99.9% · 24/7".',
    'Do not place two equally loud primary buttons inside the same proof card.',
  ],
  codeSnippet: `<div className="grid grid-cols-2 gap-3 tabular-nums">
  <div><strong>74 km</strong><span>Route</span></div>
  <div><strong>8 left</strong><span>Summer</span></div>
</div>`,
  tags: ['landing', 'copy', 'proof', 'cta', 'forms'],
  platforms: ['web', 'mobile'],
  useCases: ['landing-page', 'forms-checkout'],
  whyItWorks:
    'Visitors tune out generic emoji claims ("Fast · Secure · Easy") instantly. One compact card of real tabular numbers paired with a specific CTA label builds immediate credibility.',
  realWorldExamples: ['Stripe Pricing', 'Alpine expedition booking cards', 'Flighty stats'],
};
