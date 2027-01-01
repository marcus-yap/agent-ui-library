import { CHARLES_UNEMPLOYED_10_HIGH_CRAFT_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'squash-and-stretch-toggle',
  title: 'Squash and stretch',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'The toggle thumb stretches along the axis of travel, then compresses back into a circle at rest.',
  whenToUse: 'Primary toggles and binary switches that users tap frequently.',
  prompt: 'Add a squash-and-stretch animation to this toggle thumb: stretch scaleX(1.36) scaleY(0.76) mid-travel, compress slightly on arrival, and settle at 1:1.',
  timingSpec: '340ms · cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Toggle Squash vs Linear',
  dos: [
    'Keep total volume roughly constant (wider X means shorter Y).',
    'Finish the whole motion under 360ms so repeated clicks stay responsive.',
  ],
  donts: [
    'Do not apply rubbery squash to dense data-table checkboxes.',
    'Do not exceed 1.4x stretch or the control looks cartoonish.',
  ],
  codeSnippet: `@keyframes squash-right {
  0%   { transform: translateX(0) scaleX(1) scaleY(1); }
  38%  { transform: translateX(10px) scaleX(1.36) scaleY(0.76); }
  72%  { transform: translateX(26px) scaleX(0.9) scaleY(1.08); }
  100% { transform: translateX(24px) scaleX(1) scaleY(1); }
}
@media (prefers-reduced-motion: reduce) {
  .toggle-thumb { animation: none; transform: translateX(24px); }
}`,
  swiftUiSnippet: `struct SquashToggle: View {
  @Binding var isOn: Bool
  @Environment(\\.accessibilityReduceMotion) private var reduceMotion
  @State private var stretching = false

  var body: some View {
    Button {
      withAnimation(reduceMotion ? .easeOut(duration: 0.14) : .spring(response: 0.28, dampingFraction: 0.62)) {
        isOn.toggle()
        stretching = !reduceMotion
      }
      DispatchQueue.main.asyncAfter(deadline: .now() + 0.14) {
        withAnimation(.spring(response: 0.24, dampingFraction: 0.72)) { stretching = false }
      }
    } label: {
      Capsule()
        .fill(isOn ? Color.accentColor : Color.secondary.opacity(0.28))
        .frame(width: 52, height: 32)
        .overlay(alignment: isOn ? .trailing : .leading) {
          Circle().fill(.white)
            .frame(width: 26, height: 26)
            .scaleEffect(x: stretching ? 1.32 : 1, y: stretching ? 0.78 : 1)
            .padding(3)
        }
    }
    .buttonStyle(.plain)
    .accessibilityAddTraits(.isToggle)
    .sensoryFeedback(.impact(flexibility: .soft), trigger: isOn)
  }
}`,
  tags: ['toggle', 'physics', 'disney', 'transform'],
  source: CHARLES_UNEMPLOYED_10_HIGH_CRAFT_TRANSITIONS,
  platforms: ['web', 'mobile'],
  whyItWorks:
    'Disney’s first animation principle gives abstract digital pills perceived mass and elasticity. Stretching along the axis of motion while compressing orthogonally preserves visual area so the switch feels physical instead of stiff.',
  realWorldExamples: ['Apple Dynamic Island / Switch demos', 'Jakub Antalik prototypes', 'Family Wallet'],
};
