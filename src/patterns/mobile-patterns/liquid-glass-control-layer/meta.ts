import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'liquid-glass-control-layer',
  title: 'Apple Liquid Glass control layer',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Places frosted Liquid Glass strictly on floating navigation chrome above solid content cards, with a Reduce Transparency toggle.',
  whenToUse: 'iOS 26-inspired floating tab bars, toolbars, search islands, and sheet headers.',
  prompt: 'Apply translucent backdrop-blur glass strictly to floating navigation controls (tab bar, toolbar, search pill). Keep scrolling content cards solid and honor prefers-reduced-transparency with opaque fills.',
  timingSpec: 'backdrop-filter: blur(20px) + opaque fallback',
  interactionHint: 'Toggle Reduce Transparency',
  dos: [
    'Use crisp translucent rim lighting on top of the blur layer.',
    'Fall back to solid opaque surfaces when Reduce Transparency is active.',
  ],
  donts: [
    'Do not turn every content list row into translucent frosted glass.',
    'Do not stack glass pills over glass drawers over glass cards.',
  ],
  codeSnippet: `.nav-glass { backdrop-filter: blur(20px); background: rgba(255,255,255,0.68); }
@media (prefers-reduced-transparency: reduce) {
  .nav-glass { backdrop-filter: none; background: #ffffff; }
}`,
  swiftUiSnippet: `TabView {
  FeedView().tabItem { Label("Home", systemImage: "house") }
  SearchView().tabItem { Label("Search", systemImage: "magnifyingglass") }
  ProfileView().tabItem { Label("You", systemImage: "person") }
}
#if os(iOS)
.tabBarMinimizeBehavior(.onScrollDown)
#endif
/* iOS 26: keep glass strictly on floating bar chrome via .glassEffect() */`,
  tags: ['ios', 'apple', 'hig', 'liquid-glass', 'mobile'],
  platforms: ['mobile', 'desktop'],
  useCases: ['mobile-app', 'landing-page', 'desktop-tool'],
  whyItWorks:
    'Confining translucent glass to floating navigation chrome preserves instant contrast on content cards below while honoring Reduce Transparency preferences for low-vision legibility.',
  realWorldExamples: ['Apple iOS 26 HIG', 'Apple macOS Tahoe', 'Apple Music floating tab bar'],
};
