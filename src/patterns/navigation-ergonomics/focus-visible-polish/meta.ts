import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'focus-visible-polish',
  title: 'Focus-visible ring polish',
  category: 'navigation-ergonomics',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Shows a crisp offset ring for keyboard navigation while staying clean on mouse clicks.',
  whenToUse: 'Every interactive element across the entire application.',
  prompt: 'Style focus rings exclusively with :focus-visible (outline: 2px solid var(--accent); outline-offset: 2px) instead of removing outlines globally.',
  timingSpec: 'Instant keyboard indicator',
  interactionHint: 'Click vs Tab to compare',
  touchHint: 'Tap: no ring (a keyboard shows it)',
  dos: [
    'Keep at least 3:1 contrast between the focus ring and surrounding surface.',
    'Offset the ring by 2px so button edges stay legible.',
  ],
  donts: [
    'Never write outline: none without a clear :focus-visible replacement.',
    'Do not leave clunky browser focus boxes stuck after mouse clicks.',
  ],
  codeSnippet: `:focus-visible {
  outline: 2px solid var(--accent, #2563eb);
  outline-offset: 2px;
  border-radius: 6px;
}
:focus:not(:focus-visible) {
  outline: none;
}
.dark :focus-visible {
  outline-color: #60a5fa;
}`,
  tags: ['accessibility', 'focus', 'keyboard', 'css'],
};
