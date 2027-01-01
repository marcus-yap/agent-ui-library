import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'apple-finish-swatch-switcher',
  title: 'Apple finish swatch switcher',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Uses recessed metallic double-ring swatches that crossfade a product preview and update the finish label with zero layout shift.',
  whenToUse: 'Product configurators, theme pickers, brand accent selectors, and hardware colorways.',
  prompt: 'Implement Apple-style finish swatches: render 28px circular gradient-filled buttons with an inset inner ring; surround the active swatch with a crisp 2px offset outer ring (box-shadow/outline), announce selection via aria-pressed, and crossfade the finish label and preview surface over 240ms ease-out.',
  timingSpec: '240ms crossfade · double-ring focus',
  interactionHint: 'Select a titanium finish',
  dos: [
    'Reserve fixed label height so swapping long and short color names causes zero shift.',
    'Expose aria-label with the exact finish name on every circular swatch.',
  ],
  donts: [
    'Do not hide the selected finish name behind color alone (accessibility).',
    'Do not shift adjacent swatches by adding border widths on active state.',
  ],
  codeSnippet: `.swatch {
  width: 28px;
  height: 28px;
  border-radius: 9999px;
  border: 0;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.22);
  transition: box-shadow 180ms ease-out, transform 120ms ease-out;
}
.swatch[aria-pressed="true"] {
  box-shadow: 0 0 0 2px var(--bg), 0 0 0 3.5px var(--accent);
}
.swatch:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}
.swatch-label { min-height: 20px; transition: opacity 240ms ease-out; }
@media (prefers-reduced-motion: reduce) {
  .swatch, .swatch-label { transition-duration: 0.01ms; }
}`,
  swiftUiSnippet: `struct FinishSwatchPicker: View {
  let finishes: [(name: String, color: Color)]
  @Binding var selectedIndex: Int

  var body: some View {
    VStack(spacing: 10) {
      HStack(spacing: 12) {
        ForEach(finishes.indices, id: \\.self) { i in
          Button {
            withAnimation(.easeOut(duration: 0.24)) { selectedIndex = i }
          } label: {
            Circle()
              .fill(finishes[i].color.gradient)
              .frame(width: 28, height: 28)
              .overlay(Circle().strokeBorder(.black.opacity(0.18), lineWidth: 1))
              .padding(3)
              .overlay(
                Circle().strokeBorder(selectedIndex == i ? Color.accentColor : .clear, lineWidth: 2)
              )
          }
          .buttonStyle(.plain)
          .accessibilityLabel(finishes[i].name)
          .accessibilityAddTraits(selectedIndex == i ? .isSelected : [])
        }
      }
      .sensoryFeedback(.selection, trigger: selectedIndex)
      Text(finishes[selectedIndex].name)
        .font(.caption.weight(.medium))
        .foregroundStyle(.secondary)
    }
  }
}`,
  tags: ['apple', 'swatch', 'color', 'picker', 'hardware', 'configurator', 'micro'],
};
