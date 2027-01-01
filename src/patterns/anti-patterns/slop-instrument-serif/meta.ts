import { CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'slop-instrument-serif',
  title: 'Instrument Serif cliché',
  category: 'anti-patterns',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Dropping generic editorial display serifs onto utilitarian SaaS tools has become an instant AI-template tell.',
  whenToUse: 'Choose typography deliberately from your brand and reference sites.',
  prompt: 'Do not default to Instrument Serif for generic SaaS headings. Use a coherent grotesque/sans hierarchy (or pick fonts directly with the user).',
  timingSpec: 'Anti-pattern · toggle Slop / Crafted',
  interactionHint: 'Toggle Slop vs Crafted',
  dos: ['Match font personality to the actual product domain.'],
  donts: ['Do not inject italic editorial serif words inside technical dashboards by default.'],
  codeSnippet: `:root {
  --font-display: 'Plus Jakarta Sans', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
}
h1, h2 { font-family: var(--font-display); font-weight: 600; letter-spacing: -0.025em; }`,
  tags: ['anti-pattern', 'slop', 'fonts', 'serif'],
  source: CHARLES_UNEMPLOYED_20_AI_DESIGN_SLOP_INDICATORS,
};
