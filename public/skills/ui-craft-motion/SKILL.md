---
name: ui-craft-motion
description: High-craft UI micro-interactions, spatial transitions, easing curves, springs, and drag physics. Use when adding or refining buttons, toggles, icons, tabs, modals, drag-and-drop, scroll effects, or page transitions.
---

# UI Craft & Motion

Request and build interactions by exact name. Default to live CSS `transform` and `opacity` transitions. Reserve `<canvas>` only for pixel/particle effects.

## Duration & Curve Tokens

- **Active press:** `100ms ease-out` (`scale(0.97)`)
- **Micro swap:** `160–180ms ease-out` (icon swaps, hover lifts)
- **Standard transition:** `220–260ms cubic-bezier(0.22, 1, 0.36, 1)` (tabs, chevrons, popovers)
- **Modal / drawer enter:** `220–240ms cubic-bezier(0.16, 1, 0.3, 1)`
- **Modal / drawer exit:** `120–140ms ease-in` (~40% faster than enter)
- **Overshoot / badge pop:** `320ms cubic-bezier(0.34, 1.56, 0.64, 1)` (use sparingly)
- **Linear:** spinners, progress bars, and continuous color cycles only

## Tactile Controls (ask for these by name)

- **Squash and stretch toggle:** stretch `scaleX(1.36) scaleY(0.76)` mid-travel, settle at `1:1`
- **Overshoot toggle:** slight spring overshoot via `cubic-bezier(0.34, 1.56, 0.64, 1)`
- **Ring to checkbox:** ring fill followed by SVG `stroke-dashoffset` checkmark draw
- **Icon swap:** stacked icons crossfade opacity + scale + rotate
- **Morphing icons:** single SVG geometry rotates lines (e.g., hamburger → `X`)
- **Flipping chevron:** rotate `180deg` synced with `grid-template-rows: 0fr -> 1fr`
- **Icon to search bar:** expand icon pill to input on click, auto-focus, collapse on `Esc`
- **Magnetic button:** translate toward pointer delta (clamped to `±10px`)
- **Rim glow button:** single rotating conic-gradient masked inside `1.5px` padding
- **Hue rotation:** slow `hue-rotate(0 -> 360deg)` accent cycle
- **Magnetic slider:** free drag during pointerdown, snap on release to discrete stop
- **Diagonal badge pop:** slide diagonally from icon corner with overshoot
- **Sliding segmented control:** one shared pill indicator translates between options
- **Copy-to-clipboard morph:** swap icon + `"Copied"` label for `1500ms` with fixed min-width
- **Hold-to-confirm:** fill progress over `1.1–1.2s` on destructive actions

## Spatial Motion & Physics

- **Arc paths:** split X and Y easing curves on nested wrappers (e.g., add-to-cart)
- **Stagger / staggered fade-in:** `35–55ms` per sibling step; cap total wait under `350ms`
- **Genie effect:** set `transform-origin` to dock button corner on minimize
- **Physics drag & drop:** tilt `clamp(vx * 14, -15, 15)` degrees using pointer velocity
- **Gap-opening reorder:** displace sibling rows with `transform` only
- **Bending photo zoom / blurred page slide / ease-out resize / stacking banners**
- **Gravity dissolve (`<canvas>`):** sample pixels to falling particles on playful deletes
- **View transitions:** wrap route/layout swaps in `document.startViewTransition` with fallback
- **Shared-element FLIP:** measure First/Last rects, invert via transform, play to identity
- **Interruptible animations:** use CSS transitions so rapid clicks retarget mid-flight
- **Swipe-to-dismiss sheets & predictive back:** drag gestures with rubber-band resistance
- **Origin-aware popovers:** scale from the exact trigger corner, not center
- **Scroll reveal (`IntersectionObserver`, unobserve once), sticky frosted nav, tilt card, cursor spotlight, smooth scroll, back-to-top, scoped custom cursor**

## Mandatory Safety Rules

- Wrap decorative/spatial motion inside `@media (prefers-reduced-motion: no-preference)` or replace slides with `140ms` opacity crossfades under `reduce`.
- Never disable pointer interaction while a transition finishes.
- Disable hover/magnetic/custom-cursor tracking on `@media (pointer: coarse)`.

## Full Specs for Each Pattern

Read `https://uimd.dev/patterns/<id>.md` for the timing, rules, accessibility notes, and code of one pattern.

<!-- AUTO:INDEX:START -->
- **Micro-Interactions & Tactile Controls:** `squash-and-stretch-toggle`, `overshoot-toggle`, `ring-to-checkbox`, `icon-swap`, `morphing-icons`, `flipping-chevron`, `icon-to-search-bar`, `magnetic-button`, `rim-glow-button`, `hue-rotation`, `magnetic-slider`, `momentum-dial`, `diagonal-badge-pop`, `active-press-scale`, `sliding-segmented-control`, `copy-to-clipboard-morph`, `hold-to-confirm`, `slot-light-pulse`, `never-scale-from-zero`, `loading-button-width-lock`, `wrong-password-shake`, `zero-shift-bold-tabs`, `apple-finish-swatch-switcher`
- **Spatial Motion, Transitions & Physics:** `arc-paths`, `staggered-fade-in`, `genie-effect`, `physics-drag-and-drop`, `gap-opening-reorder`, `make-room-overshoot`, `bending-photo-zoom`, `blurred-page-slide`, `ease-out-resize`, `gravity-dissolve`, `pixel-dissolve-swap`, `view-transitions`, `swipe-to-dismiss-sheets`, `interruptible-animations`, `predictive-back`, `scroll-reveal`, `tilt-card`, `sticky-frosted-nav`, `back-to-top-button`, `custom-cursor`, `asymmetric-enter-exit`, `origin-aware-popover`, `spring-vs-easing-curves`, `shared-element-flip`, `reduced-motion-fallback`, `progressive-blur-header`, `before-after-slider`, `animated-beam-flow`, `marquee-edge-fade`, `depth-layered-hero-type`, `css-scroll-timeline-progress`, `css-anchor-flip-popover`, `fluted-glass-refraction`, `step-directional-slide`, `hero-scroll-resistance-snap`, `apple-sticky-scroll-scrub`, `scroll-text-highlight-reveal`, `scroll-card-depth-stack`, `scroll-horizontal-parallax`, `apple-carousel-progress-pill`, `apple-floating-closer-look-bar`, `border-tracking-grid`, `stripe-animated-mesh-canvas`, `image-accordion`
<!-- AUTO:INDEX:END -->
