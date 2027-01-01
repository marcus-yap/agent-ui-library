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
    title: "Vercel Web Interface Guidelines & Emil's 7 Laws",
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
];
