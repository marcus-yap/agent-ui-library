---
name: ui-product-polish
description: Production UX and frontend engineering polish including loading performance, optimistic updates, SWR, keyboard ergonomics, accessibility, typography, and resilient forms. Use when building web apps, dashboards, forms, tables, or navigation menus.
---

# UI Product Polish

## Loading & Perceived Performance

- **Edge glow:** subtle perimeter conic glow only while active processing runs.
- **Dot field reveal (`<canvas>`):** async twinkling dots before media loads.
- **Dot matrix loaders:** 4×4 matrix reused across wave, pulse, spiral, and corner patterns.
- **Reasoning scroll:** fixed-height log masked top/bottom with `mask-image: linear-gradient`.
- **Text morph / Odometer:** vertical digit reels paired with `tabular-nums`.
- **Skeleton loaders:** match real layout heights closely to avoid layout shift.
- **BlurHash placeholders (`<canvas>`):** immediate color field fading into sharp image.
- **Optimistic updates + rollback:** update at `0ms`, sync in background, revert on failure with inline `Retry`.
- **Stale-while-revalidate:** show cached data at `0ms` while silently refreshing.
- **Pre-rendering / hover prefetch:** fetch on `onPointerEnter` and `onFocus`.
- **Undo toasts:** perform reversible archives immediately with a timed `Undo` bar.
- **Delayed spinner threshold:** wait `200ms` before showing a spinner to avoid flashes on fast responses.
- **Actionable empty states:** one clear sentence + single primary button.

## Navigation, Menus & Ergonomics

- **Command menu (`⌘K`):** instant local filter, `↑ ↓ Enter Esc`, shortcut hints.
- **Shortcut hints:** right-aligned `<kbd>` badges matching OS (`⌘` vs `Ctrl`).
- **Traveling tooltip:** one shared tooltip glides across hovered toolbar icons.
- **Dropdown menus:** origin-anchored, hairline separator before destructive actions, `Esc` dismiss.
- **Amazon safe triangle:** keep submenus open while pointer moves diagonally toward them.
- **Hit slop:** expand visual 16–20px icons to `44×44px` hit areas via `::after { inset: -12px }`.
- **Safe area insets:** `viewport-fit=cover` + `padding-bottom: max(12px, env(safe-area-inset-bottom))`.
- **Roving tabindex:** one `Tab` stop per toolbar; arrows move focus inside.
- **Focus-visible polish:** clear `2px` offset ring on `:focus-visible`; never remove outlines globally.
- **Scroll lock without shift:** `scrollbar-gutter: stable`.
- **Scroll-shadow sticky header:** flat at `scrollTop === 0`, subtle divider/shadow once scrolled.

## Typography, Forms & Surface Details

- **Tabular numbers:** `font-variant-numeric: tabular-nums` on timers, metrics, and prices.
- **Balanced headlines:** `text-wrap: balance` on short titles; `text-wrap: pretty` on body copy.
- **Continuous corners:** selective superellipse curvature on hero icons and focal frames.
- **Concentric border radii:** `outerRadius = innerRadius + padding`.
- **Optical icon alignment:** shift asymmetric triangles (`Play`) ~`2px` right inside circles.
- **Hairline translucent borders:** `box-shadow: 0 0 0 1px rgba(17,17,19,0.08)` instead of harsh solid gray lines.
- **One-time code autofill:** `inputMode="numeric"`, `autoComplete="one-time-code"`, full paste support, never `type="number"`.
- **Idempotency keys:** send a stable `Idempotency-Key` UUID header per submit intent.
- **Blur-time validation:** validate on blur, clear immediately once input becomes valid.
- **Auto-growing textarea:** expand with content up to a sensible max-height.

## Full Specs for Each Pattern

Read `https://uimd.dev/patterns/<id>.md` for the timing, rules, accessibility notes, and code of one pattern.

<!-- AUTO:INDEX:START -->
- **Loading, Perceived Performance & Feedback:** `edge-glow`, `dot-field-reveal`, `dot-matrix-loaders`, `reasoning-scroll`, `streaming-answer-stop`, `text-morph`, `odometer`, `skeleton-loaders`, `skeleton-sweep-reveal`, `blurhash-placeholders`, `optimistic-updates`, `upload-progress-retry`, `button-to-progress-bar`, `stale-while-revalidate`, `pre-rendering`, `undo-toasts`, `load-more-vs-infinite-scroll`, `delayed-spinner-threshold`, `actionable-empty-state`, `optimistic-error-rollback`, `sonner-stacked-toasts`, `ai-starter-prompt-chips`, `ai-tool-call-steps`, `origin-aware-citation-popover`, `toast-pause-on-hover`, `smart-chat-auto-scroll`, `border-beam`, `thinking-orbs`
- **Navigation, Menus & Ergonomics:** `command-menu`, `shortcut-hints`, `traveling-tooltip`, `dropdown-menus`, `priority-plus-tabs`, `stretch-tab-indicator`, `amazon-safe-triangle`, `hit-slop`, `breadcrumb-overflow`, `roving-tabindex`, `focus-visible-polish`, `scroll-shadow-sticky-header`, `checkbox-no-dead-zone`, `url-synced-filter-state`, `alignment-line-reduction`, `zero-flicker-hover-gaps`, `details-fragment-deep-link`, `brushing-and-linking`, `notion-slash-command-menu`, `create-menu-morph`
- **Typography, Forms & Surface Details:** `tabular-numbers`, `continuous-corners`, `one-time-code-autofill`, `async-combobox`, `concentric-border-radii`, `optical-icon-alignment`, `hairline-translucent-borders`, `blur-time-validation`, `form-error-summary`, `password-requirements`, `auto-growing-textarea`, `character-counter`, `pretty-wrap-and-ste-copy`, `inline-click-to-rename`, `multi-select-tokens`, `cmd-enter-textarea-submit`, `dark-mode-elevation-ladder`, `concrete-proof-card`, `emotion-driven-captions`, `middle-truncation-filenames`, `eased-scrim-gradient`, `oklch-vs-rgb-gradient`, `optical-cap-height-trim`, `rounded-gradient-border-area`
<!-- AUTO:INDEX:END -->
