import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'dark-mode-elevation-ladder',
  title: 'Dark mode luminance ladder',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Signals depth in dark UI by stepping higher surfaces lighter (#121212 → #1E1E1E → #2D2D2D → #383838) with white hairline rings.',
  whenToUse: 'Dark themes, dashboards, modals, command palettes, and developer tools.',
  prompt: 'Build dark-mode elevation by stepping surface lightness upward (Level 0 #121212, Level 1 #1E1E1E, Level 2 #2D2D2D, Level 3 #383838) with rgba(255,255,255,0.08-0.12) borders and #E4E4E7 body text.',
  timingSpec: '4 stepped luminance tiers',
  interactionHint: 'Toggle Flat #000 vs Ladder',
  dos: [
    'Lighten surfaces on hover in dark mode instead of darkening.',
    'Keep body text around 87% brightness (#E4E4E7) to prevent halation.',
  ],
  donts: [
    'Do not rely on black drop-shadows against pure #000000 canvases.',
    'Do not ship glaring #FFFFFF paragraphs across dark gray walls.',
  ],
  codeSnippet: `:root.dark {
  --lvl-0: #121212;
  --lvl-1: #1e1e1e;
  --lvl-2: #2d2d2d;
  --lvl-3: #383838;
  --border: rgba(255, 255, 255, 0.1);
}`,
  tags: ['dark-mode', 'oklch', 'surface', 'elevation', 'contrast'],
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['saas-dashboard', 'desktop-tool', 'design-audit'],
  whyItWorks:
    'Drop shadows vanish on black screens. Stepping background luminance lighter by tier (#121212 → #1E1E1E → #2D2D2D → #383838) with white hairline rings restores physical depth effortlessly.',
  realWorldExamples: ['Material Dark Theme', 'Linear', 'Vercel', 'Raycast'],
};
