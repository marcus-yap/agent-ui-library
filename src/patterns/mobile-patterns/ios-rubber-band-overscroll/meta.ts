import { CHARLES_UNEMPLOYED_IPHONE_RUBBER_BANDING_ORIGIN } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'ios-rubber-band-overscroll',
  title: 'iOS rubber-band overscroll',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Dragging past the end of a list stretches smoothly with damped resistance and springs back on release.',
  whenToUse: 'Mobile lists, bottom sheets, carousels, and bounded drag gestures.',
  prompt: 'Add iOS-style rubber-band overscroll resistance when dragging past list bounds: move content by 0.5x pointer distance with logarithmic damping, then spring back cleanly over 320ms cubic-bezier(0.22, 1, 0.36, 1) on release.',
  timingSpec: '0.5× damping drag · 320ms spring return',
  interactionHint: 'Pull list · compare Stop',
  dos: [
    'Signal scroll limits immediately (Jakob Nielsen heuristic #1: visibility of system status).',
    'Clamp maximum overscroll so headers never detach wildly.',
  ],
  donts: [
    'Do not stop hard at boundary with zero visual feedback on touch lists.',
    'Do not apply rubber-banding on desktop spreadsheets where precision matters.',
  ],
  codeSnippet: `const damped = Math.sign(over) * Math.min(64, Math.log1p(Math.abs(over) * 0.08) * 34);
list.style.transform = \`translateY(\${damped}px)\`;`,
  swiftUiSnippet: `ScrollView {
  LazyVStack(spacing: 12) {
    ForEach(items) { item in ItemRow(item: item) }
  }
}
.scrollBounceBehavior(.always, axes: .vertical)`,
  tags: ['ios', 'scroll', 'overscroll', 'physics', 'mobile'],
  source: CHARLES_UNEMPLOYED_IPHONE_RUBBER_BANDING_ORIGIN,
  platforms: ['mobile'],
  whyItWorks:
    'Invented by Bas Ording for the original iPhone, logarithmic overscroll resistance (`~0.5×` travel) communicates list boundaries instantaneously without harsh dead stops or confusing error states.',
  realWorldExamples: ['Apple iOS UIKit / SwiftUI', 'Twitter/X Mobile', 'Instagram'],
};
