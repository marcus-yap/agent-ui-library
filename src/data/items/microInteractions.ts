import type { CatalogItem } from '../../types/catalog';

const SRC_T1 = {
  creator: '@charles.unemployed',
  label: '10 High Craft Transitions',
  url: 'https://www.tiktok.com/@charles.unemployed/video/7724463910245502260',
};
const SRC_T2 = {
  creator: '@charles.unemployed',
  label: '10 Insane Transitions',
  url: 'https://www.tiktok.com/@charles.unemployed/video/7724048195365424385',
};
const SRC_T4 = {
  creator: '@saraevuploads',
  label: '10 Web Animations',
  url: 'https://www.tiktok.com/@saraevuploads/video/7713916314045254914',
};
const SRC_T9 = {
  creator: '@charles.unemployed',
  label: '10 Premium UI Animations',
  url: 'https://www.tiktok.com/@charles.unemployed/video/7722951106547961094',
};

export const MICRO_INTERACTION_ITEMS: CatalogItem[] = [
  {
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
    source: SRC_T1,
  },
  {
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
    source: SRC_T2,
  },
  {
    id: 'ring-to-checkbox',
    title: 'Ring to checkbox',
    category: 'micro-interactions',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'An empty ring fills with solid color while an SVG checkmark draws across in one sequence.',
    whenToUse: 'Task completion lists, onboarding steps, and confirmation states.',
    prompt: 'Animate this checkbox as a ring-to-checkbox transition: fill the ring smoothly and draw the checkmark SVG path with stroke-dashoffset.',
    timingSpec: '220ms fill + 260ms stroke draw (100ms delay)',
    interactionHint: 'Click circle',
    dos: [
      'Start the checkmark stroke slightly after the ring fill starts.',
      'Keep the SVG stroke-linecap and stroke-linejoin rounded.',
    ],
    donts: [
      'Do not delay the checked aria state while the animation plays.',
      'Do not scale the icon container above 1.15x.',
    ],
    codeSnippet: `.check-path {
  stroke-dasharray: 24;
  stroke-dashoffset: 24;
  animation: draw 260ms ease-out 100ms forwards;
}
@keyframes draw { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) {
  .check-path { animation: none; stroke-dashoffset: 0; }
}`,
    tags: ['checkbox', 'svg', 'stroke', 'completion'],
    source: SRC_T1,
  },
  {
    id: 'icon-swap',
    title: 'Icon swap',
    category: 'micro-interactions',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Stacked icons crossfade with scale/rotation or optional 4px blur so swaps melt cleanly instead of snapping.',
    whenToUse: 'Play/pause controls, bookmark toggles, theme switchers, and copy buttons.',
    prompt: 'Use an icon-swap transition between stacked icons in the same grid cell: crossfade opacity, scale(0.7 -> 1), and rotate(-20deg -> 0deg) over 180ms ease-out. Optionally add filter: blur(4px) on the exiting icon (disabled under prefers-reduced-motion) to prevent brief double-exposure.',
    timingSpec: '180ms · cubic-bezier(0.2, 0, 0, 1) (+ optional blur 4px)',
    interactionHint: 'Click icon or toggle Blur',
    dos: [
      'Position both icons in the same grid cell so layout never shifts.',
      'Keep optional blur subtle (2-4px) and under 200ms.',
    ],
    donts: [
      'Do not swap icons with a slow 500ms spin.',
      'Do not blur large cards or long body copy during route switches.',
    ],
    codeSnippet: `.icon-layer {
  transition: opacity 180ms ease-out, transform 180ms ease-out, filter 180ms ease-out;
}
.icon-hidden { opacity: 0; transform: scale(0.72) rotate(-20deg); filter: blur(4px); }
.icon-active { opacity: 1; transform: scale(1) rotate(0deg); filter: blur(0); }
@media (prefers-reduced-motion: reduce) {
  .icon-hidden { filter: none; transform: none; }
}`,
    tags: ['icon', 'crossfade', 'blur', 'button', 'state'],
    source: SRC_T1,
  },
  {
    id: 'morphing-icons',
    title: 'Morphing icons',
    category: 'micro-interactions',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'One SVG geometry animates its bars directly into a close X mark with no opacity swap.',
    whenToUse: 'Mobile menu triggers, drawer toggles, and media controls where continuity matters.',
    prompt: 'Build a morphing SVG icon that rotates and translates the top and bottom hamburger bars into an X while collapsing the middle bar.',
    timingSpec: '240ms · cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Click icon',
    dos: [
      'Share the same stroke width and rounded caps across states.',
      'Use transform-origin: center on every SVG line.',
    ],
    donts: [
      'Do not mix mismatched icon weights when morphing.',
      'Do not animate top/left SVG attributes; use CSS transform.',
    ],
    codeSnippet: `.bar { transform-origin: center; transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease; }
.open .bar-top { transform: translateY(6px) rotate(45deg); }
.open .bar-mid { opacity: 0; transform: scaleX(0); }
.open .bar-bot { transform: translateY(-6px) rotate(-45deg); }
@media (prefers-reduced-motion: reduce) {
  .bar { transition-duration: 0.01ms; }
}`,
    tags: ['icon', 'morph', 'svg', 'menu'],
    source: SRC_T2,
  },
  {
    id: 'flipping-chevron',
    title: 'Flipping chevron',
    category: 'micro-interactions',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'A disclosure chevron flips 180 degrees smoothly in lockstep with its collapsible panel.',
    whenToUse: 'Accordions, settings groups, FAQ items, and expandable sidebars.',
    prompt: 'Add a flipping chevron disclosure: rotate the chevron 180deg over 220ms ease-out while expanding the panel using grid-template-rows 0fr to 1fr.',
    timingSpec: '220ms · cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Click row',
    dos: [
      'Use CSS grid-template-rows (0fr -> 1fr) for jitter-free height expansion.',
      'Sync chevron rotation duration with the panel height animation.',
    ],
    donts: [
      'Do not animate max-height: 9999px; it distorts easing timing.',
      'Do not leave the inner content mounted in tab order when collapsed.',
    ],
    codeSnippet: `.panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 220ms ease-out; }
.panel[data-open="true"] { grid-template-rows: 1fr; }
.panel-inner { overflow: hidden; }
.chevron { transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1); }
.chevron[data-open="true"] { transform: rotate(180deg); }
@media (prefers-reduced-motion: reduce) {
  .panel, .chevron { transition-duration: 0.01ms; }
}`,
    tags: ['accordion', 'chevron', 'disclosure', 'height'],
    source: SRC_T2,
  },
  {
    id: 'icon-to-search-bar',
    title: 'Icon to search bar',
    category: 'micro-interactions',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'A compact icon button expands smoothly into an active search input with a clear button.',
    whenToUse: 'Toolbars and compact headers that need search without permanent horizontal clutter.',
    prompt: 'Morph this search icon button into an expandable search input on click, auto-focus the field, and collapse it cleanly on blur if empty or Escape.',
    timingSpec: '260ms · cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Click search icon',
    dos: [
      'Focus the input immediately when expanded.',
      'Keep the icon pinned to the left edge during expansion.',
    ],
    donts: [
      'Do not collapse the bar while the user still has query text inside.',
      'Do not hide the primary search action on dedicated search pages.',
    ],
    codeSnippet: `.search-shell {
  width: 38px;
  transition: width 260ms cubic-bezier(0.22, 1, 0.36, 1), background-color 180ms ease;
}
.search-shell[data-open="true"] { width: 220px; }
@media (prefers-reduced-motion: reduce) {
  .search-shell { transition-duration: 0.01ms; }
}`,
    tags: ['search', 'morph', 'toolbar', 'input'],
    source: SRC_T1,
  },
  {
    id: 'magnetic-button',
    title: 'Magnetic button',
    category: 'micro-interactions',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'The button shifts slightly toward the pointer on hover and springs back to center on leave.',
    whenToUse: 'Single high-value hero CTAs or floating action buttons on pointer devices.',
    prompt: 'Make this CTA a magnetic button: track pointer offset from center on pointermove, translate by 25% of that delta (clamped to 10px), and spring back on pointerleave.',
    timingSpec: 'Follow: 120ms · Release: 360ms cubic-bezier(0.34, 1.56, 0.64, 1)',
    interactionHint: 'Hover button · toggle Field',
    dos: [
      'Clamp maximum travel to 8-12px so the button stays easy to click.',
      'Disable magnetic tracking on coarse/touch pointers.',
    ],
    donts: [
      'Do not make every link or form button chase the cursor.',
      'Do not shift text faster than the container background.',
    ],
    codeSnippet: `const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
el.style.transform = \`translate(\${clamp(dx, -10, 10)}px, \${clamp(dy, -10, 10)}px)\`;`,
    tags: ['button', 'pointer', 'magnet', 'cta'],
    source: SRC_T4,
  },
  {
    id: 'rim-glow-button',
    title: 'Rim glow button',
    category: 'micro-interactions',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'A rotating conic gradient traces a crisp luminous highlight around the button border.',
    whenToUse: 'Single flagship upgrade actions ("Get Pro") or active AI prompt triggers.',
    prompt: 'Add a subtle rim-glow border to this pill button using an oversized rotating conic-gradient pseudo-element masked inside a 1.5px border padding.',
    timingSpec: '2.8s linear infinite rotation (pause on reduced-motion)',
    interactionHint: 'Hover button',
    dos: [
      'Limit rim glow to one primary action per viewport.',
      'Use a crisp opaque inner surface so label contrast stays high.',
    ],
    donts: [
      'Do not add wide fuzzy neon drop-shadows across every card.',
      'Do not use rapid strobe rotation under 1.5s.',
    ],
    codeSnippet: `.rim-wrap { position: relative; padding: 1.5px; border-radius: 9999px; overflow: hidden; }
.rim-spin {
  position: absolute; inset: -100%;
  background: conic-gradient(from 0deg, transparent 55%, #3b82f6 78%, #60a5fa 92%, transparent);
  animation: spin 2.8s linear infinite;
}
@media (prefers-reduced-motion: reduce) { .rim-spin { animation: none; } }`,
    tags: ['button', 'glow', 'border', 'conic-gradient'],
    source: SRC_T9,
  },
  {
    id: 'hue-rotation',
    title: 'Hue rotation',
    category: 'micro-interactions',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'CSS filter: hue-rotate cycles an accent gradient smoothly across the color wheel.',
    whenToUse: 'Playful status accents, live mode badges, or subtle Pro membership highlights.',
    prompt: 'Apply a slow CSS hue-rotate(0deg -> 360deg) animation to this gradient badge text over 3.4s linear infinite, respecting prefers-reduced-motion.',
    timingSpec: '3.4s linear infinite',
    interactionHint: 'Toggle cycling',
    dos: [
      'Apply hue-rotate to small accents or text gradients, not entire layouts.',
      'Disable animation automatically when prefers-reduced-motion is active.',
    ],
    donts: [
      'Do not rotate hues behind long-form body copy.',
      'Do not rely on shifting color alone to convey error or warning status.',
    ],
    codeSnippet: `@keyframes hue-cycle {
  to { filter: hue-rotate(360deg); }
}
.badge-accent {
  background: linear-gradient(90deg, #2563eb, #7c3aed);
  -webkit-background-clip: text;
  color: transparent;
  animation: hue-cycle 3.4s linear infinite;
}
@media (prefers-reduced-motion: reduce) {
  .badge-accent { animation: none; }
}`,
    tags: ['color', 'filter', 'badge', 'accent'],
    source: SRC_T2,
  },
  {
    id: 'magnetic-slider',
    title: 'Magnetic slider',
    category: 'micro-interactions',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Drag freely across the track; releasing snaps the thumb smoothly to the closest discrete stop.',
    whenToUse: 'Step controls such as playback speed, quality tiers, or reminder intervals.',
    prompt: 'Build a magnetic discrete slider with stops 1-5: allow smooth continuous dragging, then snap the thumb to the nearest stop with a spring curve on pointerup.',
    timingSpec: 'Snap: 260ms · cubic-bezier(0.34, 1.4, 0.64, 1)',
    interactionHint: 'Drag track or click stop',
    dos: [
      'Disable transition while dragging so the thumb tracks the pointer at 0ms.',
      'Enable the snap transition only on release or keyboard step change.',
    ],
    donts: [
      'Do not trap keyboard users; support Left/Right arrow keys.',
      'Do not snap silently without showing the numeric label.',
    ],
    codeSnippet: `const snap = Math.round(rawRatio * (steps - 1)) / (steps - 1);
thumb.style.transition = dragging ? 'none' : 'left 260ms cubic-bezier(0.34, 1.4, 0.64, 1)';
thumb.style.left = \`\${snap * 100}%\`;`,
    tags: ['slider', 'snap', 'drag', 'discrete'],
    source: SRC_T9,
  },
  {
    id: 'diagonal-badge-pop',
    title: 'Diagonal badge pop',
    category: 'micro-interactions',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'A notification badge slides diagonally outward from the icon center and pops into place.',
    whenToUse: 'Unread notification counters, cart item additions, and inbox updates.',
    prompt: 'Animate this notification badge with a diagonal badge pop: start at translate(-10px, 10px) scale(0.35) opacity(0), overshoot to scale(1.18), and settle at (0,0) scale(1).',
    timingSpec: '340ms · cubic-bezier(0.34, 1.56, 0.64, 1)',
    interactionHint: 'Click bell icon',
    dos: [
      'Add a 2px ring matching the surrounding surface so the badge cuts cleanly.',
      'Re-trigger the subtle pop when the count increments.',
    ],
    donts: [
      'Do not pulse the badge forever after the user sees it.',
      'Do not display raw counts above 99 without truncating to 99+.',
    ],
    codeSnippet: `@keyframes badge-pop {
  0%   { opacity: 0; transform: translate(-10px, 10px) scale(0.35); }
  65%  { opacity: 1; transform: translate(1px, -1px) scale(1.18); }
  100% { opacity: 1; transform: translate(0, 0) scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .badge-pop { animation: none; opacity: 1; transform: none; }
}`,
    tags: ['badge', 'notification', 'pop', 'icon'],
    source: SRC_T2,
  },
  {
    id: 'active-press-scale',
    title: 'Active press scale',
    category: 'micro-interactions',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Buttons compress slightly to scale(0.97) on pointer-down to simulate real key travel.',
    whenToUse: 'Every primary button, icon button, and interactive chip across an app.',
    prompt: 'Add tactile active press feedback to buttons: apply transform: scale(0.97) on :active with a fast 100ms ease-out transition.',
    timingSpec: '100ms · ease-out',
    interactionHint: 'Press and hold buttons',
    dos: [
      'Keep compression subtle (0.96 to 0.98) so text stays crisp.',
      'Combine with fast color darken on press.',
    ],
    donts: [
      'Do not apply active scale to large full-width reading containers.',
      'Do not use slow transitions above 160ms on pointer-down.',
    ],
    codeSnippet: `.btn {
  transition: transform 100ms ease-out, background-color 140ms ease;
}
.btn:active {
  transform: scale(0.97);
}
@media (prefers-reduced-motion: reduce) {
  .btn:active { transform: none; }
}`,
    tags: ['button', 'tactile', 'press', 'scale'],
  },
  {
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
  },
  {
    id: 'copy-to-clipboard-morph',
    title: 'Copy-to-clipboard morph',
    category: 'micro-interactions',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Clicking copy swaps the clipboard icon into a green checkmark with "Copied", then resets cleanly.',
    whenToUse: 'Code blocks, API keys, prompt snippets, share links, and invite codes.',
    prompt: 'Create a copy-to-clipboard button that swaps icon + label to a checkmark and "Copied" for 1500ms, then cleanly resets without changing button width.',
    timingSpec: '180ms swap · 1500ms reset timer',
    interactionHint: 'Click · compare Snap',
    dos: [
      'Lock min-width so surrounding toolbar icons do not jump.',
      'Announce the copy event to screen readers via aria-live.',
    ],
    donts: [
      'Do not pop a heavy global toast just to confirm a small copy action.',
      'Do not forget to clear the timeout on unmount.',
    ],
    codeSnippet: `const copy = async (text: string) => {
  await navigator.clipboard.writeText(text);
  setCopied(true);
  clearTimeout(timerRef.current);
  timerRef.current = window.setTimeout(() => setCopied(false), 1500);
};`,
    tags: ['copy', 'clipboard', 'feedback', 'morph'],
  },
  {
    id: 'hold-to-confirm',
    title: 'Hold-to-confirm action',
    category: 'micro-interactions',
    renderMode: 'css',
    origin: 'curated',
    summary: 'A destructive button requires a deliberate 1.2-second press with a live fill bar before firing.',
    whenToUse: 'High-stakes actions like clearing logs, deleting a project, or triggering a reset.',
    prompt: 'Implement a hold-to-confirm destructive button: fill a progress background from 0% to 100% over 1200ms while pressed, cancel if released early, and confirm at 100%.',
    timingSpec: '1200ms linear hold · 180ms cancel rollback',
    interactionHint: 'Press and hold',
    dos: [
      'Provide immediate feedback and clear label ("Hold to delete").',
      'Cancel cleanly on pointerleave or pointercancel.',
    ],
    donts: [
      'Do not replace confirmation dialogs for irreversible account deletion without keyboard fallback.',
      'Do not leave hold durations longer than 2 seconds.',
    ],
    codeSnippet: `// Fill scales smoothly via scaleX(progress) with transform-origin: left
<div className="fill" style={{ transform: \`scaleX(\${progress})\`, transformOrigin: 'left' }} />`,
    tags: ['destructive', 'safety', 'hold', 'confirm'],
  },
  {
    id: 'never-scale-from-zero',
    title: 'Never scale from 0',
    category: 'micro-interactions',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Starts popover and modal entrances at scale(0.93–0.95) with opacity fade instead of popping cartoonishly from scale(0).',
    whenToUse: 'Dropdowns, popovers, tooltips, dialog cards, and command palettes.',
    prompt: 'Never animate entrances from scale(0). Start at scale(0.94) opacity(0) and settle at scale(1) opacity(1) over 180ms ease-out so surfaces feel grounded.',
    timingSpec: '180ms · ease-out (0.94 → 1)',
    interactionHint: 'Toggle open to compare',
    dos: [
      'Start scale between 0.92 and 0.96 paired with opacity 0.',
      'Use transform-origin aligned to the trigger button.',
    ],
    donts: [
      'Do not animate popovers from scale(0); they look inflatable and slow.',
      'Do not add rubbery overshoot to dense utility menus.',
    ],
    codeSnippet: `.popover {
  opacity: 0;
  transform: scale(0.94);
  transition: opacity 160ms ease-out, transform 180ms ease-out;
}
.popover[data-open="true"] { opacity: 1; transform: scale(1); }
@media (prefers-reduced-motion: reduce) {
  .popover { transform: none; transition: opacity 120ms ease; }
}`,
    tags: ['motion', 'emil-kowalski', 'popover', 'scale', 'ease-out'],
  },
  {
    id: 'loading-button-width-lock',
    title: 'Loading button width lock',
    category: 'micro-interactions',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Overlays a spinner inside a CSS grid stack so the button keeps its exact width and never shifts sibling controls.',
    whenToUse: 'Save buttons, checkout CTAs, invite forms, and toolbar actions.',
    prompt: 'Prevent loading buttons from resizing: stack label and spinner in the same CSS grid cell (grid-area: 1 / 1), hide the label with opacity-0 while busy, and preserve exact button width.',
    timingSpec: '0px width jump · 140ms fade',
    interactionHint: 'Click Save to compare',
    dos: [
      'Keep aria-busy="true" and disable duplicate submits while loading.',
      'Center the spinner inside the preserved label footprint.',
    ],
    donts: [
      'Do not swap "Save changes" for "…" and yank sibling Cancel buttons sideways.',
      'Do not rely solely on removing text content during loading.',
    ],
    codeSnippet: `<button className="inline-grid place-items-center" aria-busy={loading}>
  <span className={\`col-start-1 row-start-1 \${loading ? 'opacity-0' : ''}\`}>Save changes</span>
  {loading && <Spinner className="col-start-1 row-start-1" />}
</button>`,
    tags: ['button', 'loading', 'cls', 'vercel', 'layout-shift'],
  },
  {
    id: 'wrong-password-shake',
    title: 'Wrong-password horizontal shake',
    category: 'micro-interactions',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Triggers a damped horizontal shake (360ms) alongside red border focus and clear inline text when validation rejects input.',
    whenToUse: 'Passcode inputs, login forms, confirmation codes, and inline PIN dialogs.',
    prompt: 'When a passcode or login submit fails, pair the red ring and inline error text with a damped horizontal shake keyframe (0, -10, 10, -6, 6, -3, 0px over 360ms ease-out). Disable motion under prefers-reduced-motion.',
    timingSpec: '360ms · ease-out damped shake',
    interactionHint: 'Click Submit wrong code',
    dos: [
      'Always pair motion with color and text error messaging for accessibility.',
      'Re-trigger cleanly on repeated failed attempts by keying the animation class.',
    ],
    donts: [
      'Do not shake the entire page or modal card aggressively.',
      'Do not wipe the user typed input immediately during the shake.',
    ],
    codeSnippet: `@keyframes error-shake {
  0%, 100% { transform: translateX(0); }
  16% { transform: translateX(-10px); }
  33% { transform: translateX(10px); }
  50% { transform: translateX(-6px); }
  66% { transform: translateX(6px); }
  83% { transform: translateX(-3px); }
}
@media (prefers-reduced-motion: reduce) {
  .shake-error { animation: none; }
}`,
    tags: ['forms', 'error', 'shake', 'validation', 'auth'],
  },
  {
    id: 'zero-shift-bold-tabs',
    title: 'Zero-shift bold tabs (inline-grid)',
    category: 'micro-interactions',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Reserves bold text width using a hidden inline-grid ::after copy so active tab weight changes cause 0px layout shift.',
    whenToUse: 'Horizontal navigation bars, filter tabs, and segmented buttons that bold the active label.',
    prompt: 'Prevent bold active tabs from shifting neighbors: use display: inline-grid on each tab and render an invisible bold ::after pseudo-element using content: attr(data-text) in grid-area: 1 / 1.',
    timingSpec: '0px horizontal jitter',
    interactionHint: 'Click tabs & toggle fix',
    dos: [
      'Keep data-text synchronized with the visible button label.',
      'Use aria-hidden semantics implicitly (pseudo-elements are hidden from most readers, verify voiceover if duplicated).',
    ],
    donts: [
      'Do not leave neighboring buttons jumping sideways by 2-4px every tab switch.',
      'Do not hardcode brittle fixed pixel widths when text length varies.',
    ],
    codeSnippet: `.tab { display: inline-grid; }
.tab::after {
  content: attr(data-text);
  font-weight: 700; height: 0; overflow: hidden; visibility: hidden;
  grid-area: 1 / 1;
}`,
    tags: ['tabs', 'typography', 'cls', 'css', 'navigation'],
  },
  {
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
  },
];
