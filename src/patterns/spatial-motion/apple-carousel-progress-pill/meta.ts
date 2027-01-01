import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'apple-carousel-progress-pill',
  title: 'Apple carousel progress pill',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Pairs a peeking multi-card showcase with a floating frosted pill holding Play/Pause and an active dot that stretches into a filling progress capsule.',
  whenToUse: 'Feature highlights, onboarding galleries, and flagship landing-page carousels.',
  prompt: 'Build an Apple-style carousel control pill: render a frosted bottom capsule containing a Play/Pause toggle and dot indicators where the active dot expands into a 36px rounded track filled left-to-right via scaleX progress over ~3.2s; clicking any dot jumps immediately and restarts cleanly.',
  timingSpec: '3.2s auto-advance · capsule expand 260ms',
  interactionHint: 'Pause, play, or click dots',
  dos: [
    'Always include an accessible Pause/Play control (WCAG 2.2.2).',
    'Pause automatic advance when hovered, focused, or when prefers-reduced-motion is active.',
  ],
  donts: [
    'Do not auto-advance rapidly (<2.5s) or hide the pause button.',
    'Do not animate width heavily without smooth cubic-bezier easing.',
  ],
  codeSnippet: `.dot { width: 8px; transition: width 260ms cubic-bezier(0.22,1,0.36,1); }
.dot[aria-current="true"] { width: 36px; }
.dot-fill { transform-origin: left; transform: scaleX(var(--progress)); }
@media (prefers-reduced-motion: reduce) { .dot { transition-duration: 0.01ms; } }`,
  tags: ['apple', 'carousel', 'pill', 'progress', 'glass', 'landing', 'gallery'],
};
