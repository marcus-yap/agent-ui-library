import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'bottom-sheet-detents',
  title: 'Multi-detent bottom sheet',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'A draggable mobile sheet snaps cleanly to Peek (25%), Half (55%), and Full (90%) height stops.',
  whenToUse: 'Maps, filters, music players, and secondary editors on mobile viewports.',
  prompt: 'Implement a multi-detent bottom sheet with snap stops at 26%, 56%, and 90% container height. Track vertical drag smoothly and snap to the nearest detent on release.',
  timingSpec: '260ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Click stop or drag bar',
  dos: [
    'Match native iOS presentationDetents behavior for familiar thumb navigation.',
    'Keep the top grabber bar clearly visible with generous touch padding.',
  ],
  donts: [
    'Do not nest scrollable lists awkwardly inside non-locked sheet heights.',
    'Do not trap focus outside the full detent sheet.',
  ],
  codeSnippet: `const DETENTS = [26, 56, 90];
const nearest = DETENTS.reduce((a, b) => Math.abs(b - pct) < Math.abs(a - pct) ? b : a);`,
  swiftUiSnippet: `.sheet(isPresented: $showFilters) {
  FilterSheetView()
    .presentationDetents([.fraction(0.26), .medium, .large])
    .presentationDragIndicator(.visible)
    .presentationCornerRadius(24)
}`,
  tags: ['ios', 'sheet', 'detents', 'vaul', 'mobile'],
};
