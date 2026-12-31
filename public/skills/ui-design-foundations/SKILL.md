---
name: ui-design-foundations
description: Authoritative design foundations, platform HIGs (Apple Liquid Glass, Material 3 Expressive, Fluent 2), Vercel Web Interface Guidelines, Emil Kowalski's 7 motion laws, OKLCH dark mode elevation physics, typography math, WCAG 2.2 AA, and Gestalt UX laws.
---

# UI Design Foundations & Platform HIGs

Use this skill alongside `skills/ui-craft-motion/SKILL.md`, `skills/ui-mobile-desktop/SKILL.md`, and `skills/ui-unslop/SKILL.md` to enforce concrete numeric rules instead of vague taste words.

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
