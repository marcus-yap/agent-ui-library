import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'haptic-tick-wheel-picker',
  title: 'Scroll-snap wheel picker',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'A vertical drum selector snaps cleanly to discrete options with scale falloff around center.',
  whenToUse: 'Time pickers, alarm intervals, tip amounts, and compact mobile numeric inputs.',
  prompt: 'Create a CSS scroll-snap wheel picker using scroll-snap-type: y mandatory, top/bottom gradient fade mask, centered highlight band, and scale/opacity falloff by distance from center.',
  timingSpec: 'Native scroll-snap + subtle haptic tick',
  interactionHint: 'Scroll or click · toggle tick',
  dos: [
    'Show the active center band clearly with subtle tint or hairline bounds.',
    'Pair native scroll changes with navigator.vibrate?.(5) only when supported and subtle.',
  ],
  donts: [
    'Do not force wheel pickers for long 200-country lists; use a searchable list.',
    'Do not disable keyboard or arrow selection fallback.',
  ],
  codeSnippet: `.wheel { overflow-y: auto; scroll-snap-type: y mandatory; }
.wheel-item { scroll-snap-align: center; height: 32px; }`,
  swiftUiSnippet: `Picker("Reminder", selection: $minutes) {
  ForEach([5, 10, 15, 20, 30, 45, 60], id: \\.self) { min in
    Text("\\(min) min").tag(min)
  }
}
.pickerStyle(.wheel)
.sensoryFeedback(.selection, trigger: minutes)`,
  tags: ['ios', 'picker', 'scroll-snap', 'mobile'],
};
