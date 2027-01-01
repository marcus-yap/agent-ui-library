import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'floating-tab-bar',
  title: 'Floating mobile tab bar',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'A pill-shaped bottom tab bar tucks downward on scroll down and returns on scroll up.',
  whenToUse: 'Content-heavy mobile apps where vertical reading space matters.',
  prompt: 'Create a floating bottom tab bar with a shared sliding active capsule that translates down smoothly when scrolling down and slides back up on upward scroll or near top.',
  timingSpec: '240ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Scroll inside phone',
  dos: [
    'Respect env(safe-area-inset-bottom) when positioning floating bars.',
    'Show at most 4 top-level destinations with short labels or clear icons.',
  ],
  donts: [
    'Do not hide the tab bar permanently after scrolling; bring it back on any upward flick.',
    'Do not place dense secondary controls inside the floating pill.',
  ],
  codeSnippet: `.tab-bar {
  position: fixed;
  left: 50%;
  bottom: max(12px, env(safe-area-inset-bottom));
  transform: translate(-50%, 0);
  backdrop-filter: blur(20px) saturate(180%);
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease;
}
.tab-bar[data-hidden="true"] { transform: translate(-50%, 140%); opacity: 0; }
@media (prefers-reduced-transparency: reduce) { .tab-bar { backdrop-filter: none; background: var(--surface); } }
@media (prefers-reduced-motion: reduce) { .tab-bar { transition: opacity 120ms ease; } }`,
  tags: ['ios', 'android', 'navigation', 'tab-bar', 'mobile'],
};
