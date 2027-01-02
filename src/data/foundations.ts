import type { FoundationChapter } from '../types/catalog';

export const FOUNDATION_CHAPTERS: FoundationChapter[] = [
  {
    id: 'apple-hig-liquid-glass',
    title: 'Apple HIG & Liquid Glass',
    shortTitle: 'Apple HIG',
    category: 'platform-hig',
    platforms: ['mobile', 'desktop'],
    authority: 'Apple Human Interface Guidelines (iOS 26 / macOS)',
    summary:
      'Translucent Liquid Glass belongs strictly on the floating control layer — never content cards. Enforce 44×44pt targets, SF Pro Dynamic Type, and Reduce Transparency fallbacks.',
    whenToApply: 'iOS, iPadOS, macOS native apps, responsive PWAs, and Apple-inspired web utilities.',
    metrics: [
      { label: 'Min touch target', value: '44 × 44 pt', note: 'Expand via hit slop on small glyphs' },
      { label: 'Large Title', value: '34 pt Bold', note: 'Tracking -1.05px' },
      { label: 'Title 1 / 2 / 3', value: '28 / 22 / 20 pt', note: 'Section hierarchy' },
      { label: 'Headline / Body', value: '17 pt', note: 'Semibold headline · Regular body baseline' },
      { label: 'Callout / Subhead', value: '16 / 15 pt', note: 'Secondary cards & list subtitles' },
      { label: 'Footnote / Caption', value: '13 / 12 / 11 pt', note: '11pt iOS floor (10pt macOS)' },
      { label: 'macOS dialog commit', value: 'Far right', note: '[Cancel] [Primary]' },
    ],
    rules: [
      {
        rule: 'Use Liquid Glass on the control and navigation layer only.',
        rationale: 'Floating tab bars, toolbars, sidebars, and search islands lift above scrolling content. Glass on content cards lowers contrast and kills hierarchy.',
        bad: 'Frosted blur card behind every article row and pricing box',
        good: 'Solid high-contrast content cards below one floating glass tab bar',
      },
      {
        rule: 'Always provide a solid Reduce Transparency fallback.',
        rationale: 'Users with low vision or bright glare enable Reduce Transparency. Controls must remain readable as opaque tinted surfaces.',
      },
      {
        rule: 'Align Dynamic Type from Body (17pt) and enforce 11pt iOS / 10pt macOS floor.',
        rationale: 'Sub-11pt labels break legibility on handheld screens and fail accessibility scaling checks.',
      },
      {
        rule: 'Place macOS dialog commit buttons on the far right.',
        rationale: 'Muscle memory on macOS expects Cancel left of the primary action, matching system sheets and Finder alerts.',
        bad: '[Save] [Cancel] on macOS',
        good: '[Cancel] [Save] on macOS',
      },
    ],
    pitfalls: [
      'Stacking glass-on-glass panels until text contrast collapses below 4.5:1.',
      'Shipping 24px icon buttons without invisible padding to reach 44×44pt.',
      'Ignoring env(safe-area-inset-bottom) on floating bottom tab bars.',
    ],
    agentRules: `## Apple HIG & Liquid Glass Rules
- Apply translucent glass/blur strictly to floating navigation & control chrome (tab bars, toolbars, sidebars, search islands) — NEVER to content cards, lists, or table cells.
- Provide an opaque surface fallback for \`prefers-reduced-transparency: reduce\` and high-contrast modes.
- Maintain >= 44×44pt interactive touch targets on touch screens (expand small icons with hit slop).
- Follow SF Pro Dynamic Type scale: Large Title 34pt Bold (-1.05px), Title 1 28pt, Title 2 22pt, Title 3 20pt, Headline 17pt Semibold, Body 17pt Regular, Callout 16pt, Subhead 15pt, Footnote 13pt, Caption 1 12pt, Caption 2 11pt min (10pt macOS).
- Place macOS confirmation buttons far right: [Cancel] [Primary].`,
    sourceUrl: 'https://developer.apple.com/design/human-interface-guidelines/',
    sourceLabel: 'Apple Human Interface Guidelines',
    tags: ['apple', 'hig', 'liquid-glass', 'ios', 'macos', 'dynamic-type', '44pt'],
  },
  {
    id: 'material-design-3-expressive',
    title: 'Material Design 3 & M3 Expressive',
    shortTitle: 'Material 3',
    category: 'platform-hig',
    platforms: ['mobile', 'web'],
    authority: 'Google Material Design 3 / Expressive Motion',
    summary:
      'Use spring physics tokens (spatial vs. critically damped effects), 48×48dp touch targets, and adaptive Window Size Classes to reshape navigation cleanly from phone to desktop.',
    whenToApply: 'Android apps, responsive web apps, PWAs, and multi-breakpoint dashboards.',
    metrics: [
      { label: 'Min touch target', value: '48 × 48 dp', note: 'Android baseline target' },
      { label: 'Fast Spatial spring', value: 'ζ 0.6 · k 800', note: 'Small controls, switches, icons' },
      { label: 'Default Spatial spring', value: 'ζ 0.8 · k 380', note: 'Sheets, cards, nav indicators' },
      { label: 'Slow Spatial spring', value: 'ζ 0.8 · k 200', note: 'Full-screen expansions' },
      { label: 'Effects Motion', value: 'ζ 1.0 (critical)', note: 'Zero overshoot on opacity & color' },
      { label: 'Compact class', value: '< 600 dp', note: 'Bottom navigation bar' },
      { label: 'Medium / Expanded', value: '600–839 / ≥ 840 dp', note: 'Nav rail / permanent drawer' },
    ],
    rules: [
      {
        rule: 'Separate Spatial springs from Effects Motion.',
        rationale: 'Position and scale may overshoot slightly for physical warmth, but opacity and color must critically damp (1.0) so values never flash or clip.',
        bad: 'Applying bounce easing to background fade opacity',
        good: 'Spatial spring (ζ 0.8, k 380) for slide + critical damping (ζ 1.0) for fade',
      },
      {
        rule: 'Switch navigation chrome at M3 Window Size Classes.',
        rationale: 'Stretching a bottom tab bar across a 1280px screen wastes reachability; collapsing a sidebar onto a 390px phone hides content.',
        bad: 'Fixed left sidebar squeezed onto mobile or wide bottom bar on desktop',
        good: 'Compact (<600dp) bottom bar · Medium (600–839dp) rail · Expanded (≥840dp) drawer',
      },
      {
        rule: 'Guarantee 48×48dp tap targets with clear separation.',
        rationale: 'Fingers cover roughly 8–10mm of glass; 48dp prevents fat-finger misses during one-handed use.',
      },
      {
        rule: 'Use tonal elevation shifts instead of dark fuzzy shadows.',
        rationale: 'Subtle stepped container fills stay calm in both light and dark themes and improve visual parsing.',
      },
    ],
    pitfalls: [
      'Mixing bouncy springs onto opacity fades or color transitions.',
      'Skipping the Medium (600–839dp) rail breakpoint so tablets get awkward stretched mobile tabs.',
      'Hardcoding tiny 28dp Android buttons.',
    ],
    agentRules: `## Material Design 3 & Expressive Rules
- Enforce >= 48×48dp interactive touch targets on Android/mobile layouts.
- Split motion tokens into Spatial vs Effects:
  - Fast Spatial (damping ~0.6, stiffness ~800): small controls & toggles.
  - Default Spatial (damping ~0.8, stiffness ~380): sheets, cards, indicators.
  - Slow Spatial (damping ~0.8, stiffness ~200): large view transitions.
  - Effects Motion (critical damping 1.0, zero overshoot): opacity, color, elevation tints.
- Adapt navigation across Window Size Classes:
  - Compact (< 600dp): bottom navigation bar.
  - Medium (600–839dp): compact navigation rail.
  - Expanded (>= 840dp): permanent side drawer.`,
    sourceUrl: 'https://m3.material.io/',
    sourceLabel: 'Google Material Design 3',
    tags: ['material', 'm3', 'expressive', 'android', 'springs', 'breakpoints', '48dp'],
  },
  {
    id: 'fluent-2-desktop-conventions',
    title: 'Microsoft Fluent 2 & Desktop OS',
    shortTitle: 'Fluent 2 / OS',
    category: 'platform-hig',
    platforms: ['desktop', 'web'],
    authority: 'Microsoft Fluent 2 + macOS / Windows HIG',
    summary:
      'Match native desktop conventions: one primary action per view, platform-correct dialog button order (Windows left vs. macOS right), system fonts, sentence case, and strict modal focus trapping.',
    whenToApply: 'Electron/Tauri apps, Windows/macOS desktop utilities, admin consoles, and SaaS modals.',
    metrics: [
      { label: 'Primary CTA / view', value: '1 max', note: 'Clear visual focal point' },
      { label: 'Windows commit order', value: 'Left', note: '[Save] [Cancel]' },
      { label: 'macOS commit order', value: 'Right', note: '[Cancel] [Save]' },
      { label: 'System fonts', value: 'Segoe UI / SF Pro', note: 'Zero webfont flash on desktop' },
      { label: 'Casing standard', value: 'Sentence case', note: 'Buttons, titles, menus' },
      { label: 'Spacing grid', value: '4px / 8px', note: 'Consistent toolbar rhythm' },
    ],
    rules: [
      {
        rule: 'Limit every dialog or view to one primary filled button.',
        rationale: 'Multiple primary buttons create decision hesitation and violate desktop visual hierarchy.',
        bad: 'Three equally loud solid blue buttons in one modal footer',
        good: 'One filled primary button paired with quiet secondary/outline actions',
      },
      {
        rule: 'Honor platform dialog button order.',
        rationale: 'Windows places affirmative commit on the left ([Save] [Cancel]); macOS places it on the far right ([Cancel] [Save]).',
      },
      {
        rule: 'Trap Tab / Shift+Tab inside modals, dismiss on Esc, and restore focus.',
        rationale: 'Desktop keyboard users lose their place immediately if Tab leaks behind a backdrop or closing drops focus to body.',
      },
      {
        rule: 'Use sentence case and native OS font stacks for desktop chrome.',
        rationale: 'Sentence case scans faster in dense menus, and system fonts inherit native hinting and ClearType clarity.',
      },
    ],
    pitfalls: [
      'Putting two filled primary buttons side-by-side inside a confirmation dialog.',
      'Forgetting to return keyboard focus to the trigger button after closing a modal.',
      'Mixing macOS ⌘ labels on Windows without detecting Ctrl.',
    ],
    agentRules: `## Fluent 2 & Desktop OS Rules
- Use at most 1 filled primary button per dialog or toolbar group.
- Match platform dialog button order when targeting native desktop:
  - Windows / Fluent 2: [Primary] [Cancel] (left-first).
  - macOS / HIG: [Cancel] [Primary] (right-first).
- Use native system font stacks (SF Pro on macOS, Segoe UI on Windows) and sentence case for menus/buttons/headings.
- Every modal must trap Tab/Shift+Tab, close on Escape, and restore focus to the triggering element.
- Align dense desktop chrome strictly to a 4px / 8px grid.`,
    sourceUrl: 'https://fluent2.microsoft.design/',
    sourceLabel: 'Microsoft Fluent 2 Design System',
    tags: ['fluent', 'windows', 'macos', 'desktop', 'dialogs', 'focus-trap', 'os'],
  },
  {
    id: 'vercel-web-interface-guidelines',
    title: 'Vercel Web Interface Guidelines & 7 Motion Laws',
    shortTitle: 'Web & Motion Laws',
    category: 'web-interface',
    platforms: ['web', 'desktop', 'mobile'],
    authority: 'Vercel Web Interface Guidelines + Emil Kowalski',
    summary:
      'High-signal production engineering rules for web forms, hit areas, URL state, native links, and fast tactile motion (<300ms, never scale from 0, zero animation on repeated daily actions).',
    whenToApply: 'Every React/Next.js/Vite web app, SaaS workspace, form flow, and UI code review.',
    metrics: [
      { label: 'Desktop / Touch target', value: '≥24px / ≥44px', note: 'Zero label-checkbox dead zone' },
      { label: 'Mobile input floor', value: '≥ 16px', note: 'Prevents iOS Safari auto-zoom' },
      { label: 'Entrance scale start', value: '0.93–0.95 → 1', note: 'Never scale(0)' },
      { label: 'Active press feedback', value: 'scale(0.97)', note: '160ms ease-out' },
      { label: 'UI motion budget', value: '< 300ms', note: '0ms on high-frequency daily actions' },
      { label: 'Looping decoration', value: 'Pause > 5s', note: 'Respect reduced motion' },
    ],
    rules: [
      {
        rule: 'Never scale entrances from 0 — start at 0.93–0.95 with opacity.',
        rationale: 'Scaling from 0 makes UI elements look like cartoons popping out of a singularity instead of physical surfaces settling into place.',
        bad: 'transform: scale(0) -> scale(1)',
        good: 'transform: scale(0.94) -> scale(1) + opacity 0 -> 1',
      },
      {
        rule: 'Use ease-out for entrances, origin-aware popovers, and instant subsequent tooltips.',
        rationale: 'ease-in feels sluggish at the start of interaction. Tooltips delay once on entry, then switch instantly while scanning a toolbar.',
      },
      {
        rule: 'Lock forms for ergonomics: >=16px mobile inputs, never block paste, spellCheck={false} on codes/emails.',
        rationale: 'Prevents iOS viewport zoom jumps, respects password managers, and avoids red squiggles on tokens.',
      },
      {
        rule: 'Use URL query params for shareable state, native <a>/<Link>, and width-locked loading buttons.',
        rationale: 'Reloading or sharing a filtered link should preserve state, Cmd-click should work, and spinners must not jitter layout.',
      },
      {
        rule: 'Never write transition: all — specify exact compositor properties.',
        rationale: 'transition: all accidentally animates layout widths, colors, and shadows, causing frame drops and jarring flicker.',
      },
    ],
    pitfalls: [
      'Using <div onClick> instead of <button> or <a> (breaks Cmd-click and keyboard).',
      'Leaving dead padding space between a checkbox and its label.',
      'Animating high-frequency actions users trigger 50 times an hour (command switch, row select).',
    ],
    agentRules: `## Vercel Web Interface Guidelines + Emil Kowalski's 7 Laws
- Hit areas: >= 24px desktop, >= 44px touch. Zero dead zone between checkbox and label.
- Forms: never block onPaste; mobile inputs font-size >= 16px (prevents iOS zoom); Enter submits single-line, Cmd/Ctrl+Enter submits textarea; spellCheck={false} on emails/codes/usernames; placeholders end with "…" + concrete example; focus first invalid field on failed submit; warn on unsaved changes.
- Loading buttons preserve label width. URL query params store filter/tab state. Use native <a>/<Link> (never <div onClick>).
- Motion: :active scale(0.97) (160ms ease-out); NEVER scale from 0 (use 0.93–0.95 -> 1); instant subsequent tooltips after first delay; ease-out for entrances (never ease-in); origin-aware popovers; <300ms budget (0ms on high-frequency daily actions); NEVER transition: all; pause decorative loops > 5s.`,
    sourceUrl: 'https://github.com/vercel-labs/web-interface-guidelines',
    sourceLabel: 'Vercel Web Interface Guidelines',
    tags: ['vercel', 'emil-kowalski', 'forms', 'motion', 'links', 'scale', 'checklist'],
  },
  {
    id: 'oklch-color-dark-mode',
    title: 'OKLCH & Dark Mode Elevation Physics',
    shortTitle: 'OKLCH & Dark Mode',
    category: 'color-surface',
    platforms: ['web', 'mobile', 'desktop'],
    authority: 'Material Dark Theme Elevation + CSS Color 4 (OKLCH)',
    summary:
      'In dark mode, higher surfaces are lighter — never pure #000000 with glaring #FFFFFF copy. Use OKLCH semantic tokens, translucent white hairlines, and luminance steps to create crisp depth.',
    whenToApply: 'Every dark theme, adaptive token system, chart palette, and semantic status color.',
    metrics: [
      { label: 'Level 0 (base canvas)', value: '#121212', note: 'Avoid pure #000000 OLED smear' },
      { label: 'Level 1 (cards)', value: '#1E1E1E', note: 'Raised surface step' },
      { label: 'Level 2 (menus / sheets)', value: '#2D2D2D', note: 'Popover elevation' },
      { label: 'Level 3 (modals / top)', value: '#383838', note: 'Highest floating tier' },
      { label: 'Body / Muted / Disabled', value: '87% / 60% / 38%', note: '#E4E4E7 / #A1A1AA — avoids halation' },
      { label: 'Dark hairline border', value: 'white 8–12%', note: 'rgba(255,255,255,0.08–0.12)' },
    ],
    rules: [
      {
        rule: 'Raise depth via lightness steps in dark mode (Higher = Lighter).',
        rationale: 'Drop shadows disappear against dark backgrounds. Stepped neutral fills (#121212 -> #1E1E1E -> #2D2D2D -> #383838) communicate physical layering clearly.',
        bad: 'Pure #000000 cards relying on invisible black box-shadows',
        good: '#121212 canvas -> #1E1E1E card -> #2D2D2D popover + white/10% hairline',
      },
      {
        rule: 'Avoid pure #FFFFFF body text on dark surfaces (halation).',
        rationale: 'Maximum contrast white text bleeds visually on dark screens for many readers (especially astigmatism). Target ~87% (#E4E4E7) body and ~60% (#A1A1AA) muted ink.',
      },
      {
        rule: 'Hover states lighten in dark mode, never darken.',
        rationale: 'Light implies proximity to the top light source; darkening a button on hover feels sunken or disabled in dark UI.',
      },
      {
        rule: 'Author semantic ramps in OKLCH (`oklch(L% C H)`).',
        rationale: 'Unlike HSL, equal OKLCH lightness produces equal perceived brightness across blue, yellow, red, and green hues — making accessible badges effortless.',
      },
    ],
    pitfalls: [
      'Pure #000000 backgrounds causing OLED scroll smear alongside harsh white ink.',
      'Reusing bright neon saturated accents that vibrate on dark gray surfaces.',
      'Forgetting translucent white borders around elevated popovers and modals.',
    ],
    agentRules: `## OKLCH & Dark Mode Elevation Rules
- In dark mode, Higher = Lighter: Level 0 #121212 -> Level 1 #1E1E1E -> Level 2 #2D2D2D -> Level 3 #383838.
- Avoid pure #000000 canvas (OLED smear) and pure #FFFFFF body text (halation). Target ~87% (#E4E4E7) primary, ~60% (#A1A1AA) secondary, ~38% disabled ink.
- Lighten surfaces on hover in dark mode instead of darkening.
- Separate elevated surfaces with translucent white hairline borders: rgba(255,255,255,0.08–0.12).
- Define semantic palettes in OKLCH (oklch(L% C H)) for uniform perceived lightness across hues.`,
    sourceUrl: 'https://oklch.com/',
    sourceLabel: 'OKLCH Color Picker & Space',
    tags: ['oklch', 'dark-mode', 'color', 'elevation', 'oled', 'halation', 'contrast'],
  },
  {
    id: 'typography-spacing-zindex',
    title: 'Typography Math, 4pt/8pt Grid & Z-Index',
    shortTitle: 'Type, Grid & Z-Index',
    category: 'typography-layout',
    platforms: ['web', 'mobile', 'desktop'],
    authority: 'Bringhurst / Modern CSS Layout & Token Systems',
    summary:
      'Replace arbitrary pixel guesses with predictable reading math: 45–75ch line length, unitless line-heights, concentric border radii, 4pt/8pt rhythm, and a strict 6-tier z-index scale.',
    whenToApply: 'Design system bootstrap, editorial pages, dashboards, modals, and card components.',
    metrics: [
      { label: 'Reading measure', value: '45–75 ch', note: '65ch sweet spot for body copy' },
      { label: 'Heading line-height', value: '1.1–1.25', note: 'Unitless ratio' },
      { label: 'Body line-height', value: '1.5–1.6', note: 'Unitless ratio' },
      { label: 'Concentric radii', value: 'outerR = innerR + pad', note: 'Parallel inner/outer arcs' },
      { label: 'Spacing grid', value: '4pt / 8pt', note: '4, 8, 12, 16, 24, 32, 48, 64px' },
      { label: 'Z-index scale', value: '0 / 10 / 100 / 200 / 300 / 999', note: 'Base, sticky, popover, drawer, modal, toast' },
    ],
    rules: [
      {
        rule: 'Constrain body paragraphs to 45–75ch (aim for 65ch).',
        rationale: 'Full-bleed 140-character lines force head movement and lose reading position on return sweeps.',
      },
      {
        rule: 'Use unitless line-heights and fluid clamp() type scales.',
        rationale: 'Fixed pixel leading breaks when users bump browser font size. Unitless values scale proportionally.',
      },
      {
        rule: 'Match nested curves with outerR = innerR + padding.',
        rationale: 'Equal radii on nested padded containers pinch visually in the corners.',
      },
      {
        rule: 'Enforce a single 6-tier z-index token map.',
        rationale: 'Random z-[99999] wars hide tooltips behind headers and break modal stacking context across teams.',
        bad: 'z-index: 9999; // quick fix',
        good: '0 base · 10 sticky · 100 popover · 200 drawer · 300 modal · 999 toast',
      },
    ],
    pitfalls: [
      'Writing z-index: 99999 instead of referencing a shared layer token.',
      'Setting line-height: 24px on a fluid clamp() heading.',
      'Putting rounded-xl on both a padded wrapper and its inner thumbnail.',
    ],
    agentRules: `## Typography, 4pt/8pt Grid & Z-Index Rules
- Body reading measure: 45–75ch (target 65ch).
- Unitless line-height: headings 1.1–1.25, body 1.5–1.6. Use clamp() for responsive display scaling.
- Calculate concentric nested corners: outerRadius = innerRadius + padding.
- Space components on a strict 4pt / 8pt grid (4, 8, 12, 16, 24, 32, 48, 64px).
- Strict z-index scale: 0 base, 10 sticky, 100 popovers/tooltips, 200 drawers, 300 modals, 999 toasts/alerts. Never use arbitrary z-[9999].`,
    sourceUrl: 'https://www.joshwcomeau.com/',
    sourceLabel: 'Interactive CSS & Layout Guides',
    tags: ['typography', 'measure', 'clamp', 'spacing', 'grid', 'z-index', 'radii'],
  },
  {
    id: 'wcag-22-accessibility',
    title: 'WCAG 2.2 AA Accessibility Checklist',
    shortTitle: 'WCAG 2.2 AA',
    category: 'accessibility',
    platforms: ['web', 'mobile', 'desktop'],
    authority: 'W3C WCAG 2.2 Level AA',
    summary:
      'Mandatory baseline compliance: 4.5:1 normal text contrast, 3:1 large text and UI controls, 320px reflow, text-spacing tolerance, unobscured focus, and never locking pinch-zoom.',
    whenToApply: 'Every shipped interface, public site, dashboard, checkout, and audit pass.',
    metrics: [
      { label: '1.4.3 Normal text', value: '≥ 4.5 : 1', note: 'Under 24px regular (<18.66px bold)' },
      { label: '1.4.3 Large text', value: '≥ 3.0 : 1', note: '≥ 24px regular or ≥ 18.66px bold' },
      { label: '1.4.11 Non-text UI', value: '≥ 3.0 : 1', note: 'Borders, focus rings, icons, chart bars' },
      { label: '1.4.10 Reflow', value: '320 CSS px', note: 'No horizontal scroll (except data tables)' },
      { label: '1.4.12 Text spacing', value: 'lh 1.5 · ls 0.12em', note: 'word-spacing 0.16em — use min-height' },
      { label: '2.5.8 Target Size', value: '≥ 24×24 px', note: 'AA minimum (44×44px enhanced)' },
    ],
    rules: [
      {
        rule: 'Pass 4.5:1 contrast for body copy and 3:1 for large text, borders, and focus rings.',
        rationale: 'Low-contrast gray-on-gray text looks trendy in studio shots and unreadable in sunlight or on older monitors.',
      },
      {
        rule: 'Reflow cleanly at 320 CSS px and use min-height instead of rigid height on text containers.',
        rationale: 'WCAG 1.4.12 overrides line-height (1.5), letter-spacing (0.12em), and word-spacing (0.16em). Fixed heights clip wrapped lines.',
      },
      {
        rule: 'Prevent sticky headers from covering focused inputs (2.4.11 Focus Not Obscured).',
        rationale: 'Apply scroll-padding-top matching your sticky header height so keyboard Tab always reveals the full focused control.',
      },
      {
        rule: 'Never set user-scalable=no or maximum-scale=1 in viewport meta.',
        rationale: 'Disabling pinch-to-zoom blocks low-vision users from magnifying critical text.',
      },
    ],
    pitfalls: [
      'Styling placeholder text at #c4c4c4 (~1.7:1) where it also serves as the only label.',
      'Fixed height: 36px buttons that truncate text under 1.4.12 spacing overrides.',
      'Sticky headers hiding keyboard-focused links on Tab navigation.',
    ],
    agentRules: `## WCAG 2.2 AA Accessibility Rules
- 1.4.3 Contrast: >= 4.5:1 normal text (<24px), >= 3:1 large text (>=24px or >=18.66px bold).
- 1.4.11 Non-text contrast: >= 3:1 on interactive borders, icons, switches, and focus indicators.
- 1.4.10 Reflow: zero horizontal scroll at 320 CSS px viewport width.
- 1.4.12 Text spacing: layouts survive line-height 1.5, letter-spacing 0.12em, word-spacing 0.16em (use min-height, never rigid fixed height on text boxes).
- 2.4.11 Focus Not Obscured: add scroll-padding-top equal to sticky header height.
- 2.5.8 Target Size: >= 24×24px minimum (aim for 44×44px enhanced on touch).
- NEVER add user-scalable=no or maximum-scale=1 to the viewport meta tag.`,
    sourceUrl: 'https://www.w3.org/TR/WCAG22/',
    sourceLabel: 'W3C WCAG 2.2 Specification',
    tags: ['wcag', 'a11y', 'contrast', 'reflow', 'focus', 'target-size', '2.2'],
  },
  {
    id: 'keyboard-focus-screen-readers',
    title: 'Keyboard, Focus & Screen Readers',
    shortTitle: 'Keyboard & Focus',
    category: 'accessibility',
    platforms: ['web', 'desktop'],
    authority: 'W3C ARIA Authoring Practices and WCAG 2.2',
    summary: 'Everything works without a mouse, the focus is always visible and in a sensible place, and each control says its name, role, and state.',
    whenToApply: 'Every custom control, dialog, menu, tab list, and page that changes without a full load.',
    metrics: [
      { label: '2.1.1 Keyboard', value: 'All functions', note: 'No action needs a mouse' },
      { label: '2.4.7 Focus visible', value: 'Always', note: 'Use :focus-visible, 2px or more' },
      { label: '1.4.11 Focus ring', value: '≥ 3 : 1', note: 'Against the colors next to it' },
      { label: '4.1.2 Name, role, value', value: 'Each control', note: 'Use native elements first' },
      { label: '4.1.3 Status messages', value: 'role="status"', note: 'Announced without moving focus' },
      { label: 'Composite widgets', value: '1 tab stop', note: 'Arrow keys move inside' },
    ],
    rules: [
      {
        rule: 'Start with the native element.',
        rationale:
          'A <button>, <a>, <dialog>, <input>, or <select> brings focus, keys, and a role for free. A <div> with a click handler brings none of them.',
        bad: '<div onClick> styled as a button',
        good: '<button type="button">',
      },
      {
        rule: 'Use the keys people expect.',
        rationale:
          'Enter and Space press a button. Escape closes the top layer. Arrow keys move inside tabs, menus, and radio groups, and Tab leaves the group. Use the pattern for that widget from the ARIA Authoring Practices.',
        bad: 'Tab stops on all 12 menu items',
        good: 'Tab enters the menu once, arrows move in it',
      },
      {
        rule: 'Decide where focus goes.',
        rationale:
          'When a dialog opens, move focus into it. When it closes, return focus to the control that opened it. When an item is deleted, move focus to the next item or the list heading. Focus must never fall back to the top of the page.',
        bad: 'Close a dialog and start from the top again',
        good: 'Focus returns to the button that opened it',
      },
      {
        rule: 'Name each control by its result.',
        rationale:
          'An icon button needs a label. In a list, say which item it acts on. The accessible name must include the visible text, so that voice control works.',
        bad: 'Five buttons named "Delete"',
        good: '"Delete invoice 1042"',
      },
      {
        rule: 'Announce changes that happen elsewhere.',
        rationale:
          'A screen reader reads only the place where the focus is. Put saved, failed, and result-count messages in a role="status" element that is already on the page. Keep them short.',
        bad: 'A silent "Saved" toast',
        good: 'role="status" with "Saved"',
      },
      {
        rule: 'Hide only what is really hidden.',
        rationale:
          'Content off screen or behind a dialog must leave the tab order too. Use inert, hidden, or visibility: hidden. Opacity 0 is not enough.',
        bad: 'A closed drawer that still gets focus',
        good: 'inert on the closed drawer',
      },
    ],
    pitfalls: [
      'outline: none with no replacement.',
      'tabindex above 0, which breaks the order of the whole page.',
      'aria-label on an element with no role, which most screen readers ignore.',
      'ARIA roles with no keyboard support. role="menu" promises arrow keys.',
      'A live region for each keystroke or each percent of progress.',
    ],
    agentRules: `## Keyboard, Focus & Screen Reader Rules
- Use native elements: <button>, <a href>, <dialog>, <input>, <select>, <details>. Add ARIA only when no native element fits.
- Everything works with the keyboard: Enter and Space activate, Escape closes the top layer, arrow keys move inside tabs, menus, radio groups, and sliders.
- Composite widgets have one tab stop (roving tabindex or aria-activedescendant). Never use tabindex above 0.
- Show focus with :focus-visible, at least 2px thick and 3:1 against the colors next to it. Never remove an outline without a replacement.
- Dialogs: move focus in, keep Tab inside, close on Escape, return focus to the control that opened them. Use <dialog> with showModal(), or inert on the rest of the page.
- After a delete or a route change, move focus to a sensible place: the next item, the list heading, or the new page heading.
- Each control has an accessible name that includes its visible text. In lists, add the item: "Delete invoice 1042".
- Put results that appear elsewhere in a role="status" element that is already in the page. Use role="alert" only for urgent errors. Do not announce each keystroke or percent.
- Remove hidden content from the tab order with hidden, inert, or visibility: hidden.
- Use one <h1>, headings in order, and landmarks: header, nav, main, footer. Name each nav when there are several.
- Verify: unplug the mouse and do the main task. Then repeat with VoiceOver or NVDA. Then run axe.`,
    sourceUrl: 'https://www.w3.org/WAI/ARIA/apg/',
    sourceLabel: 'W3C WAI: ARIA Authoring Practices Guide',
    tags: ['a11y', 'keyboard', 'focus', 'screen-reader', 'aria', 'tabindex', 'dialog', 'live-region', 'focus-visible'],
  },
  {
    id: 'touch-and-gestures',
    title: 'Touch & Gestures',
    shortTitle: 'Touch & Gestures',
    category: 'accessibility',
    platforms: ['mobile', 'web'],
    authority: 'WCAG 2.2, Apple HIG, Material 3, and W3C Pointer Events',
    summary: 'Controls are large enough for a finger, gestures follow it exactly, the page still scrolls, and every gesture has a button that does the same.',
    whenToApply: 'Any interface that people use on a phone or tablet: sheets, lists, carousels, sliders, maps, and drag and drop.',
    metrics: [
      { label: '2.5.8 Target size', value: '≥ 24 × 24 px', note: 'The minimum for AA' },
      { label: 'Comfortable target', value: '44 pt / 48 dp', note: 'Apple / Android' },
      { label: '2.5.7 Dragging', value: '1 alternative', note: 'A tap does the same' },
      { label: '2.5.1 Path gestures', value: '1 alternative', note: 'Pinch and swipe too' },
      { label: 'Drag starts after', value: '6 to 10 px', note: 'A smaller move is a tap' },
      { label: 'Flick', value: '> 0.5 px/ms', note: 'Counts even when short' },
    ],
    rules: [
      {
        rule: 'Give each gesture a button or a key.',
        rationale:
          'Some people cannot swipe, drag, or pinch, and many will not find the gesture. A swipe on a row also needs a menu or buttons. A sheet also needs a close button. This is required by WCAG 2.5.7 and 2.5.1.',
        bad: 'Swipe is the only way to archive',
        good: 'Swipe, or the Archive button',
      },
      {
        rule: 'Make the touch area larger than the icon.',
        rationale:
          'A 16px icon can keep its size and have a 44px touch area from padding or a pseudo-element. Touch areas must not cover each other.',
        bad: 'A 16px close icon with no padding',
        good: 'A 16px icon in a 44px button',
      },
      {
        rule: 'Follow the finger 1:1, then decide on release.',
        rationale:
          'During the drag, set the transform directly with no transition. On release, use distance and speed together, so that a short flick works too. Past the end, move at a part of the speed.',
        bad: 'A sheet that waits, then jumps',
        good: 'A sheet that stays under the finger',
      },
      {
        rule: 'Tell the browser which direction is yours.',
        rationale:
          'touch-action: pan-y keeps vertical page scrolling while you handle sideways swipes. Use none only on a small handle. Without it, the browser takes the gesture and sends pointercancel.',
        bad: 'touch-action: none on a full-width card',
        good: 'touch-action: pan-y on a swipe row',
      },
      {
        rule: 'Do not depend on hover.',
        rationale:
          'A phone has no hover. Show row actions, hints, and labels all the time, or behind a tap. Put hover styles inside @media (hover: hover), so they do not stick after a tap.',
        bad: 'Actions that appear on hover',
        good: 'Actions in a visible menu button',
      },
      {
        rule: 'Leave the page scroll alone.',
        rationale:
          'Do not block, slow, or redirect the scroll of the page. People scroll by habit, and a page that resists feels broken. The one exception is a single soft stop after a full-screen hero, if a flick passes it, keys ignore it, and reduced motion turns it off.',
        bad: 'A hero that swallows the first swipe',
        good: 'One swipe always reaches the content',
      },
    ],
    pitfalls: [
      'Missing pointercancel, which leaves a card stuck halfway when the system takes the touch.',
      'Text fields under 16px. iPhones zoom the page when they get focus.',
      'Swipes that start at the screen edge and fight with the back gesture of the system.',
      'Relying on dblclick or contextmenu on iPhones. Time the taps and the press.',
      'Gestures with no hint. Show a handle, a part of the next card, or a short text.',
    ],
    agentRules: `## Touch & Gesture Rules
- Touch targets: at least 24x24 CSS px (WCAG 2.5.8), 44x44 pt on iOS and 48x48 dp on Android for main controls. Enlarge the area with padding or a pseudo-element. Areas must not overlap.
- Every drag, swipe, pinch, and long press has an alternative with a single tap and with the keyboard (WCAG 2.5.1 and 2.5.7).
- Use Pointer Events with setPointerCapture. Start a drag after 6-10px of movement, so taps still work.
- While dragging, set transform directly with no transition. Past the limit, follow at 15-35% of the speed.
- On release, decide with distance and speed: act above about 110px or above 0.5px/ms in the same direction. Ignore the speed if the finger was still for 80ms. Otherwise spring back in 200-300ms.
- Handle pointercancel like a release that does nothing.
- Set touch-action: pan-y on sideways swipes, pan-x on vertical ones inside a horizontal scroller, and none only on small handles and canvases.
- For controls that react to sliding across siblings, call releasePointerCapture on pointerdown, because touch captures the first element.
- Do not use hover for anything that people need. Put hover styles in @media (hover: hover) and larger sizes in @media (pointer: coarse).
- Text fields have a font size of at least 16px on touch devices.
- Never block, slow, or snap the main page scroll. The one exception is a single soft stop after a full-screen hero: one flick or a second wheel step passes it, keys and the scrollbar ignore it, and prefers-reduced-motion turns it off. Use overscroll-behavior: contain inside sheets and lists.
- Show that a gesture exists: a grab handle, part of the next item, or a short hint.
- With prefers-reduced-motion, keep the drag and remove the springs.
- Verify on a real phone with one hand, then with the keyboard, then with VoiceOver or TalkBack.`,
    sourceUrl: 'https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html',
    sourceLabel: 'W3C: Understanding Dragging Movements',
    tags: ['touch', 'gesture', 'swipe', 'drag', 'target-size', 'touch-action', 'pointer-events', 'mobile', 'a11y', 'pinch'],
  },
  {
    id: 'gestalt-laws-of-ux',
    title: 'Gestalt Principles & Laws of UX',
    shortTitle: 'Gestalt & UX Laws',
    category: 'ux-laws',
    platforms: ['web', 'mobile', 'desktop'],
    authority: 'Gestalt Psychology + Jon Yablonski (Laws of UX)',
    summary:
      'Use perceptual grouping and human response limits to organize forms, menus, and latencies: Proximity (4–6px label-input vs 16–24px field gaps), Fitts, Hick, Doherty (<400ms), and Jakob’s Law.',
    whenToApply: 'Wireframing, form layout, navigation hierarchy, and design critique reviews.',
    metrics: [
      { label: 'Proximity (label→input)', value: '4–6 px', note: 'Tight intra-group bond' },
      { label: 'Proximity (field→field)', value: '16–24 px', note: 'Clear inter-group break' },
      { label: 'Doherty Threshold', value: '< 400 ms', note: 'System response keeps flow' },
      { label: 'Hick’s Law', value: 'Chunk choices', note: 'Progressive disclosure > walls' },
      { label: 'Fitts’s Law', value: 'Size + distance', note: 'Big close targets win' },
    ],
    rules: [
      {
        rule: 'Apply Law of Proximity before adding divider lines or borders.',
        rationale: 'Whitespace groups related controls faster and calmer than boxing every single section in gray lines.',
        bad: 'Uniform 14px gap between labels and inputs and between separate fields',
        good: '4–6px between label and input; 16–24px between separate fields',
      },
      {
        rule: 'Respect the Doherty Threshold (<400ms) with optimistic updates or skeletons.',
        rationale: 'When feedback arrives under 400ms, user attention stays unbroken. Past that mark, perceived quality drops sharply.',
      },
      {
        rule: 'Use Jakob’s Law for core patterns (search top/⌘K, cart top-right, logo links home).',
        rationale: 'Users spend most of their time on other products; novelty belongs in domain craft, not confusing navigation basics.',
      },
      {
        rule: 'Combine Similarity, Common Region, Continuity, and Figure-Ground intentionally.',
        rationale: 'Consistent styling signals identical behavior without needing helper prose.',
      },
    ],
    pitfalls: [
      'Equal spacing everywhere so labels float equidistant between two inputs.',
      'Wrapping every related pair in nested border cards instead of using whitespace.',
      'Inventing clever custom scroll or close-button locations that violate Jakob’s Law.',
    ],
    agentRules: `## Gestalt Principles & Laws of UX Rules
- Law of Proximity: bond label to input tightly (4–6px) and separate distinct fields generously (16–24px). Prefer spacing over noisy border boxes.
- Fitts's Law: make frequent/primary targets large and close to resting thumb or pointer position.
- Hick's Law: reduce simultaneous choices; group or progressively disclose advanced options.
- Doherty Threshold: respond to input within <400ms (use instant optimistic state or skeletons when network is slower).
- Jakob's Law: follow familiar conventions for nav placement, logo home links, and keyboard shortcuts.
- Apply Similarity, Common Region, Continuity, and Figure-Ground consistently so behavior is self-evident.`,
    sourceUrl: 'https://lawsofux.com/',
    sourceLabel: 'Laws of UX (Jon Yablonski)',
    tags: ['gestalt', 'proximity', 'fitts', 'hick', 'doherty', 'jakob', 'psychology'],
  },
  {
    id: 'accent-color-and-non-ai-typography',
    title: 'Accent Color Systems & Non-AI Typography',
    shortTitle: 'Accent & Type',
    category: 'color-surface',
    platforms: ['web', 'mobile', 'desktop'],
    authority: 'Perceptual Color Science (OKLCH / 60-30-10) & Editorial Type Systems',
    summary:
      'Balance surface polarity with a single calm accent (60-30-10), interpolate gradients in OKLCH, and break out of overused AI default fonts with proportional line-heights.',
    whenToApply: 'Brand identity, landing pages, design token setup, and visual redesigns.',
    metrics: [
      { label: 'Surface distribution', value: '60-30-10', note: 'Neutral · surface · single accent' },
      { label: 'Proportional leading', value: '110% / 130% / 160%', note: 'Headline / Subhead / Body' },
      { label: 'Body font floor', value: '16–18 px', note: 'Readable prose baseline' },
      { label: 'Gradient space', value: 'in oklch', note: 'No muddy gray midpoints' },
      { label: 'Underline offset', value: '0.2 em', note: 'Clears g/y descenders' },
      { label: 'Font pairing limit', value: '2 max', note: '1 display + 1 readable body' },
    ],
    rules: [
      {
        rule: 'Match accent polarity to the page canvas and keep chroma restrained.',
        rationale: 'Warm canvases pair well with cool accents; cool canvases with warm. Dark pages need bright accents; light pages need deep accents. Lower chroma to fix garish hues.',
        bad: 'Bright neon accent splashed onto 8 buttons and card borders',
        good: '60% calm neutral · 30% surface step · 10% single accent on the focal CTA',
      },
      {
        rule: 'Build ramps and gradients in OKLCH rather than HSL or default sRGB.',
        rationale: 'Equal OKLCH lightness gives equal perceived brightness across hues, and linear-gradient(... in oklch) avoids dead gray center bands.',
      },
      {
        rule: 'Skip overused AI default fonts for brand sites (Inter, Roboto, Space Grotesk, Geist, Instrument Serif).',
        rationale: 'Pair domain-specific typography: Swiss (Switzer, ABC Diatype, TWK Lausanne), Editorial (Tiempos, EB Garamond, Newsreader), Friendly (DM Sans, Nunito), or Utilitarian (IBM Plex Mono, Commit Mono).',
      },
      {
        rule: 'Tighten line-height as font size grows and polish typographic micro-details.',
        rationale: 'Use 110% headlines, 130% subheads, 160% body, curly quotes, sup { line-height: 0 }, text-underline-offset: 0.2em, and middle truncation for filenames.',
      },
    ],
    pitfalls: [
      'Blending blue to orange in sRGB and shipping a muddy brown midpoint.',
      'Reusing Instrument Serif italics + cream background + terracotta button on every landing page.',
      'Applying wide 1.5 line-height to oversized 56px hero headlines.',
    ],
    agentRules: `## Accent Color Systems & Non-AI Typography Rules
- Follow 60-30-10 surface distribution; keep the single accent as the brightest focal point on the page.
- Polarity rules: warm page -> cool accent, cool page -> warm accent; dark page -> bright accent, bright page -> deep accent; lower chroma when palettes feel garish.
- Build single-hue shades and gradients \`in oklch\` to prevent hue drift and gray midpoints. Use 6-stop eased scrims over photography.
- Skip overused AI default fonts (Inter, Roboto, Space Grotesk, Geist, Instrument Serif, Playfair Display) on brand sites; choose domain-fit Swiss, Editorial, Friendly, or Utilitarian families (max 2 fonts).
- Tighten proportional line-height: Headlines 110%, Subheads 130%, Body 160%. Use curly quotes, \`text-underline-offset: 0.2em\`, \`sup { line-height: 0 }\`, and \`text-box-trim\` on pills.`,
    sourceUrl: 'https://colorandcontrast.com/',
    sourceLabel: 'Color & Contrast Science',
    tags: ['oklch', 'color', 'accent', '60-30-10', 'typography', 'fonts', 'scrim'],
  },
  {
    id: 'motion-vocabulary-and-sync-rules',
    title: 'Motion Vocabulary & Sync/Focus Choreography',
    shortTitle: 'Motion Vocab',
    category: 'ux-laws',
    platforms: ['web', 'mobile', 'desktop'],
    authority: 'Design Engineering Vocabulary & Choreography Principles',
    summary:
      'Replace vague "add cool animation" prompts with exact motion names, enforce Sync & Focus choreography (one target at a time), and lock the mobile web CSS floor.',
    whenToApply: 'Prompting animations, multi-step onboarding, product walkthroughs, and mobile web QA.',
    metrics: [
      { label: 'Named motion terms', value: '40 terms', note: 'Entrances, transitions, type, physics' },
      { label: 'Control budget', value: '< 300 ms', note: 'Dropdowns 150–250ms · stagger 30ms' },
      { label: 'Choreography rules', value: '4 pillars', note: 'Hold · Story · Sync · Focus' },
      { label: 'Mobile viewport', value: '100dvh', note: 'Prevents URL-bar clipping' },
      { label: 'Scroll chaining', value: 'contain', note: 'overscroll-behavior on sheets/modals' },
      { label: 'Tap handling', value: 'manipulation', note: 'No double-tap zoom delay' },
    ],
    rules: [
      {
        rule: 'Name the exact animation technique instead of asking for "smooth motion".',
        rationale: 'Words like "Odometer", "Line draw", "Mask transition", "Arc path", "Text scramble", or "Exploded view" yield consistent implementations on the first pass.',
      },
      {
        rule: 'Sync rule: reveal steps progressively only when named or triggered.',
        rationale: 'Dumping all 5 steps onto screen simultaneously removes pacing and splits reader attention.',
      },
      {
        rule: 'Focus rule: keep one highlight, one target, and one eye path at a time.',
        rationale: 'When every card pulses, bounces, or slides at once, nothing stands out. Clear the old highlight before moving to the next.',
        bad: '3 pulsing badges + sliding sidebar + bouncing CTA firing together',
        good: 'Quiet resting canvas with one active highlight following user focus',
      },
      {
        rule: 'Enforce the mobile web CSS craft floor across every screen.',
        rationale: 'Pair 16px+ inputs with -webkit-tap-highlight-color: transparent, touch-action: manipulation, overscroll-behavior: contain, enterkeyhint="send", inputmode="numeric", scroll-snap-type: x mandatory, and 100dvh.',
      },
    ],
    pitfalls: [
      'Writing "make it feel alive with awesome animations" with zero named effects or budgets.',
      'Running autonomous background bounces on idle CTAs.',
      'Shipping bare 100vh screens that clip buttons under iOS Safari toolbars.',
    ],
    agentRules: `## Motion Vocabulary & Sync/Focus Choreography Rules
- Always name the exact motion effect (e.g., Text scramble, Mask transition, Arc path, Odometer, Line draw, Light sweep, Impact shake, Blur crossfade, Exploded view) + timing (<300ms UI controls, 150–250ms dropdowns, 30ms stagger).
- Apply Hold, Story, Sync (reveal step-by-step on trigger, never all 5 at once), and Focus (one highlight/target at a time; clear old focus before moving on).
- Mobile web craft floor: font-size >= 16px on inputs, -webkit-tap-highlight-color: transparent, touch-action: manipulation, overscroll-behavior: contain on modals/sheets, enterkeyhint="send", inputmode="numeric", scroll-snap-type: x mandatory on carousels, and 100dvh (with 100vh fallback).`,
    sourceUrl: 'https://userinterface.wiki/',
    sourceLabel: 'User Interface Craft Reference',
    tags: ['motion', 'vocabulary', 'choreography', 'sync', 'focus', 'mobile', 'css'],
  },
  {
    id: 'production-css-baseline',
    title: 'Production CSS & Form Baseline',
    shortTitle: 'CSS Baseline',
    category: 'web-interface',
    platforms: ['web', 'mobile', 'desktop'],
    authority: 'Modern CSS Baseline + OWASP / Stripe Checkout Ergonomics',
    summary:
      'Eight one-line rules every web app should ship in global CSS and forms — zero layout shift, no iOS input zoom, safe-area padding, and duplicate-submit safety.',
    whenToApply: 'Every new web project stylesheet, modal shell, mobile layout, and mutating payment or submit form.',
    metrics: [
      { label: 'Scrollbar gutter', value: 'stable', note: 'Zero shift on modal scroll lock' },
      { label: 'Headline / Body wrap', value: 'balance / pretty', note: 'Prevents orphan words' },
      { label: 'Mobile viewport', value: '100dvh', note: 'Avoids Safari URL-bar clipping' },
      { label: 'Mobile input floor', value: '≥ 16px', note: 'Prevents iOS Safari auto-zoom' },
      { label: 'Scroll chaining', value: 'contain', note: 'Locks modal/sheet boundaries' },
      { label: 'Duplicate submits', value: 'Idempotency-Key', note: 'UUID header per user intent' },
    ],
    rules: [
      {
        rule: 'Lock scrollbar space with `scrollbar-gutter: stable`.',
        rationale: 'Opening a modal sets overflow: hidden and hides the classic scrollbar; reserving the gutter stops page copy from jumping horizontally.',
        bad: 'Page header shifts 15px right when a modal opens',
        good: 'html { scrollbar-gutter: stable; }',
      },
      {
        rule: 'Wrap headings with `text-wrap: balance` and prose with `text-wrap: pretty`.',
        rationale: 'Eliminates ragged two-line headlines and single-word orphans at the bottom of paragraphs in one CSS declaration.',
      },
      {
        rule: 'Use `100dvh` (with `100vh` fallback) instead of bare `100vh`.',
        rationale: 'Mobile Safari and Chrome resize toolbars dynamically; bare 100vh hides fixed footer CTAs behind the bottom bar.',
      },
      {
        rule: 'Keep mobile form inputs at `font-size: 16px` or larger.',
        rationale: 'iOS Safari automatically zooms the entire viewport on focus for inputs under 16px, disorienting users on login and checkout flows.',
      },
      {
        rule: 'Add `overscroll-behavior: contain` on scrollable modals, sheets, and drawers.',
        rationale: 'Prevents scrolling at the end of a drawer from chaining straight into the background feed.',
      },
      {
        rule: 'Pad fixed mobile bars with `env(safe-area-inset-*)` plus `viewport-fit=cover`.',
        rationale: 'Keeps bottom tab bars, floating pills, and checkout buttons clear of the iPhone home indicator and notch.',
      },
      {
        rule: 'Guard `scroll-behavior: smooth` inside `@media (prefers-reduced-motion: no-preference)`.',
        rationale: 'Respects vestibular motion preferences while keeping anchor jumps smooth for users who allow motion.',
      },
      {
        rule: 'Attach an `Idempotency-Key` UUID to mutating POST requests.',
        rationale: 'Double-clicks or mobile network retries replay the same key so the server executes the charge or record write exactly once.',
      },
    ],
    pitfalls: [
      'Applying `text-wrap: balance` to long multi-line paragraphs (browsers cap balance at ~6 lines and slow layout).',
      'Forgetting `viewport-fit=cover` in the viewport meta tag so `env(safe-area-inset-bottom)` resolves to 0px.',
      'Generating a fresh `Idempotency-Key` inside the retry handler instead of reusing one per form submission intent.',
    ],
    agentRules: `## Production CSS & Form Baseline Rules
Drop these 8 rules into every web app before adding custom component polish:

\`\`\`css
html { scrollbar-gutter: stable; }

@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
}

h1, h2, h3 { text-wrap: balance; }
p { text-wrap: pretty; }

.app-shell {
  min-height: 100vh;
  min-height: 100dvh;
}

.modal-body, .drawer-body {
  overscroll-behavior: contain;
}

.bottom-bar {
  padding-bottom: max(12px, env(safe-area-inset-bottom));
}

@media (max-width: 767px) {
  input, select, textarea { font-size: 16px; }
}
\`\`\`

Also include \`viewport-fit=cover\` in \`<meta name="viewport">\` and attach a per-intent \`Idempotency-Key: crypto.randomUUID()\` header on mutating checkout/submit POST requests so double-clicks and retries never double-charge.`,
    sourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS/scrollbar-gutter',
    sourceLabel: 'MDN Modern CSS & Web Standards',
    tags: [
      'css',
      'baseline',
      'scrollbar-gutter',
      'layout-shift',
      'text-wrap',
      'balance',
      '100dvh',
      '16px',
      'ios-zoom',
      'overscroll-behavior',
      'safe-area-inset',
      'smooth-scroll',
      'idempotency',
    ],
  },
  {
    id: 'responsive-adaptive-layout',
    title: 'Responsive & Adaptive Layout',
    shortTitle: 'Responsive',
    category: 'typography-layout',
    platforms: ['web', 'mobile', 'desktop'],
    authority: 'WCAG 2.2 Reflow + Modern CSS Layout',
    summary:
      'Design for the shape of the space, not for named devices. Check width and height, let components follow their container, scale type with clamp(), and reflow at 320 CSS px.',
    whenToApply: 'Every page shell, hero, dashboard, sheet, and reusable card that must work on phones, foldables, tablets, split windows, and desktops.',
    metrics: [
      { label: 'Reflow width', value: '320 CSS px', note: 'Same as 1280px at 400% zoom' },
      { label: 'Short screens', value: '(max-height: 480px)', note: 'Landscape phones. Tune to your content' },
      { label: 'Full-height shell', value: '100dvh / 100svh', note: 'Baseline since Dec 2022' },
      { label: 'Component layout', value: '@container', note: 'Size queries, Baseline since Feb 2023' },
      { label: 'Fluid type', value: 'clamp(rem, rem + vw, rem)', note: 'The rem part keeps zoom working' },
      { label: 'Fold segments', value: 'viewport-segments', note: 'Chrome and Edge 138+. Add a fallback' },
    ],
    rules: [
      {
        rule: 'Check height as well as width.',
        rationale:
          'A landscape phone is wide and very short. A width-only breakpoint can give it a desktop hero that pushes the main action off the screen. Browser toolbars take more height, so test the space that is left, not the size of the device.',
        bad: 'A 100vh hero with the button below the fold in landscape',
        good: '@media (max-height: 480px) tightens padding and puts text beside media',
      },
      {
        rule: 'Use media queries for the page and container queries for components.',
        rationale:
          'The same card can sit in a sidebar and in a wide main column on one screen. Only a container query knows which slot it is in. Set container-type on a wrapper, because a container cannot be styled by its own query.',
        bad: '@media (min-width: 768px) inside a reusable card',
        good: '.slot { container-type: inline-size } @container (width > 400px) { .card { … } }',
      },
      {
        rule: 'Choose dvh, svh, or lvh on purpose.',
        rationale:
          'svh assumes the browser toolbars are showing, lvh assumes they are hidden, and dvh changes as they move. Use 100dvh for an app shell. Use svh for a hero, so that the content does not resize during scroll. None of these units react to the on-screen keyboard by default.',
        bad: 'height: 100vh on every full-screen view',
        good: 'App shell: 100dvh. Hero: min-height: 100svh',
      },
      {
        rule: 'Reflow at 320 CSS px with no sideways scrolling.',
        rationale:
          'WCAG 1.4.10 (Level AA) covers people who zoom a 1280px window to 400%. Data tables, maps, and diagrams may scroll sideways in their own region. The page around them may not.',
        bad: 'min-width: 360px on a form, or a fixed 3-column grid',
        good: 'grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr))',
      },
      {
        rule: 'Put rem in both limits and in the middle of each clamp().',
        rationale:
          'Type sized only with vw does not grow when the user zooms, so it can fail WCAG 1.4.4 Resize Text at 200%. A rem term follows the font size the user chose.',
        bad: 'font-size: 5vw',
        good: 'font-size: clamp(1.75rem, 1.2rem + 2.4vw, 3rem)',
      },
      {
        rule: 'Support both orientations and any window size.',
        rationale:
          'WCAG 1.3.4 (Level AA) does not allow a lock to portrait or landscape unless it is essential. Foldables and split windows also change size while the app is open, so keep scroll position, focus, and typed text through the change.',
        bad: '"Please rotate your device"',
        good: 'The layout changes shape and keeps the half-filled form',
      },
      {
        rule: 'Treat a fold as an improvement on a layout that already works.',
        rationale:
          'The horizontal-viewport-segments media feature and the env(viewport-segment-*) values have limited support. First make a list and detail layout that works at any width. Then use segments to keep text and controls off the hinge.',
        bad: 'A separate page for one named foldable',
        good: 'Two panes at any width that fits them, then aligned to the fold',
      },
    ],
    pitfalls: [
      'Testing only 390px and 1440px portrait sizes, and missing 320px, landscape phones, and half-width windows.',
      'Hiding content on small screens when it could be moved, collapsed, or reworded.',
      'Using overflow-x: hidden to hide a layout bug. On a wrapper, it can also stop position: sticky from working.',
      'Changing the visual order with order or grid placement, so the Tab order no longer matches the screen.',
    ],
    agentRules: `## Responsive & Adaptive Layout Rules
- Design for the space, not for named devices. Check width AND height. Add a short-screen rule, for example @media (max-height: 480px), that reduces vertical padding and puts text beside media.
- Use media queries for the page shell and container queries for reusable components (container-type: inline-size on a wrapper, never on the element you style).
- Use 100dvh for app shells and svh for heroes, with a 100vh fallback. These units do not react to the on-screen keyboard by default.
- Reflow at 320 CSS px with no horizontal page scroll (WCAG 1.4.10 AA). Only data tables, maps, diagrams, and similar content may scroll sideways, each in its own region.
- Use fluid grids: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)). Set min-width: 0 on flex and grid children that hold long text.
- Use fluid type with rem in every part: clamp(1.75rem, 1.2rem + 2.4vw, 3rem). Never use vw alone. Check at 200% zoom.
- Do not lock orientation (WCAG 1.3.4 AA). Keep scroll position, focus, and input values when the window changes size.
- Foldables: use @media (horizontal-viewport-segments: 2) and env(viewport-segment-*) only on top of a layout that already works without them.
- Verify at 320x568, 390x664, 844x390 (landscape), 768x1024, and 1280x720. At each size: no horizontal scroll, nothing clipped, and the primary action is visible or easy to reach.`,
    sourceUrl: 'https://web.dev/learn/design',
    sourceLabel: 'web.dev: Learn Responsive Design',
    tags: ['responsive', 'adaptive', 'container-query', 'breakpoint', 'dvh', 'svh', 'foldable', 'landscape', 'reflow', 'clamp', 'fluid-type'],
  },
  {
    id: 'forms-and-validation',
    title: 'Forms & Validation',
    shortTitle: 'Forms',
    category: 'web-interface',
    platforms: ['web', 'mobile', 'desktop'],
    authority: 'W3C WAI Forms Tutorial + WCAG 2.2',
    summary:
      'Visible labels, the right keyboard and autofill for each field, errors that arrive after the user finishes, and a submit that never loses what was typed.',
    whenToApply: 'Sign-up, sign-in, checkout, settings, search filters, and any screen that asks the user for data.',
    metrics: [
      { label: '3.3.1 / 3.3.2 (Level A)', value: 'Error + label in text', note: 'Name the field and what is wrong' },
      { label: '3.3.3 (Level AA)', value: 'Suggest the fix', note: 'When you know it and it is safe' },
      { label: '3.3.7 (Level A)', value: 'No repeat entry', note: 'Fill in or offer earlier answers' },
      { label: '3.3.8 (Level AA)', value: 'No memory test', note: 'Allow paste and password managers' },
      { label: '1.3.5 (Level AA)', value: 'autocomplete', note: 'On fields about the user' },
      { label: 'Input text', value: '≥ 16px', note: 'Prevents zoom on focus in iOS Safari' },
    ],
    rules: [
      {
        rule: 'Give every field a visible label outside the input.',
        rationale:
          'A placeholder disappears as soon as the user types, and often has weak contrast. Connect the label with for and id, so that a tap on the label focuses the field. Put format hints between the label and the input, and mark optional fields in words.',
        bad: '<input placeholder="Email">',
        good: '<label for="email">Email</label> <input id="email" type="email" autocomplete="email">',
      },
      {
        rule: 'Do not show an error before the user finishes the field.',
        rationale:
          'An error on the first keystroke calls a correct answer wrong. Check on submit, and add a check on blur for formats the user can fix at once. Once an error shows, clear it as soon as the value is valid. The :user-invalid selector waits for interaction in the same way. GOV.UK checks only on submit, which is the safer default for long or unfamiliar forms.',
        bad: '"Invalid email" after the first letter',
        good: 'A check on submit or blur, cleared as soon as it is fixed',
      },
      {
        rule: 'Say what is wrong and how to fix it, next to the field.',
        rationale:
          'Connect the message with aria-describedby and set aria-invalid="true", so that screen readers announce both with the field. Use text and an icon, not only a red border.',
        bad: 'Invalid input',
        good: 'Enter a date after today, such as 14 3 2027',
      },
      {
        rule: 'On a failed submit, move focus and keep every value.',
        rationale:
          'In a short form, focus the first invalid field. In a long form, show a summary at the top with a link to each problem, and move focus to the summary. Never clear the form, including after a server error.',
        bad: 'The page reloads with empty fields',
        good: '"2 problems": a linked list at the top, and all values kept',
      },
      {
        rule: 'Keep the submit button active.',
        rationale:
          'A disabled button does not explain what is missing, and many designs give it weak contrast. Let the user press it, then show the errors. Block repeat presses only while a request is running, and also reject duplicates on the server.',
        bad: 'A gray Submit button with no reason',
        good: 'An active button that leads to the first error',
      },
      {
        rule: 'Match the type, inputmode, and autocomplete to the data.',
        rationale:
          'They choose the phone keyboard and let the browser fill the field. Use inputmode="numeric" for codes and card numbers. type="number" is for amounts: it adds step controls, and a code that is read as a number loses its leading zeros. Use autocomplete values such as name, email, tel, postal-code, new-password, and one-time-code.',
        bad: '<input type="number"> for a card number',
        good: '<input inputmode="numeric" autocomplete="cc-number">',
      },
      {
        rule: 'Ask for less, in one column.',
        rationale:
          'Remove each field you cannot explain. A single column gives one clear path down the page. Put short related fields, such as city and postal code, on one row only when there is space for both.',
        bad: 'Title, middle name, and fax number in a two-column grid',
        good: 'Only the fields this step needs, one below the other',
      },
    ],
    pitfalls: [
      'Blocking paste in password or code fields. It stops password managers and can fail WCAG 3.3.8.',
      'Splitting a one-time code into six inputs with no support for paste, autofill, or Backspace.',
      'Rejecting spaces or dashes in phone and card numbers. Accept them, then clean the value.',
      'Showing only a toast for a field error. It disappears before the user finds the field.',
    ],
    agentRules: `## Forms & Validation Rules
- Every input has a visible <label> connected with for/id. Placeholders are examples, never labels. Group radios and checkboxes in <fieldset> with a <legend>.
- Validate on submit. Add on-blur checks only for formats the user can fix at once. Never show an error during the first entry. Clear it as soon as the value is valid.
- Put each error directly next to its field: what is wrong and how to fix it. Add aria-describedby and aria-invalid="true". Do not rely on color alone.
- On a failed submit: keep all values, then focus the first invalid field (short form) or an error summary with links (long form).
- Keep the submit button enabled. While a request runs, ignore repeat presses, keep the button width, and show progress. Reject duplicates on the server.
- Set type, inputmode, and autocomplete on each field (name, email, tel, street-address, postal-code, current-password, new-password, one-time-code). Do not use type="number" for codes, cards, or postal codes.
- Allow paste everywhere (WCAG 3.3.8). Do not ask for the same information twice in one process (WCAG 3.3.7).
- Input text is at least 16px on touch screens. Accept spaces and dashes, then clean the value in code.
- Before a legal, financial, or data-deleting submit, let the user review, correct, or reverse it (WCAG 3.3.4 AA).
- Verify with the keyboard only: submit empty, fix each error, submit again. Then reload after a server error and confirm that nothing was lost.`,
    sourceUrl: 'https://www.w3.org/WAI/tutorials/forms/',
    sourceLabel: 'W3C WAI: Forms Tutorial',
    tags: ['forms', 'validation', 'errors', 'labels', 'autocomplete', 'inputmode', 'submit', 'checkout', 'sign-up', 'wcag'],
  },
  {
    id: 'ai-agent-interfaces',
    title: 'AI & Agent Interfaces',
    shortTitle: 'AI & Agents',
    category: 'ux-laws',
    platforms: ['web', 'mobile', 'desktop'],
    authority: 'Google People + AI Guidebook + WCAG 2.2',
    summary:
      'Stream without moving the page, keep Stop in reach, show what the agent did, be honest about doubt, link claims to sources, and ask before any step that cannot be undone.',
    whenToApply: 'Chat assistants, copilots, agent consoles, generated documents, and any feature where a model writes or takes action.',
    metrics: [
      { label: 'Attention limit', value: '~10 s', note: 'Nielsen. Show real progress past this' },
      { label: 'Chat thread', value: 'role="log"', note: 'Polite live region. Needs a name' },
      { label: '4.1.3 (Level AA)', value: 'Status messages', note: 'Announce without moving focus' },
      { label: '2.2.2 (Level A)', value: 'Pause, stop, hide', note: 'For auto motion longer than 5 s' },
      { label: 'Ask first', value: 'Delete, pay, send, share', note: 'Show the exact action and target' },
      { label: 'Confidence', value: 'Words or options', note: 'A bare percentage is easy to misread' },
    ],
    rules: [
      {
        rule: 'Stream text without moving the reader.',
        rationale:
          'Follow the newest text only while the user is at the bottom. If they scroll up, stop following and show a "Jump to latest" button. Reserve space for blocks such as code and tables, so that finished text does not jump.',
        bad: 'Each new token scrolls the page to the bottom',
        good: 'Follow at the bottom. Hold position when the user scrolls up',
      },
      {
        rule: 'Put Stop where Send was, and make it work at once.',
        rationale:
          'The user knows first when an answer is going wrong. Stop must cancel the request and any running tool, keep the partial answer, and return the prompt for editing. Say which steps had already finished.',
        bad: 'Stop hides the text, but the agent keeps working',
        good: '"Stopped. 2 of 5 files were changed." Undo or Continue',
      },
      {
        rule: 'Show tool activity as short, true steps.',
        rationale:
          'Name the action and its object ("Searched 12 invoices", "Editing header.css"), and show if it is running, done, or failed. Keep details closed until asked for. Never show invented steps to fill a wait.',
        bad: 'Thinking… for 40 seconds',
        good: 'Read 4 files, then ran tests: 2 failed. Show details',
      },
      {
        rule: 'State doubt in words the user can act on.',
        rationale:
          'Say what is uncertain and how to check it, or offer two or three options. The People + AI Guidebook calls numeric confidence risky, because it assumes that the user understands probability. Admit when there is not enough data.',
        bad: '87% confident',
        good: 'I could not find the 2026 rate. This uses the 2025 rate from your file',
      },
      {
        rule: 'Link each claim to its source.',
        rationale:
          'Put the citation next to the sentence it supports, and open the exact passage. Show a source only if the system really used it. If there is no source, say so and do not show an empty citation.',
        bad: 'A list of 10 links at the end',
        good: 'A numbered citation after the sentence that opens the quoted passage',
      },
      {
        rule: 'Match the approval to the risk.',
        rationale:
          'Reading and drafting need no approval. Ask before an action that deletes, spends money, sends a message, changes access, or shares data. Show the exact command, recipient, or diff, with Approve and Reject. If you ask about everything, people approve without reading.',
        bad: 'The agent wants to continue. Allow?',
        good: 'Send this email to 214 customers? Preview, Edit, Send, Cancel',
      },
      {
        rule: 'Make changes easy to review and reverse.',
        rationale:
          'Show a diff for edits, and save a restore point before the agent changes anything. Offer undo for one step and for the whole run. If a step cannot be undone, say so before it runs.',
        bad: '"Done. I updated your files."',
        good: '4 files changed, with a diff for each one and "Undo all"',
      },
    ],
    pitfalls: [
      'Announcing every token to screen readers. Announce the start, then the finished answer.',
      'Losing the prompt when a request fails. Put it back in the input and offer Retry.',
      'Drawing model output as raw HTML. Clean it, and treat links and images in it as untrusted.',
      'Hiding that content was generated, or that a person has not checked it.',
    ],
    agentRules: `## AI & Agent Interface Rules
- Streaming: follow new text only while the user is at the bottom. If they scroll up, hold position and show "Jump to latest". Finished text must not move.
- Replace Send with Stop during generation. Stop cancels the request and running tools, keeps the partial output, and lets the user edit the prompt. Never lose the prompt on an error. Offer Retry.
- Show tool activity as real steps: verb + object + state (running, done, failed). Keep the details collapsed. Never invent steps or progress.
- State doubt in words: what is uncertain, why, and how to check it. Do not show a bare confidence percentage. If data is missing, say so.
- Put citations next to the claim and link to the exact passage. Show only sources that were used.
- Ask for approval before an action that deletes, pays, sends, publishes, shares data, or changes access. Show the exact action, target, and scope, with Approve, Edit, and Reject. Do not ask for reads or drafts.
- Show a diff for edits. Save a restore point before the first change. Offer undo for one step and for the whole run.
- Accessibility: give the thread role="log" and an accessible name. Keep text that is still streaming out of the live region (for example aria-live="off" on that message), so that tokens are not read one by one. Announce "Generating", then the finished answer, in a separate role="status" element. Keep focus in the input. Respect reduced motion.
- Treat model output as untrusted: sanitize HTML, and do not load remote images or run links from it automatically.
- Verify these cases: very long answer, scroll up during the stream, Stop in the middle of a tool call, network loss, empty result, rejected approval, keyboard-only use.`,
    sourceUrl: 'https://pair.withgoogle.com/guidebook/',
    sourceLabel: 'Google PAIR: People + AI Guidebook',
    tags: ['ai', 'agent', 'chat', 'streaming', 'stop', 'tool-call', 'citations', 'uncertainty', 'approval', 'undo', 'human-in-the-loop'],
  },
  {
    id: 'tables-data-display',
    title: 'Tables & Data Display',
    shortTitle: 'Tables & Data',
    category: 'typography-layout',
    platforms: ['web', 'desktop', 'mobile'],
    authority: 'W3C WAI Tables Tutorial + WAI-ARIA Practices',
    summary:
      'Real table markup, numbers aligned to compare, headers that stay in view, sorting that announces itself, and a planned answer for small screens and missing values.',
    whenToApply: 'Admin lists, billing, analytics, comparison pages, logs, and any view where people scan or compare records.',
    metrics: [
      { label: 'Text / numbers', value: 'Start / end aligned', note: 'The header follows its column' },
      { label: 'Digits', value: 'tabular-nums', note: 'Same decimals in the whole column' },
      { label: 'Sort state', value: 'aria-sort', note: 'On one header at a time' },
      { label: 'Header cells', value: '<th scope>', note: 'col and row, plus a <caption>' },
      { label: '1.4.10 Reflow', value: 'Tables may scroll', note: 'Only the table, not the page' },
      { label: 'Row controls', value: '≥ 24 × 24 px', note: 'WCAG 2.5.8 AA. 44px on touch' },
    ],
    rules: [
      {
        rule: 'Use a real table for data with rows and columns.',
        rationale:
          'With <table>, <th scope>, and <caption>, a screen reader can announce the headers for each cell. A grid of div elements gives none of this. If each item is read on its own and never compared, use a list.',
        bad: '<div class="row"><div class="cell">',
        good: '<table> with <caption>, <th scope="col">, and <th scope="row">',
      },
      {
        rule: 'Align for comparison.',
        rationale:
          'Align text to the start and numbers to the end, with the same number of decimals, so that the digits line up by place value. Put the unit in the header, not in every cell. Do not center columns of different lengths.',
        bad: 'Centered: $1,200 / $85.5 / $9',
        good: 'End aligned: 1,200.00 / 85.50 / 9.00 under "Amount (USD)"',
      },
      {
        rule: 'Keep the header in view, and the first column when it scrolls sideways.',
        rationale:
          'Use position: sticky on the header cells inside the scroll container, with a solid background. A wide table also needs its row label in view, because a number without its name means nothing.',
        bad: 'A transparent sticky header with rows showing through',
        good: 'th { position: sticky; top: 0; background: var(--surface) }',
      },
      {
        rule: 'Make sorting a button, and show the state.',
        rationale:
          'Put a <button> inside the <th>, and set aria-sort to ascending or descending on the sorted column only. Show an arrow. Start with the most useful order, such as newest first, and keep the sort and the filters in the URL.',
        bad: '<th onclick="sort()">',
        good: '<th aria-sort="descending"><button>Date</button></th>',
      },
      {
        rule: 'Plan the small screen by task.',
        rationale:
          'To compare rows, keep the table and let it scroll inside a labeled region that the keyboard can focus. To find one record, show each row as a card with its two or three key values. Do not shrink the text to make every column fit.',
        bad: 'Nine columns squeezed to 10px text',
        good: 'Compare: a scrolling table. Look up: cards with 2 or 3 values',
      },
      {
        rule: 'Show the difference between empty, zero, loading, and failed.',
        rationale:
          '0, "Not set", and "Could not load" lead to different decisions. Keep the headers in view while the rows load. For no results, say which filter caused it and offer to clear it.',
        bad: 'A blank cell for all four',
        good: '0.00 / Not set / placeholder row / Could not load. Retry',
      },
      {
        rule: 'Choose pages, scrolling, or virtual rows by the amount of data.',
        rationale:
          'Pages give a place to return to and a clear total. Virtual rows keep very long lists fast, but they remove rows from the page, so set aria-rowcount and aria-rowindex, and check browser find and keyboard movement.',
        bad: 'Endless scrolling with no total and no way back',
        good: '"51 to 100 of 1,240", with the page number in the URL',
      },
    ],
    pitfalls: [
      'Zebra stripes, row lines, column lines, and cell boxes together. One quiet separator is enough.',
      'Row actions that appear only on hover. Touch and keyboard users cannot find them.',
      'Setting display: block or flex on table elements without checking that the table roles are still there.',
      'Truncated values with no way to read the full text.',
    ],
    agentRules: `## Tables & Data Display Rules
- Use <table> with <caption>, <thead>, <th scope="col">, and <th scope="row"> for data that people compare. Use a list when they do not compare.
- Align text to the start and numbers to the end. Use font-variant-numeric: tabular-nums and the same decimals in the whole column. Put units in the header.
- Use sticky header cells with a solid background. Keep the first column sticky when the table scrolls sideways.
- Sort with a <button> inside the <th>. Set aria-sort on the sorted column only. Keep sort, filter, and page state in the URL.
- Small screens: to compare, keep the table in its own scroll container with role="region", an accessible name, and tabindex="0". To find one record, use cards with 2-3 key values. The page itself must not scroll sideways at 320 CSS px.
- Separate these states: zero, not set, loading (headers stay), no results (name the filter and offer Clear), and failed (offer Retry).
- Row actions are always visible or in one menu button, at least 24x24 CSS px, and reachable by keyboard and touch.
- Checkbox selection: the header checkbox shows the mixed state, and a bar shows "3 selected" with the bulk actions. Say if "Select all" means this page or all results.
- For virtual rows, set aria-rowcount and aria-rowindex, and keep focus when rows are recycled.
- Use one separator style: row lines or light stripes, not both.
- Verify with 0, 1, and 1,000 rows, a very long name, a negative number, a missing value, 320px width, and keyboard only.`,
    sourceUrl: 'https://www.w3.org/WAI/tutorials/tables/',
    sourceLabel: 'W3C WAI: Tables Tutorial',
    tags: ['table', 'data-grid', 'sorting', 'aria-sort', 'alignment', 'tabular-nums', 'sticky-header', 'pagination', 'virtualization', 'dashboard'],
  },
];
