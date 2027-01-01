import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'sliding-segmented-control',
  title: 'Sliding segmented control',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'curated',
  summary: 'A single shared active pill glides horizontally between options instead of flashing on and off.',
  whenToUse: 'View switchers (Day / Week / Month), filters, and compact mode toggles.',
  prompt: 'Build a sliding segmented control with one shared indicator pill that translates horizontally across equal-width options over 240ms cubic-bezier(0.22, 1, 0.36, 1).',
  timingSpec: '240ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Click segments',
  dos: [
    'Keep option labels concise (1-2 words) to avoid wrapping.',
    'Use role="tablist" or radiogroup semantics for keyboard support.',
  ],
  donts: [
    'Do not put more than 5 items in one segmented control.',
    'Do not crossfade separate backgrounds per button.',
  ],
  codeSnippet: `.indicator {
  position: absolute;
  width: calc((100% - 8px) / 3);
  transform: translateX(calc(var(--index) * 100%));
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
}
@media (prefers-reduced-motion: reduce) {
  .indicator { transition-duration: 0.01ms; }
}`,
  swiftUiSnippet: `struct SlidingSegments<T: Hashable>: View {
  let options: [T]
  @Binding var selection: T
  let title: (T) -> String
  @Namespace private var ns
  @Environment(\\.accessibilityReduceMotion) private var reduceMotion

  var body: some View {
    HStack(spacing: 2) {
      ForEach(options, id: \\.self) { option in
        Button {
          withAnimation(reduceMotion ? .none : .snappy(duration: 0.24)) {
            selection = option
          }
        } label: {
          Text(title(option))
            .font(.subheadline.weight(.medium))
            .frame(maxWidth: .infinity)
            .padding(.vertical, 6)
            .background {
              if selection == option {
                Capsule().fill(.background)
                  .shadow(color: .black.opacity(0.08), radius: 3, y: 1)
                  .matchedGeometryEffect(id: "active-pill", in: ns)
              }
            }
        }
        .buttonStyle(.plain)
      }
    }
    .padding(3)
    .background(.quaternary.opacity(0.6), in: Capsule())
    .sensoryFeedback(.selection, trigger: selection)
  }
}`,
  tags: ['tabs', 'segmented', 'indicator', 'pill'],
};
