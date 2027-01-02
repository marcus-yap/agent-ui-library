import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'macos-dock-magnification',
  title: 'macOS dock magnification',
  category: 'desktop-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Moving the pointer across a dock smoothly scales the hovered icon and its close neighbors.',
  whenToUse: 'Desktop launchers, playful toolbars, and showcase navigation docks.',
  prompt: 'Build a macOS-style dock magnification bar: compute horizontal pointer distance to each icon center and apply cosine/Gaussian scale interpolation from 1.0 up to 1.45 with smooth upward lift.',
  timingSpec: '0ms live curve · 180ms reset on leave',
  interactionHint: 'Move pointer across icons',
  touchHint: 'Slide your finger across the icons',
  dos: [
    'Anchor scaling to transform-origin: bottom center so icons rise cleanly above the dock floor.',
    'Keep magnification restrained (1.35×–1.5×) so adjacent tooltips stay legible.',
  ],
  donts: [
    'Do not magnify dense productivity table icons or form buttons.',
    'Do not animate on touch screens.',
  ],
  codeSnippet: `const d = Math.abs(pointerX - iconCenterX);
const scale = d < 72 ? 1 + Math.cos((d / 72) * (Math.PI / 2)) * 0.42 : 1;
icon.style.transformOrigin = 'bottom center';
icon.style.transform = \`scale(\${scale.toFixed(3)})\`;`,
  swiftUiSnippet: `struct DockIconBar: View {
  let icons: [String]
  @State private var hoverX: CGFloat?
  @Environment(\\.accessibilityReduceMotion) private var reduceMotion

  var body: some View {
    HStack(alignment: .bottom, spacing: 10) {
      ForEach(Array(icons.enumerated()), id: \\.offset) { idx, symbol in
        let center = CGFloat(idx) * 50 + 20
        let dist = hoverX.map { abs($0 - center) } ?? 999
        let factor = !reduceMotion && dist < 80 ? 1 + cos((dist / 80) * (.pi / 2)) * 0.42 : 1
        Image(systemName: symbol)
          .frame(width: 40 * factor, height: 40 * factor)
          .background(.regularMaterial, in: RoundedRectangle(cornerRadius: 10 * factor))
      }
    }
    .padding(10)
    .onContinuousHover { phase in
      switch phase {
      case .active(let location): hoverX = location.x
      case .ended: hoverX = nil
      }
    }
    .animation(.interactiveSpring(response: 0.18, dampingFraction: 0.78), value: hoverX)
  }
}`,
  tags: ['desktop', 'macos', 'dock', 'magnification', 'physics'],
};
