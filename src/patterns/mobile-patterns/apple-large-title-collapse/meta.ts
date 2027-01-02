import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'apple-large-title-collapse',
  title: 'iOS / macOS large-title collapse',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Collapses a bold left-aligned large title into a centered compact frosted top navigation bar as the user scrolls the list.',
  whenToUse: 'Mobile lists, settings sheets, inbox feeds, and macOS/iOS-inspired web apps.',
  prompt: 'Implement an iOS large-title collapsing header: keep a compact 40px sticky frosted top bar whose centered title starts at opacity 0; as scrollTop passes 0..56px, smoothly fade/scale the inline large left title out and crossfade the centered compact title and hairline border in.',
  timingSpec: 'Scroll-linked 0 → 56px collapse',
  interactionHint: 'Scroll inside phone frame',
  dos: [
    'Crossfade cleanly over 40–60px so there is never an abrupt snap or double title flash.',
    'Apply backdrop blur strictly to the compact header bar once content scrolls under it.',
  ],
  donts: [
    'Do not leave two full-opacity identical titles stacked simultaneously.',
    'Do not keep huge 34px titles pinned eating vertical phone space.',
  ],
  codeSnippet: `const p = Math.min(1, scrollTop / 52);
largeTitle.style.opacity = String(1 - p);
navTitle.style.opacity = String(p);
navBar.style.borderBottomColor = \`rgba(0,0,0,\${p * 0.08})\`;`,
  swiftUiSnippet: `NavigationStack {
  List(items) { item in
    ItemRow(item: item)
  }
  .navigationTitle("Inbox")
  #if os(iOS)
  .navigationBarTitleDisplayMode(.large)
  #endif
}`,
  tags: ['apple', 'ios', 'macos', 'header', 'scroll', 'large-title', 'mobile'],
};
