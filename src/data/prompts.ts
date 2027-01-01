import type { PromptEntry } from '../types/catalog';

export const PROMPT_LIBRARY: PromptEntry[] = [
  // --- Writing & UI Copy ---
  {
    id: 'asd-ste100-plain-technical-english',
    title: 'ASD-STE100 Simplified Technical English',
    category: 'writing-copy',
    origin: 'tiktok',
    summary: 'Eliminates vague AI marketing fluff and enforces short, direct, active-voice instructions (plus ISO 24495-1 option).',
    whenToUse: 'Custom AI instructions, SOPs, onboarding guides, empty states, error copy, and technical docs.',
    prompt: `Follow ASD-STE100 Simplified Technical English (and ISO 24495-1:2023 plain language) when writing instructions, UI microcopy, and documentation.

Rules:
- Put the answer or action first.
- Use active voice, familiar words, and short direct sentences (under ~20 words for steps).
- Use one consistent word per concept; avoid decorative synonyms.
- Replace nominalizations with direct verbs (e.g., "Before you accept the unit", not "Before acceptance of unit").
- Remove hollow marketing slogans ("supercharge", "seamless", "unlock", "less work, more control") and filler transitions.
- State exact inputs, actions, and expected results; keep technical terms accurate.`,
    whyItWorks:
      'ASD-STE100 was created for aircraft maintenance manuals so technicians worldwide — including non-native speakers — can follow steps unambiguously. Giving this named standard to an LLM immediately cuts word bloat and filler.',
    caseStudy:
      'Example before -> after: "Prior to the seamless acceptance of the unit, verification of all connections is recommended." -> "Before you accept the unit, check all cable connections."',
    pitfalls: [
      'Avoid forcing robotic STE100 onto expressive brand stories where warmth or voice matters.',
      'Do not omit necessary context just to make sentences artificially tiny.',
    ],
    tags: ['copywriting', 'ste100', 'docs', 'system-prompt', 'clarity'],
    source: {
      creator: '@softgirlnocode',
      label: 'ASD-STE100 AI Trick',
      url: 'https://www.tiktok.com/@softgirlnocode/video/7724854510987873544',
    },
  },
  {
    id: 'ui-microcopy-clarity-pass',
    title: 'UI microcopy & label clarity pass',
    category: 'writing-copy',
    origin: 'curated',
    summary: 'Rewrites every button, tooltip, empty state, and error message to say exactly what happens next.',
    whenToUse: 'Final polish pass before launching forms, settings screens, dashboards, or onboarding.',
    prompt: `Audit all user-facing strings in this view (headings, buttons, tooltips, empty states, and errors).
1. Replace generic buttons ("Submit", "OK", "Click here") with specific verb+noun labels ("Save key", "Archive project").
2. Keep every helper subtitle under 14 words in sentence case.
3. For every error message, explain what happened and the single action to fix it.
4. Remove redundant descriptions that only repeat the heading.
Show a concise before -> after table before editing.`,
    whyItWorks:
      'Clear microcopy saves more support tickets and failed clicks than any visual flourish. Reviewing strings in a table exposes repetitive boilerplate immediately.',
    pitfalls: [
      'Do not silently rewrite legally approved terms, privacy notices, or localized keys without approval.',
    ],
    tags: ['copywriting', 'ux', 'buttons', 'errors', 'audit'],
  },

  // --- Design & Anti-Slop ---
  {
    id: 'design-md-brief-gate',
    title: 'DESIGN.md design-brief-first gate',
    category: 'design-anti-slop',
    origin: 'curated',
    summary: 'Forces the agent to propose palette, fonts, layout concept, and banned clichés BEFORE writing any UI code.',
    whenToUse: 'Starting any new landing page, web app, mobile screen, or major redesign.',
    prompt: `If DESIGN.md exists, read it first; otherwise draft a concise design brief before touching any UI.

Before writing code, write a short Design Brief and wait for my approval:
1. Reference & 3-word tone (e.g., "1970s Braun manual — calm, sharp, honest").
2. Palette tokens (1 neutral ramp + 1 primary accent hex + contrast check).
3. Typography pair (2 intentional fonts max + weights + why they fit the domain).
4. Layout concept in 2 sentences (avoid canonical centered hero + 3-column icon cards).
5. One signature motion idea (<400ms ease-out).
6. Banned list check: no purple/cyan glow, no fake testimonials, no eyebrow spam, no nested card borders, no generic buzzwords.`,
    whyItWorks:
      'Without negative refusals and a pre-code gate, LLMs immediately sample the average SaaS template. Approving a 10-line brief first prevents expensive throwaway layouts.',
    pitfalls: [
      'Keep the brief under 20 lines so reviewing it takes 20 seconds.',
    ],
    tags: ['design-system', 'design-md', 'anti-slop', 'brief', 'workflow'],
    source: {
      creator: 'murphmaxxing.com',
      label: '10/10 Signs Website Is AI Slop',
      url: 'https://www.murphmaxxing.com/vault',
    },
  },
  {
    id: 'three-step-unslop-workflow',
    title: '3-step unslop redesign prompt',
    category: 'design-anti-slop',
    origin: 'tiktok',
    summary: 'Replaces generic AI styling using a reference screenshot, an explicit anti-slop audit, and human-picked tokens.',
    whenToUse: 'Fixing an existing vibecoded site that feels unmistakably AI-generated.',
    prompt: `Let's unslop this interface in 3 steps:
1. Match the structure, density, spacing rhythm, and restraint of the reference screenshot(s) I provide — do not copy their brand or text.
2. Audit our current UI against this self-contained AI-slop checklist and list every tell you find:
   - Visual clichés: purple/cyan neon glow, ambient floating orbs, generic gradient backdrops, excessive glass blur with low contrast, cream/terracotta italic-serif templates.
   - Layout clichés: 3-column icon-box grids, bento overload, nested containers with redundant borders, overuse of divider lines, eyebrow pill spam above every heading.
   - Type & copy clichés: fake testimonials, generic buzzwords ("seamless", "supercharge", "unlock"), em-dash overload, ALL-CAPS tracked subtitles everywhere, periods in titles, excessive monospace or negative kerning, section numbering spam (01 / 02 / 03).
   - Surface & motion clichés: over-detailed decorative diagrams, unrequested ASCII/dither effects, autonomous bouncing/pulsing UI, gratuitous squircles, code breadcrumbs, verbose redundant helper text.
3. Propose 3 calm font + neutral/accent token combinations (as CSS custom properties) so I can pick and lock our design system before you restyle every page.`,
    whyItWorks:
      'Showing concrete visual references collapses vague taste words like "modern" or "clean" into measurable spacing, contrast, and typography decisions.',
    pitfalls: [
      'Do not ask AI to "make it look nicer" with zero reference or banned list.',
    ],
    tags: ['unslop', 'redesign', 'tokens', 'anti-slop', 'reference'],
    source: {
      creator: '@charles.unemployed',
      label: '20 AI Design Slop Indicators',
      url: 'https://www.tiktok.com/@charles.unemployed/video/7703999846109318408',
    },
  },
  {
    id: 'named-style-and-font-pairing',
    title: 'Named design style & font pairing prompt',
    category: 'design-anti-slop',
    origin: 'tiktok',
    summary: 'Steers agents toward coherent visual worlds (Bauhaus, Japandi, Utilitarian, Swiss) with matched free Google Fonts.',
    whenToUse: 'Starting brand-heavy landing pages, portfolios, or niche consumer apps.',
    prompt: `Design this interface using a specific, cohesive aesthetic direction — pick one and commit fully:
- Quiet luxury: Cormorant Garamond + Inter (generous whitespace, warm stone neutrals)
- Skincare / editorial: Archivo + crisp neutral grid (clean tight scale, flat photography)
- Utilitarian / technical: IBM Plex Mono strictly for data/labels + Inter + sharp hairline grid + 1 loud signal accent (e.g., safety orange)
- Japandi / calm: warm off-white surfaces, natural muted ink, wide breathing room, quiet motion
Do NOT blend 3 competing styles on one page.`,
    whyItWorks:
      'Inspired by @charles.unemployed’s style taxonomy & free font pairing notes: naming an established design tradition activates much stronger visual coherence than saying "sleek and modern."',
    pitfalls: [
      'Keep accessibility and contrast >= 4.5:1 even when exploring retro or editorial styles.',
    ],
    tags: ['style', 'fonts', 'pairing', 'branding', 'creative'],
    source: {
      creator: '@charles.unemployed',
      label: 'Brand Font Pairings & Named Styles',
      url: 'https://www.tiktok.com/@charles.unemployed/video/7724048248469523713',
    },
  },
  {
    id: 'twenty-point-ux-audit',
    title: '20-point production UX audit prompt',
    category: 'design-anti-slop',
    origin: 'curated',
    summary: 'Systematically audits your app against 20 real-world production polish details one step at a time.',
    whenToUse: 'Hardening an MVP or SaaS app before shipping to real users.',
    prompt: `Audit this codebase against 20 high-impact production UX details:
skeleton loaders, optimistic updates, command menu (⌘K), shortcut hints, undo toasts, stale-while-revalidate, hover prefetch, BlurHash placeholders, view transitions, swipe-to-dismiss sheets, interruptible animations, predictive back, hit slop (>=44px), safe-area insets, OTP autofill, tabular-nums, balanced headlines, continuous corners, idempotency keys, and safe triangle submenus.

Rules:
- Reuse our existing libraries and code conventions.
- Respect prefers-reduced-motion.
- Implement one relevant improvement at a time, checking types/build after each.
- Finish with a concise table: Built / Already done / Skipped (with reason).`,
    whyItWorks:
      'Breaking polish into an explicit checklist with a `Built / Already done / Skipped` report prevents silent omissions and ensures agents do not bloat the app with unnecessary dependencies.',
    pitfalls: [
      'Do not add every single detail if it does not fit the product (e.g., skip OTP autofill on a static blog).',
    ],
    tags: ['audit', 'ux', 'polish', 'checklist', 'production'],
    source: {
      creator: 'murphmaxxing.com',
      label: '20 UX Details Prompt',
      url: 'https://www.murphmaxxing.com/vault',
    },
  },
  {
    id: 'wcag-22-and-dark-mode-audit',
    title: 'WCAG 2.2 AA & dark mode elevation audit',
    category: 'design-anti-slop',
    origin: 'curated',
    summary: 'Checks contrast math, 320px reflow, text-spacing tolerance, unobscured focus, and dark-mode luminance layering.',
    whenToUse: 'Before launching any dark theme, design system, or public-facing application.',
    prompt: `Audit light and dark themes against WCAG 2.2 AA and dark-mode elevation physics:
1. Contrast: >= 4.5:1 normal text (<24px), >= 3:1 large text (>=24px or >=18.66px bold), >= 3:1 non-text UI borders/icons/focus rings.
2. Dark elevation: higher surfaces are lighter (#121212 -> #1E1E1E -> #2D2D2D -> #383838); avoid pure #000000 canvas and pure #FFFFFF body copy (target #E4E4E7 body, #A1A1AA muted); hover lightens in dark mode; translucent white hairline borders (8–12%).
3. Layout tolerance: zero horizontal scroll at 320 CSS px; use min-height on text containers so WCAG 1.4.12 spacing overrides never clip; add scroll-padding-top for Focus Not Obscured (2.4.11).
4. Zoom & Targets: target size >= 24×24px (44px touch); NEVER set user-scalable=no or maximum-scale=1.
List every failing token or element with exact hex replacements.`,
    whyItWorks:
      'Pure black dark themes and faint gray borders pass casual visual glances yet fail real readers in daylight and under accessibility zoom.',
    pitfalls: [
      'Do not darken buttons on hover in dark mode; raise luminance slightly instead.',
    ],
    tags: ['wcag', 'a11y', 'dark-mode', 'oklch', 'contrast', 'audit'],
    source: {
      creator: 'W3C',
      label: 'WCAG 2.2 Level AA',
      url: 'https://www.w3.org/TR/WCAG22/',
    },
  },
  {
    id: 'one-feeling-master-prompt',
    title: '"The One Feeling" Landing Page Prompt',
    category: 'design-anti-slop',
    origin: 'curated',
    summary: 'Locks one singular emotional target, photo-sampled 3-color palette, 4px spacing scale, radius hierarchy, and interaction-only motion.',
    whenToUse: 'Starting a fresh flagship landing page or redesigning away from generic purple or terracotta AI templates.',
    prompt: `Build a minimal, high-craft landing page for [PRODUCT/SERVICE].
THE ONE FEELING: [e.g., "calm and exact" or "alpine and honest"]. Every choice serves this. When in doubt, remove instead of adding.

Strict craft rules:
- Color: 1 neutral canvas tinted to the subject + 1 accent sampled from real photography. Avoid purple glows AND cream/terracotta "Claude slop" (#FAF6F0 + #C96442 + italic serif word).
- Hierarchy: Left-aligned hero with real subject visual on right (or 3-layer depth wordmark with -4% tracking). 1 primary CTA (44-48px tall) with concrete action label + at most 1 underlined secondary link.
- Proof: Replace emoji feature claims with 1 compact card of real tabular numbers.
- Grid & Radii: 4px spacing scale (sections 80-128px apart). Tags 4-6px, inputs/buttons 8-10px, cards 12-16px (inner = outer - padding).
- Motion: Interaction-only using cubic-bezier(0.22, 1, 0.36, 1) — 120-180ms hover/press, 300-500ms entrances. Nothing bounces or pulses on its own.`,
    whyItWorks:
      'Giving one emotional target plus exact numeric spacing, radius, and negative constraints keeps the model from piling competing trends onto one screen.',
    pitfalls: [
      'Avoid supplying 3 conflicting aesthetic adjectives that pull layout decisions apart.',
    ],
    tags: ['landing', 'anti-slop', 'palette', 'typography', 'motion', 'brief'],
  },
  {
    id: 'color-calibration-and-scrim-pass',
    title: 'Single-Hue OKLCH Calibration & Accent Audit',
    category: 'design-anti-slop',
    origin: 'curated',
    summary: 'Eliminates hue drift, muddy sRGB gradients, harsh 2-stop photo scrims, and over-saturated accents in one disciplined pass.',
    whenToUse: 'When UI colors feel slightly mismatched, garish, or flat despite picking a nice brand hue.',
    prompt: `Inspect our current palette tokens and visual surfaces:
1. Lock shades of each color into 5 steps within one OKLCH hue family so lightness rises evenly with zero hue drift.
2. Check 60-30-10 balance: 60% neutral canvas, 30% surface step, 10% single accent (warm page -> cool accent, cool -> warm; dark -> bright, light -> deep). Lower chroma if any hue vibrates.
3. Replace complementary sRGB gradients with \`linear-gradient(... in oklch, ...)\` to kill muddy gray midpoints.
4. Upgrade 2-stop linear image scrims to 6-stop eased alpha ramps.
5. Output the updated CSS custom properties and before/after contrast ratios (>=4.5:1 normal, >=3:1 UI).`,
    whyItWorks:
      'Most "almost good" palettes suffer from accidental hue shifts in HSL and harsh linear alpha stops — OKLCH fixes both mathematically.',
    pitfalls: [
      'Do not leave pure #000000 backgrounds or pure #FFFFFF body walls in dark mode.',
    ],
    tags: ['oklch', 'color', 'gradient', 'scrim', 'contrast', 'accent'],
  },
  {
    id: 'screenshot-design-review',
    title: 'Design review from a screenshot',
    category: 'design-anti-slop',
    origin: 'curated',
    summary: 'Turns a screenshot into a short, ranked list of problems, each with evidence, a fix, and a way to check it.',
    whenToUse: 'You have an image of a screen and want a critique you can act on, with or without the code.',
    prompt: `Review the attached screenshot of [SCREEN]. Its user is [WHO], and the main task is [TASK].

First, state what you see in 3 lines: the element that draws the eye first, the primary action, and the order in which a new user would read the screen. If this order does not match the main task, that is finding 1.

Then list at most 7 findings, with the largest effect on the task first. For each one give:
- Location: the exact text or position in the image.
- Problem: what the user gets wrong or does slowly because of it.
- Fix: one specific change, with values (size, space, color, or new wording).
- Evidence: "visible" if the image proves it, or "check" if you need the code or the live page.

Cover these areas, and skip any that have no real problem: hierarchy, grouping and spacing, alignment, text contrast, label wording, density, and missing states.

Rules:
- Do not guess exact contrast ratios, font names, or pixel values from the image. Mark them "check" and say how to measure them.
- Do not suggest a new visual style unless the current one blocks the task.
- List 2 things that work and must not change.

Verify: read your list again next to the image. Remove each finding that you cannot point to. If you can edit the code, apply the first 3 fixes, take a new screenshot at the same size, and compare the two before you report.`,
    whyItWorks:
      'A model that reviews an image tends to give general advice and invented measurements. The split between "visible" and "check" keeps facts apart from guesses, and the limit of 7 makes it rank the findings.',
    pitfalls: [
      'One screenshot cannot show hover, focus, error, or small-screen behavior. Ask for those images, or review the live page.',
      'Remove customer names and other private data from the image before you share it.',
    ],
    tags: ['design review', 'screenshot', 'critique', 'hierarchy', 'audit', 'feedback', 'visual'],
  },

  // --- Motion, Mobile & Desktop ---
  {
    id: 'ten-percent-speed-motion-audit',
    title: '10% speed motion audit (Jakub Krehel)',
    category: 'motion-platform',
    origin: 'curated',
    summary: 'Inspects animations at slow-motion speed to catch awkward icon morphs, clipping shadows, and text jitter.',
    whenToUse: 'After implementing transitions, modals, drawers, tabs, or interactive cards.',
    prompt: `Review all animations and transitions in this UI as if playing them back at 10% speed:
1. Check icon morphs/swaps for misaligned SVG centers or awkward path crossings.
2. Check shadows, borders, and rounded corners for clipping or mismatched concentric radii during scale.
3. Verify enter vs. exit asymmetry (exits ~40% faster, ease-in, no bounce).
4. Verify rapid mid-flight clicks interrupt smoothly with zero snap/lockout.
5. Check text sharpness and confirm only transform/opacity/clip-path are animated.
List every flaw and fix only what you verified.`,
    whyItWorks:
      'Human eyes notice cheap motion as a vague "off" feeling at 100% speed. Checking frame-by-frame (or at 10% playback in Chrome DevTools Animations panel) exposes exact root causes instantly.',
    pitfalls: [
      'Do not add extra keyframes just to look fancy; delete unnecessary motion instead.',
    ],
    tags: ['motion', 'audit', 'polish', 'animations-dev', 'devtools'],
  },
  {
    id: 'mobile-native-feel-pass',
    title: 'Mobile native-feel polish pass (iOS & Android)',
    category: 'motion-platform',
    origin: 'curated',
    summary: 'Hardens responsive web apps or React Native screens with thumb zones, safe areas, sheets, and 44px targets.',
    whenToUse: 'Before launching a mobile web app, PWA, or cross-platform mobile build.',
    prompt: `Do a mobile ergonomics and physics pass on this app at 390×844 viewport width:
1. Ensure viewport-fit=cover and env(safe-area-inset-*) padding on fixed headers/bars/sheets.
2. Expand every interactive icon/button target to >= 44×44px (48dp Android) via hit slop/padding without overlap.
3. Keep primary CTAs inside the lower thumb arc, never stranded in the top-left corner.
4. Add swipe/detent dismissal (plus visible close buttons) to mobile bottom sheets.
5. Disable hover-only reveals and magnetic cursors on @media (pointer: coarse).`,
    whyItWorks:
      'Most AI web outputs look fine at 1440px and break miserably under one-handed thumb use on a 390px phone screen.',
    pitfalls: [
      'Never rely solely on hidden swipe gestures without tap alternatives.',
    ],
    tags: ['mobile', 'ios', 'android', 'pwa', 'ergonomics'],
  },
  {
    id: 'desktop-power-user-pass',
    title: 'Desktop power-user polish pass (macOS & Windows)',
    category: 'motion-platform',
    origin: 'curated',
    summary: 'Upgrades SaaS dashboards and tools with keyboard navigation, split panes, scrubbers, and context menus.',
    whenToUse: 'Building productivity software, Electron/Tauri apps, IDEs, or data-dense SaaS apps.',
    prompt: `Audit this workspace for desktop power-user polish:
1. Wire ⌘K / Ctrl+K command palette with persistent action footer and Escape restore focus.
2. Add j/k + arrow navigation on dense master-detail lists (guarded when inputs are focused).
3. Use scrollbar-gutter: stable so opening modals causes zero horizontal jump.
4. Check resizable split panes, right-click context menu edge clamping, and Undo/Redo (⌘Z / ⌘⇧Z) where applicable.
5. Keep background sync status inside a quiet bottom bar instead of spamming popups.`,
    whyItWorks:
      'Desktop users judge software quality by keyboard responsiveness and zero-friction direct manipulation.',
    pitfalls: [
      'Never override native Copy/Paste right-click menus inside text inputs.',
    ],
    tags: ['desktop', 'macos', 'windows', 'keyboard', 'productivity'],
  },
  {
    id: 'modern-css-replace-js-audit',
    title: 'Modern CSS Replacement Audit (Read-Only)',
    category: 'motion-platform',
    origin: 'curated',
    summary: 'Finds JS listeners and wrappers replaceable by native Baseline CSS (scroll(), position-try, field-sizing, :playing, <details> fragments, border-area).',
    whenToUse: 'Simplifying frontend bundles and eliminating jittery layout/scroll JS.',
    prompt: `Inspect this codebase with NO edits yet and rank where modern CSS can cleanly replace fragile JS or wrapper markup:
1. animation-timeline: scroll() — replacing scrollLeft/scrollTop progress listeners.
2. position-try: flip-block — replacing getBoundingClientRect() popover flip logic.
3. field-sizing: content — replacing scrollHeight textarea auto-grow scripts.
4. background-clip: border-area / padding-box+border-box — replacing mask/wrapper gradient borders.
5. :has(audio:playing) — replacing play/pause/ended style state handlers.
6. <a href="#inner-id"> inside <details> — replacing hashchange accordion glue.
7. @view-transition { navigation: auto; } — same-origin route transitions.
For each match, list file:line, what JS can be removed, fallback risk, and how to test reduced motion + small viewports.`,
    whyItWorks:
      'A read-only audit uncovers high-confidence deletions and GPU-native wins without risking surprise browser-support regressions.',
    pitfalls: [
      'Always check fallback styling and keep analytics/focus/keyboard handlers separate from pure CSS visuals.',
    ],
    tags: ['css', 'audit', 'scroll-timeline', 'anchor', 'field-sizing', 'baseline'],
  },
  {
    id: 'apple-hig-native-review',
    title: 'Apple HIG & Liquid Glass native review',
    category: 'motion-platform',
    origin: 'curated',
    summary: 'Audits iOS, macOS, and Apple-inspired web UI against Liquid Glass layering, 44pt targets, Dynamic Type, and Reduce Transparency.',
    whenToUse: 'Reviewing SwiftUI/UIKit screens, responsive PWAs, or macOS desktop tools.',
    prompt: `Audit this UI against Apple Human Interface Guidelines:
1. Verify translucent Liquid Glass sits strictly on floating navigation/control chrome (tab bars, toolbars, sidebars, search islands) — NEVER on content cards or list rows.
2. Confirm solid surface fallbacks exist for prefers-reduced-transparency: reduce.
3. Check touch targets are >= 44×44pt (with hit slop where visual icons are smaller).
4. Verify typography aligns to SF Pro Dynamic Type (Body 17pt baseline, 11pt iOS / 10pt macOS minimum floor).
5. Check safe-area insets and confirm macOS dialog commit buttons sit far right ([Cancel] [Primary]).
Output a concise table: Pass / Fix needed (file & line) / Suggested patch.`,
    whyItWorks:
      'Generic mobile outputs slap frosted blur onto every card and ignore platform button order. Grounding review in concrete HIG numbers catches visual drift fast.',
    pitfalls: [
      'Do not force macOS right-aligned dialog order onto native Windows Fluent 2 builds.',
    ],
    tags: ['apple', 'hig', 'liquid-glass', 'ios', 'macos', 'audit'],
    source: {
      creator: 'Apple Developer',
      label: 'Human Interface Guidelines',
      url: 'https://developer.apple.com/design/human-interface-guidelines/',
    },
  },
  {
    id: 'responsive-pass-across-screen-shapes',
    title: 'Responsive pass across screen shapes',
    category: 'motion-platform',
    origin: 'curated',
    summary: 'Tests one page at narrow, short, square, and wide sizes, then fixes the cause of each break.',
    whenToUse: 'A page looks right on your laptop and one phone, but not on small phones, landscape, foldables, tablets, or half-width windows.',
    prompt: `Make [PAGE] work on every screen shape, not only on one phone and one laptop.

Result: at each size below there is no horizontal page scroll, nothing is cut off or overlaps, and the primary action is visible or one short scroll away.

Sizes (CSS px, width x height): 320x568, 390x664, 466x548 (nearly square, such as a folded phone), 844x390 (phone in landscape), 768x1024, 960x600 (half-width window), 1280x720, 1920x1080. Also test 1280x720 at 200% and 400% browser zoom.

Steps:
1. Before you edit, take a screenshot at each size. List each break with its cause in the CSS, not only the symptom.
2. Fix the cause. Use these in order: remove fixed widths and heights, use fluid grids (repeat(auto-fit, minmax(min(100%, 16rem), 1fr))), add a container query for a component that lives in different slots, then add a media query. Add a max-height query for short screens.
3. Use 100dvh or svh with a 100vh fallback, safe-area insets on edge bars, and clamp() type with a rem part.
4. Do not hide content to make it fit, and do not put overflow-x: hidden on the page.

Verify at every size:
- document.documentElement.scrollWidth <= document.documentElement.clientWidth is true.
- Scroll from top to bottom and open each menu and dialog. Each one can scroll and can be closed.
- Resize the window slowly from 320 to 1920 and look for widths between the sizes that break.

Report a table: size, problem, cause, fix, and result. Show the before and after screenshots for the two worst sizes.`,
    whyItWorks:
      'Most responsive checks use two portrait widths, so short and square screens are never seen. A fixed list of sizes and one measurable overflow test give the agent a clear finish line.',
    pitfalls: [
      'Do not accept a separate breakpoint for each device. Ask for the content reason behind each query.',
      'Browser emulation does not show real toolbars or the on-screen keyboard. Check one real phone before launch.',
    ],
    tags: ['responsive', 'viewport', 'landscape', 'foldable', 'reflow', 'zoom', 'container query', 'mobile', 'overflow'],
  },

  // --- Verification & Workflows ---
  {
    id: 'matt-pocock-grill-me-interview',
    title: 'Matt Pocock "Grill Me" frontend scoping',
    category: 'verification-workflow',
    origin: 'curated',
    summary: 'Makes the agent interview you with 3–5 sharp questions before guessing layouts or architecture.',
    whenToUse: 'When your feature idea is still fuzzy or high-stakes before writing any code.',
    prompt: `Before writing any code or layouts, act as a Principal Design Engineer. Grill me relentlessly with 3–5 concise multiple-choice or direct questions covering:
- Who uses this daily and the #1 action they take
- Target platform priority (Web, Mobile, Desktop)
- Aesthetic reference / vibe and hard constraints
- Edge cases (empty, loading, error, offline, mobile 390px)
Wait for my answers, summarize the plan in 10 lines, and only then start coding.`,
    whyItWorks:
      'Five minutes of targeted Q&A eliminates hours of rebuilding the wrong layout, wrong density, or wrong component tree.',
    pitfalls: [
      'Do not let the agent ask 25 low-value trivia questions; cap at 3–5 critical decisions.',
    ],
    tags: ['workflow', 'planning', 'matt-pocock', 'interview', 'scoping'],
  },
  {
    id: 'real-browser-verification-loop',
    title: 'Real-browser end-to-end verification loop',
    category: 'verification-workflow',
    origin: 'curated',
    summary: 'Requires the agent to boot the app, click through flows in a real browser, check mobile width, and prove results.',
    whenToUse: 'Finishing any interactive UI task instead of trusting "the build compiled."',
    prompt: `Do not stop just because TypeScript and the build pass. Run a full verification loop:
1. Start the local dev/preview server.
2. Open the app in a real browser at both 1440×900 (desktop) and 390×844 (mobile).
3. Test every primary user flow (search, filter, submit, modal open/Esc, keyboard Tab/Enter, error states).
4. Verify zero console errors, zero horizontal overflow, clean dark/light contrast, and state persistence across reload if applicable.
5. Capture screenshots as proof, fix any issues found, and re-verify before reporting done.`,
    whyItWorks:
      'Static compilation catches syntax bugs, not focus races, blank canvases, clipped buttons, or broken scroll locks.',
    pitfalls: [
      'Always stop background dev/preview servers cleanly when verification finishes.',
    ],
    tags: ['testing', 'browser', 'qa', 'verification', 'loop'],
    source: {
      creator: 'murphmaxxing.com',
      label: 'Verification Loop for Claude Code',
      url: 'https://www.murphmaxxing.com/vault',
    },
  },
  {
    id: 'standalone-artifact-builder',
    title: 'Bespoke standalone tool / artifact prompt',
    category: 'verification-workflow',
    origin: 'tiktok',
    summary: 'Builds a self-contained single-purpose interactive app (e.g., 2D/3D planner, calculator, visualizer) ready to share.',
    whenToUse: 'Rapid internal tools, client demos, interactive floorplans, and shareable Claude Artifacts.',
    prompt: `Build a self-contained, interactive single-purpose tool for [GOAL] with zero filler marketing chrome:
- Put the live interactive canvas/workspace front and center above the fold.
- Include only the essential mode toggles (e.g., Plan / 3D / Preview) and compact sidebar controls.
- Persist user edits locally and add clean Share / Export state actions.
- Keep styling calm, crisp, and domain-native.`,
    whyItWorks:
      'Inspired by the shareable 3D office walkthrough artifact demo: modern coding agents excel at shipping tailored micro-apps directly to clients or teammates in minutes.',
    pitfalls: [
      'Do not bury the interactive tool beneath a giant SaaS hero section.',
    ],
    tags: ['artifact', 'tool', 'prototype', 'interactive'],
    source: {
      creator: '@0_f.fusinato_tauane',
      label: 'Shareable Claude Artifact 3D Planner',
      url: 'https://www.tiktok.com/@0_f.fusinato_tauane/video/7721392569573313805',
    },
  },
  {
    id: 'vercel-web-interface-audit',
    title: 'Vercel Web Interface Guidelines & motion audit',
    category: 'verification-workflow',
    origin: 'curated',
    summary: 'Audits web forms, hit areas, links, URL state, and Emil Kowalski motion laws before shipping.',
    whenToUse: 'Pre-launch code review for any React, Next.js, or Vite web interface.',
    prompt: `Audit this frontend code against Vercel Web Interface Guidelines and Emil Kowalski's 7 motion laws:
1. Hit areas >= 24px desktop / >= 44px touch; zero dead zone between checkbox and label.
2. Forms: never block onPaste; mobile inputs >= 16px (prevents iOS auto-zoom); Enter submits single-line, Cmd/Ctrl+Enter submits textarea; spellCheck={false} on emails/codes/usernames; focus first invalid field on failed submit; warn on unsaved changes.
3. State & Links: native <a>/<Link> (no <div onClick>); URL query params hold shareable filter/tab state; loading buttons preserve exact width.
4. Motion: no scale(0) entrances (start at 0.93–0.95); :active scale(0.97) 160ms ease-out; ease-out for entrances; instant subsequent tooltips; <300ms budget (0ms on high-frequency daily actions); no transition: all; pause decorative loops >5s.
Report exact file:line violations with minimal diffs.`,
    whyItWorks:
      'Turns subjective "feels rough" web bugs into concrete, checkable DOM and CSS assertions an agent can verify line by line.',
    pitfalls: [
      'Avoid animating keyboard-heavy row selections or command menus purely to look polished.',
    ],
    tags: ['vercel', 'emil-kowalski', 'audit', 'forms', 'motion', 'checklist'],
    source: {
      creator: 'Vercel Labs',
      label: 'Web Interface Guidelines',
      url: 'https://github.com/vercel-labs/web-interface-guidelines',
    },
  },
  {
    id: 'empty-loading-error-state-pass',
    title: 'Empty, loading, and error state pass',
    category: 'verification-workflow',
    origin: 'curated',
    summary: 'Finds every view that loads data, and designs the states that normal test data never shows.',
    whenToUse: 'The main flow works, but nobody has looked at slow networks, new accounts, failed requests, or very long data.',
    prompt: `Complete the missing states for [VIEW OR FEATURE].

1. List each place that loads or changes data. For each one, mark which of these states exist today: first load, refresh, empty because it is new, empty because of a filter, partial data, error, offline, no permission, and very long content.
2. Build the missing states that can really happen. Use these rules:
   - Loading: under about 1 second, show nothing or a skeleton with the same size as the content. For longer, name the step. On refresh, keep the old content on the screen.
   - Empty and new: say what will appear here, and give one action that creates it.
   - Empty and filtered: name the active filter, and offer to clear it.
   - Error: say what failed in plain words, keep what the user typed, and offer Retry. Show one failed section as failed, not the whole page.
   - Long content: wrap text that must be read. Truncate only names and IDs, and keep the full value reachable.
3. Use the components and tokens that already exist. No new illustrations.

Verify each state in the running app, not by reading the code. Force it: slow the network, block the request, return an empty list, return a 500, and insert a 200-character name. For each state check that:
- The layout does not jump when the state changes.
- The state is announced to screen readers (role="status" for loading and empty results, role="alert" for errors).
- Focus is not lost, and Retry works with the keyboard.

Report the table from step 1 with a screenshot for each new state, and list the states you left out with the reason.`,
    whyItWorks:
      'Agents build the success path, because it is the one in the request. A table of named states turns "handle errors" into cells that are either filled or empty, and forcing each state proves that it works.',
    pitfalls: [
      'Do not leave test delays, fake errors, or mock data in the code.',
      'Do not add a state that cannot happen. An extra branch is code that nobody tests.',
    ],
    tags: ['empty state', 'loading', 'error', 'skeleton', 'offline', 'retry', 'edge cases', 'states', 'qa'],
  },
  {
    id: 'forms-usability-pass',
    title: 'Form usability and error pass',
    category: 'verification-workflow',
    origin: 'curated',
    summary: 'Reworks a form so that people can fill it with autofill and the keyboard, and can recover from every error.',
    whenToUse: 'Sign-up, checkout, settings, or any form that people leave before the end or ask for help with.',
    prompt: `Improve [FORM] so that a first-time user can complete it on a phone without help.

Before you edit, list every field with its purpose. Mark each field that could be removed, filled from data we already have, or asked later. Do not remove a field without my approval.

Then apply this standard:
- Each input has a visible label connected with for and id. Hints sit between the label and the input. Optional fields say "optional".
- Set the right type, inputmode, and autocomplete. Input text is at least 16px. Paste works everywhere.
- Show errors on submit, and on blur for formats. Never show one during the first entry. Clear it as soon as the value is valid.
- Each message sits next to its field, says how to fix the problem, and is connected with aria-describedby and aria-invalid.
- On a failed submit, keep every value and move focus to the first invalid field.
- The submit button stays enabled, names the result ("Create account"), and cannot send twice while a request runs.
- A server error shows in the form with Retry, and nothing is lost.

Verify in a real browser at 390px and 1280px, and record the result of each test:
1. Submit empty. Is focus on the first invalid field, and is its message clear when you read it alone?
2. Complete the form with the keyboard only.
3. Paste values with extra spaces, a phone number with dashes, and a name with an accent or apostrophe.
4. Make the server return an error, then retry.
5. Double-click submit. Is there exactly one request?
6. Run an automated accessibility check, such as axe, and report the count of violations before and after.

Finish with a before and after table of fields, messages, and test results.`,
    whyItWorks:
      'Form problems show up in the failure path, which a visual review never reaches. The six tests make the agent use the form in the way that real people break it.',
    pitfalls: [
      'Use test data only. Never enter real card numbers or personal data to test a form.',
      'Keep the server checks. Validation in the browser helps the user, and it is not a security control.',
    ],
    tags: ['forms', 'validation', 'errors', 'autofill', 'checkout', 'sign-up', 'keyboard', 'a11y', 'qa'],
  },
  {
    id: 'ai-chat-interface-build',
    title: 'AI chat interface build',
    category: 'verification-workflow',
    origin: 'curated',
    summary: 'Builds a streaming chat with Stop, visible tool steps, sources, approvals, and recovery from failure.',
    whenToUse: 'Adding an assistant, copilot, or agent console to a product, or repairing one that only works in the demo.',
    prompt: `Build a chat interface for [ASSISTANT AND ITS JOB]. Use our existing components and tokens. If no model endpoint exists, write a mock that streams text, calls one tool, asks for one approval, and can fail on demand.

It is done when a user can:
- Send with Enter, add a line with Shift+Enter, and keep a draft while an answer streams. Enter must not send while an input method editor (IME) is composing text.
- Read from the top of a long answer while it streams. The thread follows new text only when the user is at the bottom. Otherwise it stays still and shows "Jump to latest".
- Press Stop at any time. The request is cancelled, the partial answer stays, and the prompt can be edited and sent again.
- See what the assistant is doing as real steps with a state: running, done, or failed. Details are closed by default. Show only steps that really happened.
- Open the source of a claim from a citation next to it. An answer without sources says so.
- Approve, edit, or reject an action that deletes, pays, sends, or shares. The card shows the exact action and target.
- Recover from a lost connection with Retry, without typing the prompt again.

Also:
- Render Markdown safely: sanitize HTML, and do not load remote images from model output automatically.
- Give the thread role="log" and a label. Set aria-live="off" on the message that is streaming, and use a separate role="status" element to announce "Generating" and then the finished answer, not each token. Keep focus in the input.
- The first screen shows 3 or 4 example prompts that fit this product, not a generic greeting.

Verify with the running app at 390px and 1280px, in light and dark: a 2,000-word answer with code and a wide table, scroll up during the stream, Stop during a tool call, reject an approval, cut the network during an answer, and use the keyboard only. Report each test as pass or fail, with a screenshot of the approval and error states.`,
    whyItWorks:
      'The list describes what the user can do, not which components to use, so the agent must build the hard parts: interruption, scrolling, approval, and failure. The mock makes each case repeatable.',
    pitfalls: [
      'Keep the API key on the server. Never put it in browser code.',
      'Do not ask for approval on every step. People stop reading, and then approve the dangerous one.',
    ],
    tags: ['ai', 'chat', 'streaming', 'agent', 'stop', 'citations', 'approval', 'tool call', 'assistant', 'build'],
  },
  {
    id: 'data-table-build',
    title: 'Data table build',
    category: 'verification-workflow',
    origin: 'curated',
    summary: 'Builds a table for real comparison work, with sorting, filters, selection, and a planned small-screen layout.',
    whenToUse: 'Admin lists, orders, invoices, logs, or users, when a default table is hard to scan or breaks on phones.',
    prompt: `Build a data table for [RECORDS]. The main question the user brings to it is [QUESTION, for example "which invoices are late?"].

Start with the content. Propose the columns in order of use, the default sort, and the filters. Explain each in one line, and say which columns you left out. Every column must help to answer the main question.

Then build it:
- Real <table> markup with a <caption>, <th scope="col">, and a <th scope="row"> that names the record.
- Text aligned to the start. Numbers aligned to the end, with tabular-nums, equal decimals, and the unit in the header.
- Sort buttons inside the headers, with aria-sort on the active column only. Sort, filters, and page are in the URL.
- A sticky header. If the table scrolls sideways, the first column is sticky too.
- Row selection with a mixed state in the header checkbox, and a bar with the count and the bulk actions. Say if "Select all" covers this page or all results.
- Different displays for zero, not set, loading, no results, and failed.
- Under 640px: if users compare rows, keep the table in a labeled scroll region that can take focus. If they look for one record, use cards with the 2 or 3 key values. Tell me which one you chose and why.

Use realistic test data: 0, 1, and 1,000 rows, one very long name, one negative amount, one missing value, and one date in another year.

Verify in the browser:
1. Answer the main question from the first screen in under 10 seconds, with no clicks. If you cannot, change the columns or the sort.
2. Sort, filter, select, and open a row with the keyboard only.
3. Reload the page. The sort and the filters are still there.
4. At 320px wide the page does not scroll sideways. Only the table region does.
5. An automated accessibility check, such as axe, reports no violations.

Report the results, with screenshots at 390px and 1280px.`,
    whyItWorks:
      'Starting from the question decides the columns, the order, and the mobile layout, which are the choices that make a table useful. The test data includes the values that usually break alignment.',
    pitfalls: [
      'Do not build a custom grid if a table library is already in the project. Style that one.',
      'Selection and bulk delete across pages needs a clear count and an undo or confirmation step.',
    ],
    tags: ['table', 'data grid', 'sorting', 'filters', 'bulk actions', 'dashboard', 'admin', 'tabular', 'build'],
  },

  // --- Prompt Anti-Patterns (Weak vs. High-Craft) ---
  {
    id: 'prompt-antipattern-god-prompt',
    title: 'One-shot "build the entire app" prompt',
    category: 'prompt-anti-patterns',
    origin: 'curated',
    summary: 'Asking for auth, database, 12 screens, animations, and tests in one paragraph creates shallow half-wired code.',
    whenToUse: 'Slice work into vertical steps with a design brief and verification checkpoint between slices.',
    prompt: `Step 1 only: Build the core layout shell and data model with realistic sample data. Stop and verify types, build, and mobile/desktop screenshots before we wire the next screen.`,
    whyItWorks:
      'Smaller vertical slices stay well inside context limits and let you catch structural mistakes early before they compound across 30 files.',
    pitfalls: ['Avoid massive 10-feature wishlists without explicit phase stops.'],
    tags: ['anti-pattern', 'prompting', 'workflow', 'scoping'],
    comparison: {
      weakLabel: 'Weak prompt (sprawling bugs)',
      weakPrompt: 'Build my full social commerce app with auth, feed, payments, chat, notifications, admin panel, and custom animations all at once.',
      strongLabel: 'High-craft prompt',
      strongPrompt: 'Build only the design tokens + main feed card first using mock data. Run tsc + build + browser check at 1440px and 390px, then stop for review before Phase 2.',
    },
  },
  {
    id: 'prompt-antipattern-no-verify-done',
    title: 'Accepting "should work now" without visual proof',
    category: 'prompt-anti-patterns',
    origin: 'curated',
    summary: 'Skipping real-browser verification lets invisible canvas bugs, Enter focus races, and mobile clipping slip straight to prod.',
    whenToUse: 'Always require live browser interaction checks at desktop and mobile widths before declaring UI done.',
    prompt: `Start the preview server, test the real UI in a browser at 1440×900 and 390×844, verify zero console errors, test keyboard Escape/Enter and mobile touch targets, and share screenshot proof before saying done.`,
    whyItWorks:
      'AI agents cannot catch visual clipping or focus races purely from reading JSX.',
    pitfalls: ['Never skip re-verification after applying a bug fix.'],
    tags: ['anti-pattern', 'prompting', 'testing', 'qa'],
    comparison: {
      weakLabel: 'Weak prompt (ships broken UI)',
      weakPrompt: 'Fix the modal button and tell me when it is done.',
      strongLabel: 'High-craft prompt',
      strongPrompt: 'Fix the modal button, rebuild, open in a real browser, test clicking + Enter + Escape, check console errors and 390px layout, and confirm before replying.',
    },
  },
  {
    id: 'self-contained-frontend-craft-system-prompt',
    title: 'Self-contained frontend craft system prompt',
    category: 'design-anti-slop',
    origin: 'curated',
    summary: 'Drop-in zero-dependency instruction block covering optical typography, dark elevation, 4px spacing, compositor motion, and anti-slop copy.',
    whenToUse: 'System rules or opening prompt for any AI coding agent session without local skill files.',
    prompt: `You tend to converge toward generic "on-distribution" AI templates. Avoid this by making intentional, domain-fitted frontend choices:
- Typography: Pair one characterful display face (or optical system sans) with a crisp body face; tight display tracking (-0.025em to -0.03em), 1.45-1.5 body leading, balanced headlines, tabular-nums on numeric columns/badges, and no ALL-CAPS tracked subtitle spam.
- Color & Surfaces: Lock CSS custom properties upfront — one calm neutral ramp and one sharp accent rather than timid pastel washes or cliché purple-cyan glows. Ensure >=4.5:1 text contrast and >=3:1 UI borders. In dark mode, step surface luminance upward (#121212 -> #1E1E1E -> #2D2D2D) with translucent white hairlines.
- Layout & Touch: Use 4px spacing increments, concentric border radii (inner = outer - padding), >=44x44px touch targets, 16px+ mobile inputs, and safe-area insets.
- Motion: Animate transform/opacity/clip-path only. Enter with ease-out from scale(0.95) (never 0), exit ~40% faster with ease-in, stay under 300ms, and honor prefers-reduced-motion.
- Anti-Slop: Avoid purple/cyan neon glows, fake testimonials, eyebrow pill spam, nested card borders, 3-column icon-box clichés, and buzzword copy ("seamless", "supercharge"). Write copy in ASD-STE100 plain language.`,
    whyItWorks:
      'Bundles typography, color physics, touch ergonomics, motion math, and anti-slop refusals into one self-contained ~160-word prompt with zero broken paths.',
    pitfalls: [
      'Avoid piling conflicting aesthetic instructions on top of this baseline.',
    ],
    tags: ['system-prompt', 'frontend', 'craft', 'self-contained', 'anti-slop', 'tokens'],
  },
  {
    id: 'live-api-lookup-agent-prompt',
    title: 'Live API lookup prompt (web-capable agents)',
    category: 'verification-workflow',
    origin: 'curated',
    summary: 'Lets web-capable coding agents fetch focused patterns, sound recipes, style kits, or starter CSS tokens straight from the live API.',
    whenToUse: 'Web-enabled agents (Claude Code, Codex, Cursor with fetch) needing exact specs without dumping a giant file into context.',
    prompt: `Before building or auditing UI, fetch focused design guidance from ui.md:
- Search patterns, sounds, style kits, HIG rules, prompts, or exemplar sites:
  https://uimd.dev/api/search?q=<topic>&format=md
- Pull ready-to-paste CSS tokens (apple-hig | dark-ladder | motion | all):
  https://uimd.dev/api/tokens?preset=apple-hig&format=css
Apply the returned timing specs, accessibility rules, and anti-slop constraints directly.`,
    whyItWorks:
      'Targeted query retrieval keeps context windows lean while grounding every UI decision in exact timings, accessibility notes, and tested snippets.',
    pitfalls: [
      'Do not fetch full JSON dumps when a focused /api/search query returns the exact 2–5 specs you need.',
    ],
    tags: ['api', 'search', 'tokens', 'web-agent', 'retrieval', 'workflow'],
  },
];
