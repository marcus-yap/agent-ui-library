import { CHARLES_UNEMPLOYED_10_INSANE_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'overshoot-toggle',
  title: 'Overshoot toggle',
  category: 'micro-interactions',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'The switch knob travels slightly past its resting point and pulls back using an overshoot curve.',
  whenToUse: 'Settings switches and preference toggles that need crisp spring energy without JS physics.',
  prompt: 'Give this toggle an overshoot transition using cubic-bezier(0.34, 1.56, 0.64, 1) over 320ms on transform only, with a faster 180ms color fade on the track, keyboard role="switch" aria-checked semantics, and a prefers-reduced-motion instant snap fallback.',
  timingSpec: '320ms · cubic-bezier(0.34, 1.56, 0.64, 1)',
  interactionHint: 'Toggle Overshoot vs Linear',
  dos: [
    'Pair transform overshoot with a faster color fade on the track.',
    'Use CSS cubic-bezier when a single bounce is enough.',
  ],
  donts: [
    'Do not overshoot opacity or color values outside safe ranges.',
    'Do not let the knob clip outside the track padding.',
  ],
  codeSnippet: `.toggle-thumb {
  transition: transform 320ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
.toggle-track {
  transition: background-color 180ms ease-out;
}
.toggle[aria-checked="true"] .toggle-thumb {
  transform: translateX(24px);
}
@media (prefers-reduced-motion: reduce) {
  .toggle-thumb { transition-duration: 0.01ms; }
}`,
  swiftUiSnippet: `struct OvershootToggle: View {
  @Binding var isOn: Bool
  @Environment(\\.accessibilityReduceMotion) private var reduceMotion

  var body: some View {
    Toggle("Notifications", isOn: $isOn)
      .animation(
        reduceMotion ? .easeOut(duration: 0.12) : .interpolatingSpring(stiffness: 340, damping: 18),
        value: isOn
      )
      .sensoryFeedback(.selection, trigger: isOn)
  }
}`,
  tags: ['toggle', 'easing', 'spring', 'overshoot'],
  source: CHARLES_UNEMPLOYED_10_INSANE_TRANSITIONS,
};
