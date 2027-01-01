import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'adaptive-nav-breakpoints',
  title: 'M3 adaptive navigation scaffold',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Switches navigation chrome smoothly across Material 3 Window Size Classes: Bottom bar (<600dp), Rail (600–839dp), and Drawer (≥840dp).',
  whenToUse: 'Responsive web apps, Flutter/Compose builds, tablets, and foldables.',
  prompt: 'Adapt app navigation using Material 3 Window Size Classes: Compact (<600dp) bottom navigation bar, Medium (600–839dp) slim navigation rail, Expanded (>=840dp) permanent side drawer.',
  timingSpec: '600dp & 840dp breakpoints',
  interactionHint: 'Click Compact / Medium / Expanded',
  dos: [
    'Preserve the active route and scroll position when crossing breakpoints.',
    'Keep top-level destinations consistent (3–5 core routes).',
  ],
  donts: [
    'Do not stretch a 4-icon bottom bar across a 1440px desktop monitor.',
    'Do not squeeze a fixed 240px sidebar onto a 390px phone.',
  ],
  codeSnippet: `/* Material 3 Window Size Classes */
.app-shell { display: grid; grid-template-rows: 1fr auto; }
.nav-rail, .nav-drawer { display: none; }
@media (min-width: 600px) {
  .app-shell { grid-template-columns: 72px 1fr; grid-template-rows: 1fr; }
  .nav-bottom { display: none; }
  .nav-rail { display: flex; }
}
@media (min-width: 840px) {
  .app-shell { grid-template-columns: 240px 1fr; }
  .nav-rail { display: none; }
  .nav-drawer { display: flex; }
}`,
  tags: ['android', 'material', 'm3', 'responsive', 'mobile', 'navigation'],
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['mobile-app', 'saas-dashboard', 'desktop-tool'],
  whyItWorks:
    'Material 3 Window Size Classes put primary navigation inside the thumb arc on phones, shift to a space-saving rail on tablets, and expand to a persistent drawer on desktops.',
  realWorldExamples: ['Google Material Design 3', 'Gmail Web/Android', 'Google Drive'],
};
