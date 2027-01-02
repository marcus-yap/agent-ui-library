---
name: ui-mobile-desktop
description: Native-feeling mobile (iOS & Android) and desktop (macOS & Windows) UI craft patterns, gestures, ergonomics, and platform conventions. Use when building responsive mobile web apps, PWAs, React Native, SwiftUI, Jetpack Compose, Electron, Tauri, or dense desktop workspaces.
---

# Mobile & Desktop UI Craft

## Mobile Craft (iOS & Android)

- **iOS rubber-band overscroll:** `~0.5×` logarithmic pull resistance past list limits with `320ms` spring snap-back (signals boundary state).
- **Pull-to-refresh spring:** fill arc progress toward ~`52px` threshold, show spinner during fetch, spring cleanly back without wiping rows.
- **Dynamic Island morph:** persistent capsule morphing width/height/radius between live activity states (`cubic-bezier(0.34, 1.32, 0.64, 1)`).
- **Swipe-to-reveal rows:** drag left to expose Archive/Delete (`>=56px` thumb targets) with Undo fallback; never make swipe the sole action path.
- **Floating mobile tab bar:** pill bottom bar auto-hides on scroll down, returns immediately on scroll up, clears `env(safe-area-inset-bottom)`.
- **Multi-detent bottom sheet:** snap stops at ~`25% / 55% / 90%` height (`presentationDetents` on SwiftUI, `Vaul` on web, `ModalBottomSheet` on Compose).
- **Long-press context peek:** hold ~`320ms` to blur backdrop, lift tile slightly, and show compact action menu (always keep a tap alternative).
- **Thumb-zone ergonomics:** place primary CTAs in the bottom 40% thumb arc, rare/destructive actions higher up.
- **Material 3 origin ripple:** radial ripple expands from exact pointerdown `(x, y)` coordinates and cleans up cleanly.
- **FAB morphing speed dial:** rotate `+` by `45°` into `×` and stagger 2–4 labeled quick actions upward.
- **Double-tap coordinate zoom:** anchor `transform-origin` directly to tapped coordinates (`px%, py%`).
- **Scroll-snap wheel picker:** `scroll-snap-type: y mandatory` with center highlight band and gradient fade mask.
- **Passkey / biometric sheet:** crisp Ready → Scanning → Verified morph with visible passcode fallback.
- **Snackbar vs. top banner:** bottom snackbar (above tab bar) for reversible confirmations with Undo; top banner (clearing status bar) only for incoming alerts.
- **Touch targets:** minimum `44×44pt` (iOS) / `48×48dp` (Android); disable hover/magnetic/custom-cursor effects on `@media (pointer: coarse)`.

## Desktop Craft (macOS & Windows)

- **Resizable split pane:** thin 1px visual divider with 8–12px hit rail, min/max clamps (`25%–75%`), double-click resets `50/50`, persist ratios.
- **Scrubbable numeric input:** Figma-style `cursor: ew-resize` drag on labels (`Shift` = `10×` step), `tabular-nums`, keep direct typing active.
- **Right-click context menu:** pointer-anchored, clamped inside viewport edges, hairline separators, shortcuts flush right; never break native Copy/Paste in inputs.
- **Keyboard master-detail (`j`/`k`):** instant `0ms` preview updates; guard single-key shortcuts when inputs/textareas have focus.
- **Command bar with action footer:** Raycast-style bottom footer (`↵ Open` · `⌘K Actions`) separating primary action from secondary commands.
- **Marquee lasso multi-select:** drag translucent selection rect across empty canvas (`select-none`) testing AABB intersection live.
- **Full-window file dropzone:** raise calm inset overlay on dragenter using integer depth counter to eliminate child flicker.
- **Collapsible sidebar & hover-peek:** collapse to maximize workspace; edge hover floats drawer cleanly without reflowing main content.
- **macOS dock magnification:** cosine scale interpolation (`1.0–1.42×`) anchored at `transform-origin: bottom center`.
- **Undo / Redo history stack (`⌘Z` / `⌘⇧Z`):** explicit snapshot stack clearing redo branch on new edits; ignore inside text inputs.
- **Inactive window dimming:** desaturate window chrome lights and soften shadow on blur while keeping content readable.
- **Quiet status bar progress:** compact `24px` footer bar for branch, sync state, and click-to-inspect activity popover.

## Full Specs for Each Pattern

Read `https://uimd.dev/patterns/<id>.md` for the timing, rules, accessibility notes, and code of one pattern.

<!-- AUTO:INDEX:START -->
- **Mobile Craft (iOS & Android):** `ios-rubber-band-overscroll`, `pull-to-refresh-spring`, `dynamic-island-morph`, `swipe-row-actions`, `floating-tab-bar`, `bottom-sheet-detents`, `long-press-context-peek`, `thumb-zone-ergonomics`, `material-ripple-feedback`, `fab-speed-dial`, `double-tap-zoom-media`, `haptic-tick-wheel-picker`, `biometric-auth-sheet`, `mobile-snackbar-vs-banner`, `liquid-glass-control-layer`, `adaptive-nav-breakpoints`, `container-query-card`, `apple-large-title-collapse`
- **Desktop Craft (macOS & Windows):** `resizable-split-pane`, `sortable-sticky-table`, `figma-number-scrubber`, `desktop-context-menu`, `bulk-action-bar`, `vim-master-detail-list`, `resizable-table-columns`, `raycast-action-bar`, `desktop-marquee-selection`, `window-file-dropzone`, `date-range-picker`, `collapsible-sidebar-rail`, `macos-dock-magnification`, `undo-redo-history-stack`, `inactive-window-dimming`, `status-bar-background-sync`, `platform-dialog-button-order`, `unsaved-changes-guard`, `theme-switch-no-transition-flash`, `infinite-canvas-pan-zoom`, `radial-pie-menu`
<!-- AUTO:INDEX:END -->
