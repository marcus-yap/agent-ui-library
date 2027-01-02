---
name: ui-design-foundations
description: Authoritative design foundations, platform HIGs (Apple Liquid Glass, Material 3 Expressive, Fluent 2), Vercel Web Interface Guidelines, Emil Kowalski's 7 motion laws, OKLCH dark mode elevation physics, typography math, WCAG 2.2 AA, keyboard and touch, Gestalt UX laws, responsive layout, forms, tables, and AI interfaces.
---

# UI Design Foundations & Platform HIGs

Use concrete numeric rules instead of vague taste words. For motion, native patterns, and slop removal, use the `ui-craft-motion`, `ui-mobile-desktop`, and `ui-unslop` skills.

## 1. Apple HIG & Liquid Glass
- **Layer rule:** Apply translucent glass strictly to floating control & navigation chrome (tab bars, toolbars, sidebars, search islands) — NEVER to content cards, lists, or table cells.
- **Transparency fallback:** Always honor `prefers-reduced-transparency: reduce` with opaque tinted fills.
- **Targets:** `>= 44×44pt` min touch target (use invisible hit slop on small icons).
- **SF Pro Dynamic Type scale:** Large Title `34pt` Bold (`-1.05px`), Title 1 `28pt`, Title 2 `22pt`, Title 3 `20pt`, Headline `17pt` Semibold, Body `17pt` Regular baseline, Callout `16pt`, Subhead `15pt`, Footnote `13pt`, Caption 1 `12pt`, Caption 2 `11pt` iOS floor (`10pt` macOS).
- **macOS dialogs:** Commit action sits far right (`[Cancel] [Primary]`).

## 2. Google Material Design 3 & Expressive Motion
- **Targets:** `>= 48×48dp` min touch target.
- **Spring tokens:**
  - Fast Spatial: damping `~0.6`, stiffness `~800` (toggles, small controls).
  - Default Spatial: damping `~0.8`, stiffness `~380` (sheets, cards, active indicators).
  - Slow Spatial: damping `~0.8`, stiffness `~200` (full-screen expansions).
  - Effects Motion: critical damping `1.0`, zero overshoot (opacity, color, tonal tint).
- **Window Size Classes:** Compact `< 600dp` (bottom bar), Medium `600–839dp` (nav rail), Expanded `>= 840dp` (permanent drawer).

## 3. Microsoft Fluent 2 & Desktop OS
- At most **1 filled primary button** per dialog or view.
- Dialog commit order: **Windows left** (`[Save] [Cancel]`) vs **macOS right** (`[Cancel] [Save]`).
- Native system font stacks (`Segoe UI` / `SF Pro`) and **sentence case**.
- Modals: trap `Tab` / `Shift+Tab`, close on `Esc`, return focus to trigger.
- Spacing grid: `4px / 8px`.

## 4. Vercel Web Interface Guidelines & Emil Kowalski's 7 Laws
- Hit areas `>= 24px` desktop / `>= 44px` touch. Zero checkbox/label dead zone.
- Forms: never block `onPaste`; mobile `<input>` `font-size >= 16px` (prevents iOS Safari auto-zoom); `Enter` submits single-line, `⌘/Ctrl+Enter` submits `<textarea>`; `spellCheck={false}` on emails/codes/usernames; placeholders end with `…` + concrete example; focus first invalid field on failed submit; warn on unsaved changes.
- Loading buttons preserve label width via CSS grid stack. Store filter/tab state in URL query params. Use native `<a>`/`<Link>` (never `<div onClick>`).
- Motion: `:active` `scale(0.97)` (`160ms ease-out`); **never scale from `0`** (use `0.93–0.95 → 1`); instant subsequent tooltips after first delay; `ease-out` for entrances (never `ease-in`); origin-aware popovers; `< 300ms` budget (`0ms` on high-frequency daily actions); **never `transition: all`**; pause decorative loops `> 5s`.

## 5. OKLCH & Dark Mode Elevation Physics
- **Higher = Lighter:** Level 0 `#121212` → Level 1 `#1E1E1E` → Level 2 `#2D2D2D` → Level 3 `#383838`.
- Avoid pure `#000000` (OLED smear) and pure `#FFFFFF` body copy (halation). Target ~87% `#E4E4E7` body, ~60% `#A1A1AA` muted, ~38% disabled.
- Hover **lightens** in dark mode. Borders use translucent white hairlines `rgba(255,255,255,0.08–0.12)`.
- Author semantic palettes in `oklch(L% C H)` for uniform perceived lightness across hues.

## 6. Typography Math, 4pt/8pt Grid & Z-Index
- Reading measure: `45–75ch` (`65ch` sweet spot).
- Unitless line-height: headings `1.1–1.25`, body `1.5–1.6`. Fluid `clamp()` display scale.
- Concentric corners: `outerR = innerR + padding`.
- Strict Z-index scale: `0` base, `10` sticky, `100` popovers/tooltips, `200` drawers, `300` modals, `999` toasts/alerts.

## 7. WCAG 2.2 AA Accessibility
- `1.4.3` Text contrast: `>= 4.5:1` normal (`< 24px`), `>= 3:1` large (`>= 24px` or `>= 18.66px` bold).
- `1.4.11` Non-text UI contrast: `>= 3:1`.
- `1.4.10` Reflow at `320 CSS px`.
- `1.4.12` Text spacing overrides (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`) — use `min-height`.
- `2.4.11` Focus Not Obscured (`scroll-padding-top`).
- `2.5.8` Target Size: `>= 24×24px` min (`44×44px` enhanced).
- Never set `user-scalable=no` or `maximum-scale=1`.

## 8. Gestalt Principles & Laws of UX
- **Law of Proximity:** `4–6px` label-to-input vs `16–24px` between distinct fields.
- **Fitts's Law:** Big close targets for frequent actions.
- **Hick's Law:** Chunk choices; progressively disclose advanced controls.
- **Doherty Threshold:** Respond in `< 400ms` (optimistic UI / skeletons when network is slower).
- **Jakob's Law:** Respect familiar nav, search, and shortcut conventions.
- Apply Similarity, Common Region, Continuity, and Figure-Ground consistently.

## 9. Accent Color Systems & Non-AI Typography
- **60-30-10 surface balance:** Keep one restrained accent as the brightest focal point on the screen.
- **Accent polarity:** Warm canvas → cool accent, cool canvas → warm accent; dark page → bright accent, bright page → deep accent. Lower chroma to fix garish palettes.
- **OKLCH everywhere:** Build single-hue shades and `linear-gradient(... in oklch, ...)` so midpoints never turn muddy gray; use 6-stop eased alpha scrims over photography.
- **Non-AI typography:** Avoid overused defaults (`Inter`, `Roboto`, `Space Grotesk`, `Geist`, `Instrument Serif`, `Playfair Display`) on brand sites. Pick domain-fit Swiss (`Switzer`, `ABC Diatype`, `TWK Lausanne`), Editorial (`Tiempos`, `EB Garamond`, `Newsreader`), Friendly (`DM Sans`, `Nunito`), or Utilitarian (`IBM Plex Mono`, `Commit Mono`) families (`max 2`).
- **Proportional line-height:** Headlines `110%`, subheads `130%`, body `160%`; curly quotes; `text-underline-offset: 0.2em`; `sup { line-height: 0 }`; `text-box-trim` on badges/buttons; middle truncation for filenames.

## 10. Motion Vocabulary & Sync/Focus Choreography
- Always name the exact motion effect (e.g., `Pop-in`, `Stagger`, `Mask transition`, `Line draw`, `Arc path`, `Odometer`, `Text scramble`, `Light sweep`, `Impact shake`, `Exploded view`) + timing (`<300ms` controls, `150–250ms` dropdowns, `30ms` stagger).
- **4 Choreography Pillars:** `Hold`, `Story`, `Sync` (reveal steps on trigger — never all 5 at once), and `Focus` (one highlight/target at a time; clear old focus before moving).
- **Mobile web CSS floor:** `>=16px` inputs, `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation`, `overscroll-behavior: contain`, `enterkeyhint="send"`, `inputmode="numeric"`, `scroll-snap-type: x mandatory`, and `100dvh` (with `100vh` fallback).

## 11. Production CSS & Form Baseline
- Set `scrollbar-gutter: stable` on `html`, `text-wrap: balance` on headings, and `text-wrap: pretty` on paragraphs.
- App shells use `min-height: 100dvh` with a `100vh` fallback. Modal and drawer bodies use `overscroll-behavior: contain`. Bottom bars use `padding-bottom: max(12px, env(safe-area-inset-bottom))`.
- Send one `Idempotency-Key` with each submit, so that a double click or a retry never charges twice.

## 12. Responsive & Adaptive Layout
- Design for the space, not for named devices. Check width and height. Add a rule for short screens (`max-height: 480px`).
- Use media queries for the page shell and container queries for reusable components.
- Use `repeat(auto-fit, minmax(min(100%, 16rem), 1fr))` for fluid grids, and `min-width: 0` on children with long text.
- Check `320×568`, `390×664`, `844×390`, `768×1024`, and `1280×720`.

## 13. Keyboard, Focus & Screen Readers
- Use native elements first. Add ARIA only when no native element fits.
- Enter and Space activate, Escape closes the top layer, and arrow keys move inside tabs, menus, and radio groups. Each composite widget has one tab stop.
- Dialogs move focus in, keep Tab inside, and return focus to the control that opened them.
- Put results that appear elsewhere in a `role="status"` element that is already in the page.

## 14. Touch & Gestures
- Each drag, swipe, pinch, and long press has an alternative with one tap and with the keyboard.
- Start a drag after `6–10px`. Act above about `110px` or `0.5px/ms` in the same direction. Otherwise spring back in `200–300ms`.
- Set `touch-action: pan-y` on sideways swipes. Never block or snap the main page scroll, except for one soft stop after a full-screen hero that a single flick passes.

## 15. Forms & Validation
- Give each input a visible `<label>`. A placeholder is an example, never a label.
- Validate on submit. Clear an error as soon as the value is valid. Put the error next to its field, with `aria-describedby` and `aria-invalid="true"`.
- On a failed submit, keep all values and focus the first invalid field. Keep the submit button enabled.

## 16. AI & Agent Interfaces
- Follow new text only while the user is at the bottom. If they scroll up, show "Jump to latest".
- Replace Send with Stop during generation. Keep the partial output and the prompt.
- Show tool activity as real steps. Ask for approval before an action that deletes, pays, sends, publishes, or shares data.
- Treat model output as untrusted: sanitize HTML, and do not load remote images automatically.

## 17. Tables & Data Display
- Use `<table>` with `<caption>`, `<th scope="col">`, and `<th scope="row">`. Align numbers to the end with `tabular-nums`.
- Sort with a `<button>` inside the `<th>`, and set `aria-sort` on the sorted column only.
- On small screens, scroll the table in its own region, or use cards to find one record. Separate the zero, not set, loading, no results, and failed states.

## Full Chapters

Each chapter has more rules and a way to check them.

<!-- AUTO:INDEX:START -->
- [Apple HIG & Liquid Glass](https://uimd.dev/hig/apple-hig-liquid-glass.md)
- [Material Design 3 & M3 Expressive](https://uimd.dev/hig/material-design-3-expressive.md)
- [Microsoft Fluent 2 & Desktop OS](https://uimd.dev/hig/fluent-2-desktop-conventions.md)
- [Vercel Web Interface Guidelines & 7 Motion Laws](https://uimd.dev/hig/vercel-web-interface-guidelines.md)
- [OKLCH & Dark Mode Elevation Physics](https://uimd.dev/hig/oklch-color-dark-mode.md)
- [Typography Math, 4pt/8pt Grid & Z-Index](https://uimd.dev/hig/typography-spacing-zindex.md)
- [WCAG 2.2 AA Accessibility Checklist](https://uimd.dev/hig/wcag-22-accessibility.md)
- [Keyboard, Focus & Screen Readers](https://uimd.dev/hig/keyboard-focus-screen-readers.md)
- [Touch & Gestures](https://uimd.dev/hig/touch-and-gestures.md)
- [Gestalt Principles & Laws of UX](https://uimd.dev/hig/gestalt-laws-of-ux.md)
- [Accent Color Systems & Non-AI Typography](https://uimd.dev/hig/accent-color-and-non-ai-typography.md)
- [Motion Vocabulary & Sync/Focus Choreography](https://uimd.dev/hig/motion-vocabulary-and-sync-rules.md)
- [Production CSS & Form Baseline](https://uimd.dev/hig/production-css-baseline.md)
- [Responsive & Adaptive Layout](https://uimd.dev/hig/responsive-adaptive-layout.md)
- [Forms & Validation](https://uimd.dev/hig/forms-and-validation.md)
- [AI & Agent Interfaces](https://uimd.dev/hig/ai-agent-interfaces.md)
- [Tables & Data Display](https://uimd.dev/hig/tables-data-display.md)
<!-- AUTO:INDEX:END -->
