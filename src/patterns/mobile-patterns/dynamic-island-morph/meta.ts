import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'dynamic-island-morph',
  title: 'Dynamic Island morph',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'A compact capsule expands and contracts between live activity states with spring overshoot.',
  whenToUse: 'Persistent live status pills for timers, uploads, calls, media playback, or deliveries.',
  prompt: 'Build a Dynamic Island-style live status capsule that smoothly morphs width, height, and border-radius between Idle, Timer, Music, and Delivery states using cubic-bezier(0.34, 1.32, 0.64, 1).',
  timingSpec: '340ms · cubic-bezier(0.34, 1.32, 0.64, 1)',
  interactionHint: 'Click state pills',
  dos: [
    'Fade inner content slightly faster than outer capsule resize so text never clips.',
    'Keep the capsule high-contrast and scannable in under one second.',
  ],
  donts: [
    'Do not bounce width violently above 1.1x overshoot.',
    'Do not hide critical error dialogs exclusively inside a tiny pill.',
  ],
  codeSnippet: `.island {
  transition: width 340ms cubic-bezier(0.34, 1.32, 0.64, 1),
              height 340ms cubic-bezier(0.34, 1.32, 0.64, 1),
              border-radius 280ms ease;
}
@media (prefers-reduced-motion: reduce) {
  .island { transition-duration: 0.01ms; }
}`,
  swiftUiSnippet: `struct StatusIsland: View {
  let expanded: Bool
  @Environment(\\.accessibilityReduceMotion) private var reduceMotion

  var body: some View {
    Capsule()
      .fill(.black)
      .frame(width: expanded ? 220 : 96, height: expanded ? 52 : 28)
      .overlay {
        if expanded {
          Label("3 min away", systemImage: "box.truck.fill")
            .font(.caption.weight(.semibold)).foregroundStyle(.green)
        }
      }
      .animation(
        reduceMotion ? .easeOut(duration: 0.14) : .spring(response: 0.34, dampingFraction: 0.72),
        value: expanded
      )
  }
}`,
  tags: ['ios', 'morph', 'capsule', 'live-activity', 'mobile'],
  platforms: ['mobile'],
  whyItWorks:
    'Rather than interrupting users with modal banners, one persistent capsule expands smoothly to surface live timers, uploads, or deliveries while preserving context on the active screen.',
  realWorldExamples: ['Apple Dynamic Island (iOS)', 'Arc Mobile', 'Flighty'],
};
