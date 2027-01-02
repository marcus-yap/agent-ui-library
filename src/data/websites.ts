import type { WebsiteEntry } from '../types/catalog';

export const WEBSITES_LIBRARY: WebsiteEntry[] = [
  // --- Apple & Native ---
  {
    id: 'apple-dot-com',
    name: 'Apple',
    domain: 'apple.com',
    url: 'https://www.apple.com/',
    category: 'apple-native',
    summary: 'Flagship product storytelling driven by generous negative space, crisp photography, and single-line headlines.',
    whatToStudy: [
      'Zero-clutter hero pacing: one headline, one short subhead, two small pill actions, and unobstructed imagery.',
      'Smooth light-to-dark chapter alternation that frames hardware without nested card borders.',
    ],
    breakdown: {
      typography: 'SF Pro Display with tight negative tracking (-0.03em) paired with short sentence-case headlines and concise 1-line subheads.',
      surfaces: 'Alternating full-bleed light (#F5F5F7) and charcoal (#161617) chapters with zero nested card borders.',
      signatureDetail: 'Hardware photography framed with smooth eased alpha scrims and scroll-linked reveal beats.',
      avoidCopying: 'Trademark copy, product photography, or 500px vertical voids on data-heavy SaaS workflows.',
    },
    notablePatterns: ['depth-layered-hero-type', 'eased-scrim-gradient', 'scroll-reveal'],
    palette: { bg: '#F5F5F7', surface: '#FFFFFF', accent: '#0071E3', ink: '#1D1D1F' },
    stylePrompt: `Build a product showcase layout with flagship editorial restraint (no copied branding or text):
- Give every hero section one tight sentence-case headline, a concise 1-line descriptor, and at most two capsule actions.
- Alternate full-bleed light (#F5F5F7) and charcoal (#161617) sections instead of wrapping items in bordered boxes.
- Use smooth eased alpha scrims behind overlaid copy and animate only transform/opacity on scroll.`,
    tags: ['product', 'showcase', 'editorial', 'light-dark', 'minimal'],
  },
  {
    id: 'things-3',
    name: 'Things 3',
    domain: 'culturedcode.com',
    url: 'https://culturedcode.com/things/',
    category: 'apple-native',
    summary: 'Masterclass in calm productivity UI with tactile checkboxes, soft depth, and zero visual shouting.',
    whatToStudy: [
      'Generous row breathing room and delicate color coding that keeps dense task lists peaceful.',
      'Crisp, lightweight micro-interactions for checking off tasks, dragging dates, and expanding cards.',
    ],
    breakdown: {
      typography: 'Classic SF Pro neutral weights with generous line-height breathing room and quiet weight hierarchy.',
      surfaces: 'Calm source-list sidebar and flat white canvas reserving soft elevation strictly for active expanded rows.',
      signatureDetail: 'Tactile circular checkboxes with crisp stroke draw and effortless inline date drag-and-drop.',
      avoidCopying: 'macOS-only hover idioms without touch hit-slop or burying critical actions behind hidden gestures.',
    },
    notablePatterns: ['ring-to-checkbox', 'gap-opening-reorder', 'active-press-scale', 'collapsible-sidebar-rail'],
    palette: { bg: '#FFFFFF', surface: '#F4F5F7', accent: '#3B82F6', ink: '#1F2329' },
    stylePrompt: `Create a serene productivity workspace inspired by classic macOS list craft (original brand and copy):
- Anchor the layout with a quiet source-list sidebar and a spacious white reading canvas with zero nested card soup.
- Use subtle hairline dividers, gentle elevation strictly on active expanded rows, and crisp circular checkboxes with subtle bounce feedback.
- Reserve saturated color for small status icons and the single primary action.`,
    tags: ['macos', 'ios', 'productivity', 'tasks', 'calm'],
  },
  {
    id: 'craft-do',
    name: 'Craft',
    domain: 'craft.do',
    url: 'https://www.craft.do/',
    category: 'apple-native',
    summary: 'Document editing elevated with tactile card sheets, warm surface layering, and graceful transitions.',
    whatToStudy: [
      'Nested document cards that feel crisp through soft luminance contrast rather than heavy dark outlines.',
      'Balanced display typography paired with tactile mobile bottom sheets and gesture transitions.',
    ],
    breakdown: {
      typography: 'Balanced display serif/sans pairing with generous reading rhythm and crisp metadata contrast.',
      surfaces: 'Warm stone outer canvas (#F7F5F2) framing concentric white card sheets via translucent hairlines.',
      signatureDetail: 'Fluid concentric radii (outer = inner + padding) paired with smooth multi-detent mobile sheets.',
      avoidCopying: 'Deep card-inside-card nesting beyond two levels or heavy decorative paper textures.',
    },
    notablePatterns: ['concentric-border-radii', 'bottom-sheet-detents', 'blurred-page-slide', 'continuous-corners'],
    palette: { bg: '#F7F5F2', surface: '#FFFFFF', accent: '#2563EB', ink: '#1A1A1A' },
    stylePrompt: `Design a tactile document and workspace app using soft surface layering (original content only):
- Pair a slightly tinted outer canvas (#F7F5F2) with crisp white rounded sheets using concentric radii (outer = inner + padding).
- Use whisper-soft shadows and hairline translucent borders (rgba(0,0,0,0.06)) instead of 1px solid grays.
- Keep navigation transitions smooth (220ms ease-out) with swipe-dismissable drawers on mobile.`,
    tags: ['documents', 'cards', 'radii', 'ios', 'macos'],
  },
  {
    id: 'family-co',
    name: 'Family',
    domain: 'family.co',
    url: 'https://family.co/',
    category: 'apple-native',
    summary: 'Consumer mobile craft showcasing joyful spring physics, fluid tray navigation, and crisp number transitions.',
    whatToStudy: [
      'Playful yet controlled mobile tray morphs where content resizes cleanly without sudden layout snaps.',
      'Animated numeric updates and high-legibility touch targets built for effortless one-handed use.',
    ],
    breakdown: {
      typography: 'Friendly rounded grotesque numerals set in tabular-nums paired with bold monochrome action labels.',
      surfaces: 'Stark white canvas with soft #F3F4F6 tray wells and one bright sky-blue signal accent.',
      signatureDetail: 'Height-animated bottom trays and fluid odometer digit transitions that never snap abruptly.',
      avoidCopying: 'Bouncy spring curves on dense financial tables or low-contrast white text over light cyan.',
    },
    notablePatterns: ['ease-out-resize', 'odometer', 'step-directional-slide', 'overshoot-toggle'],
    palette: { bg: '#FFFFFF', surface: '#F3F4F6', accent: '#00B2FF', ink: '#111111' },
    stylePrompt: `Craft a consumer mobile-first interface driven by responsive spring feedback (original domain and text):
- Use rounded-full primary actions, generous 48px+ tap targets, and clean high-contrast monochrome ink on light surfaces with one friendly bright accent.
- Animate container height changes smoothly (ease-out) when stepping through inline sheets or confirmation trays.
- Animate numeric balances with tabular-nums and digit transitions, keeping durations under 320ms.`,
    tags: ['mobile', 'springs', 'sheets', 'consumer', 'numerals'],
  },
  {
    id: 'halide',
    name: 'Halide',
    domain: 'halide.cam',
    url: 'https://halide.cam/',
    category: 'apple-native',
    summary: 'A pro camera app that puts dense manual controls under one thumb and still looks calm.',
    whatToStudy: [
      'Focus, exposure, and loupe controls that stay in reach of one hand.',
      'Tabs for editing modes that people can swipe or press.',
    ],
    breakdown: {
      typography: 'A custom technical sans in wide capitals for short headings, with the system font for body text.',
      surfaces: 'Near-black (#020507) from edge to edge, so that the photo is the only bright thing.',
      signatureDetail: 'One acid yellow (#FDFE54) that marks the active control and the name of the version, and nothing else.',
      avoidCopying: 'The camera dial shapes and the icon. They belong to this app and only make sense with a lens.',
    },
    notablePatterns: ['haptic-tick-wheel-picker', 'momentum-dial', 'sliding-segmented-control'],
    palette: { bg: '#020507', surface: '#141414', accent: '#FDFE54', ink: '#FFFFFF' },
    stylePrompt: `Design a one-handed pro tool with dense controls (original brand and content):
- Use a near-black canvas, and let the user content be the brightest area.
- Put all frequent controls in the lower third, at 44px or more, with a tick at each step.
- Mark the active control with one bright color. Keep all other controls white or gray.`,
    tags: ['ios', 'camera', 'photo', 'one-handed', 'dark-mode'],
  },
  {
    id: 'fantastical',
    name: 'Fantastical',
    domain: 'flexibits.com',
    url: 'https://flexibits.com/fantastical',
    category: 'apple-native',
    summary: 'A calendar where people type a sentence and it becomes an event.',
    whatToStudy: [
      'One text field that understands "lunch with Sam on Friday at 1" and shows the result while people type.',
      'Sets of calendars that switch with one press, such as work and home.',
    ],
    breakdown: {
      typography: 'A friendly humanist sans (Effra) with a bold, short headline and plain body text.',
      surfaces: 'A white page with large, soft, translucent color tiles at the edges that repeat the event colors.',
      signatureDetail: 'The typed sentence turns into a filled event, so people see what the app understood before they save.',
      avoidCopying: 'The red calendar icon and the color tiles. Without the product behind them they are only decoration.',
    },
    notablePatterns: ['async-combobox', 'date-range-picker', 'sliding-segmented-control'],
    palette: { bg: '#FFFFFF', surface: '#E7E7E7', accent: '#408FFF', ink: '#1D1E1F' },
    stylePrompt: `Build a fast entry field for events or tasks (original brand and content):
- Accept one normal sentence, and show the parsed date, time, and place below it at once.
- Let people correct each parsed part with one press. Do not make them type again.
- Use color only for categories, and keep the page white.`,
    tags: ['calendar', 'ios', 'macos', 'natural-language', 'productivity'],
  },

  // --- Dev Tools & SaaS ---
  {
    id: 'linear',
    name: 'Linear',
    domain: 'linear.app',
    url: 'https://linear.app/',
    category: 'dev-tools',
    summary: 'The benchmark for keyboard-first dark SaaS craft, disciplined luminance ladders, and razor-sharp micro-density.',
    whatToStudy: [
      'Layered charcoal surfaces (#08090A -> #111214 -> #1A1B1E) framed by translucent white hairlines.',
      'Instant command menu ergonomics, shortcut keycaps, and crisp alignment with zero visual bloat.',
    ],
    breakdown: {
      typography: 'Tightly tracked Inter UI copy in #F7F8F8 off-white with crisp muted slate metadata and monospace issue IDs.',
      surfaces: 'Disciplined dark luminance ladder (#08090A -> #141518 -> #1F2024) edged by 8-10% translucent white hairlines.',
      signatureDetail: 'Zero-delay keyboard list navigation, instant Command-K palette, and crisp recessed shortcut keycaps.',
      avoidCopying: 'Dark obsidian palettes with blurry purple ambient glows or skipping light-mode checks on consumer apps.',
    },
    notablePatterns: ['dark-mode-elevation-ladder', 'hairline-translucent-borders', 'command-menu', 'shortcut-hints'],
    palette: { bg: '#08090A', surface: '#141518', accent: '#5E6AD2', ink: '#F7F8F8' },
    stylePrompt: `Design a precision dark-mode developer tool workspace (original brand and text):
- Build a disciplined luminance ladder (#0B0C0E canvas, #141518 elevated panel, #1F2024 hover) with 8-10% translucent white hairline borders instead of heavy opaque strokes.
- Keep body copy in soft off-white (#E4E5E7), metadata muted (#94969E), and reserve one restrained cool accent for focus and active state.
- Wire keyboard-first patterns: ⌘K command menu, shortcut keycaps, tabular-nums on IDs/dates, and 0ms snap for high-frequency row selection.`,
    tags: ['dark-mode', 'saas', 'keyboard', 'precision', 'dev-tools'],
  },
  {
    id: 'stripe',
    name: 'Stripe',
    domain: 'stripe.com',
    url: 'https://stripe.com/',
    category: 'dev-tools',
    summary: 'Complex financial infrastructure turned crystal-clear through realistic interactive UI demos and balanced grids.',
    whatToStudy: [
      'Product-led proof: real miniature checkout/API previews rather than vague floating icon illustrations.',
      'Disciplined spacing cadence, crisp typographic hierarchy, and clean tabular numeric formatting.',
    ],
    breakdown: {
      typography: 'Tight negative-tracked navy-charcoal headings (#0A2540) with readable slate body copy and tabular currency numerals.',
      surfaces: 'Crisp white and cool ice-blue (#F6F9FC) alternating bands framing hairline-bordered UI proof cards.',
      signatureDetail: 'Live, realistic interactive checkout and API proof widgets replacing generic stock illustrations.',
      avoidCopying: 'Animated mesh gradients behind dense text blocks or packing four competing CTAs into one hero.',
    },
    notablePatterns: ['concrete-proof-card', 'tabular-numbers', 'one-time-code-autofill'],
    palette: { bg: '#FFFFFF', surface: '#F6F9FC', accent: '#635BFF', ink: '#0A2540' },
    stylePrompt: `Build a technical SaaS landing page rooted in interactive product proof (original brand, copy, and palette):
- Replace abstract illustrations and generic icon rows with compact, realistic UI specimens framed in subtle hairlines.
- Pair crisp navy-charcoal headings with tight negative tracking, slate body copy, and tabular numerals across all metrics and pricing tables.
- Anchor forms with clear blur-time validation, strong focus rings, and zero layout shift during loading states.`,
    tags: ['fintech', 'saas', 'grids', 'forms', 'proof'],
  },
  {
    id: 'vercel',
    name: 'Vercel',
    domain: 'vercel.com',
    url: 'https://vercel.com/',
    category: 'dev-tools',
    summary: 'Stark monochrome clarity, subtle architectural hairline grids, and fast accessible web-interface ergonomics.',
    whatToStudy: [
      'Restrained black-and-white contrast hierarchy where color appears only to convey real semantic status.',
      'Strict adherence to crisp focus rings, width-locked loading buttons, and zero-shift tab labels.',
    ],
    breakdown: {
      typography: 'Geometric sans headings at sharp contrast (#171717 on #FFFFFF) paired with crisp Geist and monospace code tokens.',
      surfaces: 'Stark monochrome surfaces divided by 1px architectural hairline grids and zero decorative drop shadows.',
      signatureDetail: 'Width-locked loading buttons, zero-shift bold tabs, and razor-sharp focus-visible outlines.',
      avoidCopying: 'Ultra-low-contrast #999 secondary labels or pure #000000 dark surfaces that cause OLED halation.',
    },
    notablePatterns: ['zero-shift-bold-tabs', 'loading-button-width-lock', 'alignment-line-reduction', 'focus-visible-polish'],
    palette: { bg: '#FFFFFF', surface: '#FAFAFA', accent: '#0070F3', ink: '#171717' },
    stylePrompt: `Design an architectural monochrome developer platform (original copy and brand):
- Commit to high-contrast neutrals (#FFFFFF / #FAFAFA light or #0A0A0A / #141414 dark) with crisp 1px subtle hairline divisions and zero decorative gradients.
- Reserve color strictly for semantic status (success green, error red, warning amber, single blue link accent).
- Lock tab label widths, preserve button widths while loading, and ensure every control has sharp focus-visible rings.`,
    tags: ['monochrome', 'developer', 'grid', 'accessibility', 'web'],
  },
  {
    id: 'raycast',
    name: 'Raycast',
    domain: 'raycast.com',
    url: 'https://www.raycast.com/',
    category: 'dev-tools',
    summary: 'Fast macOS-inspired dark aesthetic anchored around command-palette ergonomics and tactile keycap affordances.',
    whatToStudy: [
      'Persistent bottom action bar inside overlays exposing primary + secondary actions via clean shortcuts.',
      'Rich frosted glass depth balanced against sharp legible text and tight list scanning rhythm.',
    ],
    breakdown: {
      typography: 'Compact macOS-native sans rows with recessed monospaced shortcut keycaps aligned cleanly on the right edge.',
      surfaces: 'Deep charcoal backdrop beneath frosted translucent launcher overlays with crisp inner top highlights.',
      signatureDetail: 'Persistent bottom action bar exposing context shortcuts (Return, Command-K, Esc) without row clutter.',
      avoidCopying: 'Desktop keyboard-only flows on mobile viewports or blur surfaces lacking solid reduced-transparency fallbacks.',
    },
    notablePatterns: ['raycast-action-bar', 'command-menu', 'shortcut-hints', 'rim-glow-button'],
    palette: { bg: '#07080A', surface: '#141518', accent: '#FF6363', ink: '#FFFFFF' },
    stylePrompt: `Craft a keyboard-velocity utility interface inspired by native macOS launchers (original domain and text):
- Place a centered translucent command surface above a deep charcoal canvas with crisp hairline framing.
- Include a quiet bottom action bar displaying context shortcuts (↵ Open, ⌘K Actions, Esc Close) rendered with subtle recessed keycaps.
- Keep list navigation instantaneous with zero sluggish fade delays on arrow keys.`,
    tags: ['launcher', 'macos', 'dark-mode', 'shortcuts', 'command'],
  },
  {
    id: 'resend',
    name: 'Resend',
    domain: 'resend.com',
    url: 'https://resend.com/',
    category: 'dev-tools',
    summary: 'Minimalist dark developer marketing that mixes restrained serif display accents with surgical code clarity.',
    whatToStudy: [
      'Clean syntax-highlighted code tabs paired with copy buttons that never jump or crowd the frame.',
      'Sparse, confident negative space that lets one crisp interactive specimen own the viewport.',
    ],
    breakdown: {
      typography: 'Restrained display serif/sans contrast paired with ultra-scannable syntax-highlighted code snippets.',
      surfaces: 'Deep dark elevated code frames (#0E0E10) edged by subtle pointer-tracking hairline border sheen.',
      signatureDetail: 'Copy-to-clipboard buttons with blur-scale checkmark morphs and zero horizontal layout jump.',
      avoidCopying: 'Sparse dark hero emptiness on documentation pages that need dense navigation and immediate answers.',
    },
    notablePatterns: ['copy-to-clipboard-morph', 'icon-swap', 'border-tracking-grid', 'hairline-translucent-borders'],
    palette: { bg: '#000000', surface: '#0E0E10', accent: '#3B82F6', ink: '#F4F4F5' },
    stylePrompt: `Build a minimal dark-first API product site centered on developer clarity (original brand and content):
- Pair dark elevated code panels (#111113) with hairline translucent borders and subtle spotlight sheen on hover only.
- Use clean tab selectors for language examples and copy-to-clipboard icon morphs with instant confirmation.
- Keep copy ultra-concise (under 14 words per feature subtitle) and let whitespace provide contrast.`,
    tags: ['api', 'email', 'code', 'minimal', 'dark-mode'],
  },
  {
    id: 'clerk',
    name: 'Clerk',
    domain: 'clerk.com',
    url: 'https://clerk.com/',
    category: 'dev-tools',
    summary: 'Polished authentication components demonstrating crisp micro-states, OTP flows, and reassuring error motion.',
    whatToStudy: [
      'Compact elevated UI cards that showcase real sign-in states, shake errors, and OTP inputs cleanly.',
      'Thoughtful spacing inside tight form dialogs where every label, icon, and helper text aligns optically.',
    ],
    breakdown: {
      typography: 'Crisp compact form labels (12-13px) with optical icon alignment and concise inline validation messages.',
      surfaces: 'Light neutral backdrop (#F7F7F8) elevating single-purpose white auth dialogs with subtle layered shadows.',
      signatureDetail: 'Forgiving OTP paste/autofill inputs paired with damped horizontal shake feedback on invalid submit.',
      avoidCopying: 'Multi-step modal traps without Back/Cancel escapes or sub-16px mobile inputs that trigger iOS zoom.',
    },
    notablePatterns: ['wrong-password-shake', 'one-time-code-autofill', 'blur-time-validation', 'optical-icon-alignment'],
    palette: { bg: '#F7F7F8', surface: '#FFFFFF', accent: '#6C47FF', ink: '#131316' },
    stylePrompt: `Design crisp form and authentication components built for trust and speed (original brand and palette):
- Frame compact single-purpose dialogs on subtle neutral backdrops with crisp hairline rings and gentle layered elevation.
- Support paste/autocomplete on verification codes, validate on blur, shake gently only on invalid submit, and disable spellcheck on codes/emails.
- Keep button labels specific (e.g., "Continue to workspace") and lock width during async submissions.`,
    tags: ['auth', 'forms', 'otp', 'validation', 'components'],
  },
  {
    id: 'cursor',
    name: 'Cursor',
    domain: 'cursor.com',
    url: 'https://cursor.com/en-US/product',
    category: 'dev-tools',
    summary: 'Sells a coding agent with working interface mockups in place of screenshots.',
    whatToStudy: [
      'Product scenes built in code: task columns, a plan, and a list of commands, all sharp at any size.',
      'A headline in two tones: the claim in dark ink, and the detail in gray on the next lines.',
    ],
    breakdown: {
      typography: 'One custom grotesque at a modest 36px for headings, in two tones, and the system font inside the product scenes.',
      surfaces: 'Warm off-white (#F7F7F4) with slightly darker sand panels, and almost no lines.',
      signatureDetail: 'The mockups are real HTML, so the text in them can be selected and read by a screen reader.',
      avoidCopying: 'The warm sand palette with black pills. Many AI sites copy it, so it no longer marks a brand.',
    },
    notablePatterns: ['ai-tool-call-steps', 'notion-slash-command-menu', 'reasoning-scroll'],
    palette: { bg: '#F7F7F4', surface: '#F2F1ED', accent: '#26251E', ink: '#26251E' },
    stylePrompt: `Show a complex product with interface scenes built in code (original brand and content):
- Build each product scene from HTML with realistic content, and no screenshots.
- Show one task from start to end, with its plan, its steps, and its result.
- Use one warm neutral background and one dark button style.`,
    tags: ['ai', 'editor', 'agents', 'saas', 'light-mode'],
  },
  {
    id: 'warp',
    name: 'Warp',
    domain: 'warp.dev',
    url: 'https://www.warp.dev/',
    category: 'dev-tools',
    summary: 'A developer platform that looks like a technical drawing, with captions, grids, and small status marks.',
    whatToStudy: [
      'Diagrams with captions such as "fig. 1a", so that each picture has a reason to be there.',
      'A hero grid of dots where a few change color to show live work.',
    ],
    breakdown: {
      typography: 'A semi-mono face (Azeret) for headings with a plain sans for text, so the technical tone stays readable.',
      surfaces: 'White with faint lilac panels (#F6F5FB), thin lines, and black pill navigation.',
      signatureDetail: 'Status is shown by single squares that change color in a quiet grid, not by a chart.',
      avoidCopying: 'Mono type for all text. Here it is for headings and labels, and long text is in a sans.',
    },
    notablePatterns: ['dot-field-reveal', 'status-bar-background-sync', 'copy-to-clipboard-morph'],
    palette: { bg: '#FFFFFF', surface: '#F6F5FB', accent: '#ECF773', ink: '#1A1522' },
    stylePrompt: `Design a technical landing page that explains a system with figures (original brand and content):
- Give each figure a number and a one-line caption that says what it proves.
- Use a semi-mono face for headings and labels only, and a plain sans for paragraphs.
- Use one bright accent for the main button, and let live marks change state at most once each second.`,
    tags: ['terminal', 'developer', 'mono', 'diagrams', 'agents'],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    domain: 'supabase.com',
    url: 'https://supabase.com/',
    category: 'dev-tools',
    summary: 'A backend platform that explains seven products in one grid, each with a picture of its own.',
    whatToStudy: [
      'A grid of product cards in mixed sizes, where each picture shows the thing and not an icon.',
      'A start button and a code sample close to the first line.',
    ],
    breakdown: {
      typography: 'Manrope at a medium weight, with a two-line headline whose second line takes the brand green.',
      surfaces: 'White cards on near-white (#FDFDFD) with hairlines, and a dark version with the same structure.',
      signatureDetail: 'Each card has its own small line drawing that moves only when people point at it.',
      avoidCopying: 'A grid of equal cards with generic icons. The mixed sizes and real pictures are what make this one work.',
    },
    notablePatterns: ['border-tracking-grid', 'copy-to-clipboard-morph', 'container-query-card'],
    palette: { bg: '#FDFDFD', surface: '#FFFFFF', accent: '#007A4D', ink: '#030303' },
    stylePrompt: `Design a product overview with one grid of different cards (original brand and content):
- Give the most important product a card of double size, and the others one cell each.
- Draw one specific picture for each card that shows what the product does.
- Put a working code sample with a copy button in the first two screens.`,
    tags: ['database', 'developer', 'grid', 'saas', 'open-source'],
  },

  // --- Motion & Craft Labs ---
  {
    id: 'emil-kowalski',
    name: 'Emil Kowalski',
    domain: 'emilkowal.ski',
    url: 'https://emilkowal.ski/',
    category: 'craft-labs',
    summary: 'Precision web-animation writing paired with live interactive demos for drawers, toasts, and spring tuning.',
    whatToStudy: [
      'Stacked toast choreography, origin-aware popovers, and asymmetric enter/exit timing curves.',
      'Practical restraint: knowing exactly when NOT to animate high-frequency daily actions.',
    ],
    breakdown: {
      typography: 'Clean single-column editorial sans (62-68ch) where live interactive controls sit inline with prose.',
      surfaces: 'Quiet monochrome surface palette (#FFFFFF / #F5F5F5) so subtle motion and state transitions stay the hero.',
      signatureDetail: 'Origin-aware popovers (scale(0.95), never 0), asymmetric enter/exit timing, and hover-pausing stacked toasts.',
      avoidCopying: 'Flashy showcase spring curves on high-frequency keyboard shortcuts that should snap at 0ms.',
    },
    notablePatterns: ['sonner-stacked-toasts', 'toast-pause-on-hover', 'never-scale-from-zero', 'asymmetric-enter-exit'],
    palette: { bg: '#FFFFFF', surface: '#F5F5F5', accent: '#171717', ink: '#171717' },
    stylePrompt: `Write and style an engineering-led UI showcase rooted in crisp web motion laws (original content only):
- Use comfortable editorial reading width (62-68ch) with live interactive playgrounds embedded directly between paragraphs.
- Animate entrances with ease-out from scale(0.95) (never 0) and exits ~40% faster with ease-in.
- Keep colors quiet monochrome neutral so subtle motion and state transitions stand out effortlessly.`,
    tags: ['motion', 'toasts', 'springs', 'writing', 'engineering'],
  },
  {
    id: 'paco-coursey',
    name: 'Paco Coursey',
    domain: 'paco.me',
    url: 'https://paco.me/',
    category: 'craft-labs',
    summary: 'Ultra-minimal typographic index demonstrating speed, quiet confidence, and keyboard-centric elegance.',
    whatToStudy: [
      'How pure typography, honest hierarchy, and generous whitespace outperform elaborate card layouts.',
      'Zero-flicker command palettes and whisper-quiet hover transitions that feel instantaneous.',
    ],
    breakdown: {
      typography: 'Pure typographic hierarchy in a narrow ~640px column with subtle ink opacity steps and zero decorative badges.',
      surfaces: 'Flat matte charcoal (#111111) with whisper-thin row dividers and zero boxed card chrome.',
      signatureDetail: 'Atomic light/dark theme switching with zero transition flash and instantaneous Command-K search.',
      avoidCopying: 'Extreme minimalism when users need explicit affordances, onboarding hints, or multi-column filters.',
    },
    notablePatterns: ['command-menu', 'theme-switch-no-transition-flash', 'roving-tabindex', 'url-synced-filter-state'],
    palette: { bg: '#111111', surface: '#1C1C1C', accent: '#EDEDED', ink: '#EDEDED' },
    stylePrompt: `Design an ultra-minimal personal index or docs site driven by speed and restraint (original text):
- Use a single narrow reading column (~640px), calm neutral ink contrast, and hairline list rows with zero card boxes.
- Support instant keyboard shortcuts (⌘K search, Esc dismiss) and atomic dark/light switching with zero transition flicker.
- Keep animations nearly invisible — under 160ms opacity or color shifts only.`,
    tags: ['minimal', 'typography', 'keyboard', 'speed', 'index'],
  },
  {
    id: 'rauno-freiberg',
    name: 'Rauno Freiberg',
    domain: 'rauno.me',
    url: 'https://rauno.me/',
    category: 'craft-labs',
    summary: 'A portfolio built as one long row of white slides, moved by normal scrolling, with a small ruler that shows where you are.',
    whatToStudy: [
      'One idea fills each slide: huge type or a single flat shape, and no supporting text.',
      'The ruler at the top works as a map. A small frame slides over one tick for each step of the row.',
    ],
    breakdown: {
      typography: 'One neutral grotesque at a few extreme sizes: about 85px for the introduction, several hundred pixels for single words, and 14px for labels.',
      surfaces: 'White slides (#FFFFFF) on a light gray page (#EDEDED), with no borders or shadows. The edge contrast alone separates them.',
      signatureDetail: 'A flat yellow circle sits behind the introduction, and the near-black text stays readable over it at about 16:1.',
      avoidCopying: 'Sideways movement from vertical scrolling in a product or long article. People expect scroll to move down the page.',
    },
    notablePatterns: ['scroll-horizontal-parallax', 'custom-cursor', 'css-scroll-timeline-progress'],
    palette: { bg: '#EDEDED', surface: '#FFFFFF', accent: '#FFFF02', ink: '#171717' },
    stylePrompt: `Design a portfolio as a single row of slides (original name, work, and copy):
- Use a light gray page with flat white slides. No borders, shadows, or rounded cards.
- Put one idea on each slide: very large type or one flat shape in a single bright color. Keep labels at 14px.
- Add a small position ruler at the top with one tick for each step and a frame that follows the scroll.
- Keep native scrolling, keyboard access, and a plain vertical list for reduced motion and small screens.`,
    tags: ['portfolio', 'horizontal', 'type', 'minimal', 'bold'],
  },

  // --- Editorial & Type ---
  {
    id: 'stripe-press',
    name: 'Stripe Press',
    domain: 'stripe.press',
    url: 'https://stripe.press/',
    category: 'editorial-type',
    summary: 'Bookish digital editorial design combining classical serif elegance, warm paper neutrals, and restrained pacing.',
    whatToStudy: [
      'Rich editorial atmosphere achieved through careful color temperature, serif sizing, and slow unhurried rhythm.',
      'Zero SaaS clichés — no floating badges, glowing gradients, or boxed feature grids.',
    ],
    breakdown: {
      typography: 'Expressive literary serif display titles paired with quiet sans metadata and generous 1.6 body leading.',
      surfaces: 'Warm archival paper (#F4F1EA) and cream surfaces (#FAF8F4) anchored by deep navy heritage accents.',
      signatureDetail: 'Unhurried print-inspired editorial pacing using crisp horizontal rules instead of rounded SaaS cards.',
      avoidCopying: 'Fragile hairline strokes or low-contrast warm-gray body text falling below WCAG AA 4.5:1.',
    },
    notablePatterns: ['optical-cap-height-trim', 'pretty-wrap-and-ste-copy', 'emotion-driven-captions'],
    palette: { bg: '#F4F1EA', surface: '#FAF8F4', accent: '#1E3A5F', ink: '#1D1C1A' },
    stylePrompt: `Design an editorial publication or catalog inspired by fine print publishing (original text and imagery):
- Set canvas to a warm paper neutral (#F4F1EA) with crisp charcoal ink (#1D1C1A) and one deep heritage accent (#1E3A5F).
- Pair an expressive editorial serif for titles with a quiet legible sans for metadata and long-form notes (62ch max measure).
- Use hairline rules and generous vertical rhythm instead of rounded SaaS boxes or synthetic gradients.`,
    tags: ['editorial', 'print', 'serif', 'books', 'warm'],
  },
  {
    id: 'panic',
    name: 'Panic',
    domain: 'panic.com',
    url: 'https://panic.com/',
    category: 'editorial-type',
    summary: 'Playful independent software craft balancing unmistakable personality with crisp usable structure.',
    whatToStudy: [
      'Human voice and confident bold color blocks that still maintain clean alignment and readable contrast.',
      'How distinctive layout rhythm breaks cookie-cutter SaaS uniformity without hurting clarity.',
    ],
    breakdown: {
      typography: 'Punchy, confident display typography paired with warm human microcopy instead of corporate filler.',
      surfaces: 'Bright crisp off-white canvas (#FFFFFF / #F4F4F0) punctuated by unapologetic bold color blocks.',
      signatureDetail: 'Asymmetrical product spotlights and tactile press compression breaking cookie-cutter SaaS uniformity.',
      avoidCopying: 'Loud saturated hero blocks across every dashboard widget where calm rapid scanning matters.',
    },
    notablePatterns: ['active-press-scale', 'staggered-fade-in'],
    palette: { bg: '#FFFFFF', surface: '#F4F4F0', accent: '#FF4F00', ink: '#141414' },
    stylePrompt: `Create an independent software studio showcase with warm personality and tight craft (original brand and copy):
- Commit to crisp bold color accents on clean off-white foundations with punchy display headers and human microcopy.
- Use asymmetrical product spotlights with clear visual weight instead of repetitive 3-column icon grids.
- Give buttons tactile hover/press compression while keeping layouts fast, accessible, and legible on 390px screens.`,
    tags: ['indie', 'personality', 'bold', 'software', 'playful'],
  },
  {
    id: 'teenage-engineering',
    name: 'Teenage Engineering',
    domain: 'teenage.engineering',
    url: 'https://teenage.engineering/',
    category: 'editorial-type',
    summary: 'Industrial Braun-inspired digital catalog with strict grid geometry, monochrome restraint, and tiny signal accents.',
    whatToStudy: [
      'Ultra-disciplined modular grid lines where product photography provides nearly all visual emotion.',
      'Tiny purposeful color signals (safety orange, olive) standing out sharply against cool matte gray.',
    ],
    breakdown: {
      typography: 'Lowercase geometric technical sans paired with strict tabular-nums for model specs and dimensions.',
      surfaces: 'Cool matte industrial gray (#EBEBEB) framing flat white hardware cells with zero drop shadows.',
      signatureDetail: 'Strict 4px Swiss modular grid lines where tiny safety-orange (#FF5500) signals draw instant focus.',
      avoidCopying: 'Raw utilitarian grids without accessible keyboard focus rings or readable mobile font sizes.',
    },
    notablePatterns: ['tabular-numbers', 'alignment-line-reduction', 'concentric-border-radii', 'optical-icon-alignment'],
    palette: { bg: '#EBEBEB', surface: '#FFFFFF', accent: '#FF5500', ink: '#111111' },
    stylePrompt: `Build a utilitarian industrial-design catalog grounded in Swiss/Braun discipline (original content only):
- Use a crisp cool matte gray canvas (#EBEBEB) with stark flat white frames, zero drop shadows, and exact 4px grid alignment.
- Apply lowercase crisp geometric sans type with tabular numerals strictly for specs, model numbers, and dimensions.
- Reserve one sharp signal accent (#FF5500) exclusively for key actions or active indicators.`,
    tags: ['industrial', 'braun', 'swiss', 'grid', 'utilitarian'],
  },
  {
    id: 'us-graphics',
    name: 'U.S. Graphics Company',
    domain: 'usgraphics.com',
    url: 'https://usgraphics.com/',
    category: 'editorial-type',
    summary: 'High-craft typographic foundry celebrating honest grid rules, technical clarity, and bold specimen layout.',
    whatToStudy: [
      'Strict tabular organization and technical precision that reads effortlessly like an archival manual.',
      'Confident typography carrying the entire page with zero superfluous animations or fake glow.',
    ],
    breakdown: {
      typography: 'Authoritative archival grotesque and monospace specifications set on rigorous tabular columns.',
      surfaces: 'Pale warm stone (#F2F2EF) and stark white frames accented strictly by vermilion rules (#D9381E).',
      signatureDetail: 'Dense engineering-manual typography carrying full visual authority with zero synthetic glow or blur.',
      avoidCopying: 'Rigid print-manual layouts without responsive reflow and stacking rules on 390px viewports.',
    },
    notablePatterns: ['tabular-numbers', 'pretty-wrap-and-ste-copy', 'focus-visible-polish'],
    palette: { bg: '#F2F2EF', surface: '#FFFFFF', accent: '#D9381E', ink: '#121212' },
    stylePrompt: `Design a technical type-specimen or engineering manual interface (original brand and copy):
- Anchor layout on crisp horizontal hairline rules, high-contrast neutral ink on pale warm stone (#F2F2EF), and one restrained vermilion accent.
- Display specifications with aligned tabular columns, crisp optical weights, and zero decorative shadows or glass blur.
- Keep interactions direct, keyboard-accessible, and strictly functional.`,
    tags: ['typography', 'foundry', 'manual', 'grid', 'archival'],
  },
  {
    id: 'the-pudding',
    name: 'The Pudding',
    domain: 'pudding.cool',
    url: 'https://pudding.cool/',
    category: 'editorial-type',
    summary: 'Visual essays behind a simple white index, where each story brings its own color and the frame stays the same.',
    whatToStudy: [
      'A strict card for each story: number, date, color tile, lowercase title, one sentence. The color does the rest.',
      'Hand-drawn stickers in the navigation add character, while the grid and the text stay quiet.',
    ],
    breakdown: {
      typography: 'Three clear roles: a heavy condensed serif for titles, a grotesque for summaries, and a typewriter face for dates, numbers, and navigation.',
      surfaces: 'Plain white page and near-black text (#262626). Each story tile has one flat background color, such as the blue #4045F3.',
      signatureDetail: 'Story numbers in outlined pills and sticker icons with a white edge make a large archive feel collected by hand.',
      avoidCopying: 'Their sticker artwork and story graphics, or a different color for each card in a product where color must carry status.',
    },
    notablePatterns: ['scroll-reveal', 'before-after-slider', 'pretty-wrap-and-ste-copy'],
    palette: { bg: '#FFFFFF', surface: '#F7F7F7', accent: '#4045F3', ink: '#262626' },
    stylePrompt: `Design an index page for a publication with many different stories (original brand, art, and copy):
- Use a white page, near-black text, and a 3-column grid that becomes one column on phones.
- Give each story the same card: number, date, one image on a flat color tile, short title, and one sentence.
- Use three type roles only: a heavy condensed serif for titles, a sans for summaries, and a monospace for metadata.
- Let the tile color be the only color on the page. Keep text outside the tile so that contrast never depends on it.`,
    tags: ['editorial', 'data', 'essays', 'grid', 'color'],
  },
  {
    id: 'ia-writer',
    name: 'iA Writer',
    domain: 'ia.net',
    url: 'https://ia.net/writer',
    category: 'editorial-type',
    summary: 'A product page that sells focus by showing it: one bright blue, one typeface family, and the app window as the hero.',
    whatToStudy: [
      'The hero shows the real app in use, with the current paragraph dark and the rest faded. It explains the product without a feature list.',
      'The same cyan marks the cursor in the app and the download button on the page, so the eye connects them.',
    ],
    breakdown: {
      typography: 'Their own iA Sans at every size on the page, from a 57px bold title to body text. The app window shows a writing face with even spacing.',
      surfaces: 'Off-white page (#F9F9F9) with near-black text (#1A1A1A), one soft shadow under the app window, and no boxes around the text.',
      signatureDetail: 'Focus mode in the hero: one dark paragraph, pale text around it, and a thick cyan cursor (#00C3FF).',
      avoidCopying: 'White text on the cyan button. It measures about 2:1, and normal text needs 4.5:1. Use near-black text on a color this light.',
    },
    notablePatterns: ['scroll-text-highlight-reveal', 'pretty-wrap-and-ste-copy', 'active-press-scale'],
    palette: { bg: '#F9F9F9', surface: '#FFFFFF', accent: '#00C3FF', ink: '#1A1A1A' },
    stylePrompt: `Design a product page for a focused writing or reading tool (original brand, copy, and interface):
- Show the real interface as the hero, in the state that proves the main benefit. Do not use a feature grid above it.
- Use an off-white page, near-black text, one type family, and one bright accent used only for the cursor and the main button.
- Put near-black text on the accent if it is a light color, and check for at least 4.5:1.
- Write each section heading as a full, plain sentence. Keep one idea in each section.`,
    tags: ['writing', 'focus', 'product', 'type', 'minimal'],
  },
  {
    id: 'klim',
    name: 'Klim Type Foundry',
    domain: 'klim.co.nz',
    url: 'https://klim.co.nz/',
    category: 'editorial-type',
    summary: 'A type foundry whose specimen pages are working tools: type in them, show the grid, and change the color.',
    whatToStudy: [
      'Type testers that use the real font at any size, in the page.',
      'Keys that show the layout grid and turn the page to another color.',
    ],
    breakdown: {
      typography: 'The product is the type, so each page is set in the family that it sells, at sizes from caption to full width.',
      surfaces: 'Full-width photos and flat fields of strong color, such as orange (#D33C03) and yellow (#FFCC01), with a thin black bar on top.',
      signatureDetail: 'Each typeface gets its own essay and its own picture idea, and no two pages look the same.',
      avoidCopying: 'The fonts without a license, and a new layout for each page if you have only three pages.',
    },
    notablePatterns: ['slot-light-pulse', 'shortcut-hints', 'magnetic-slider'],
    palette: { bg: '#CECECE', surface: '#000000', accent: '#D33C03', ink: '#000000' },
    stylePrompt: `Design a specimen page for a typeface or a design tool (original brand and content):
- Let people type into the sample, and change size, weight, and line height with sliders and keys.
- Use one strong flat color for each item, and check the contrast of the text on it.
- Show each keyboard shortcut next to a button that does the same.`,
    tags: ['typography', 'foundry', 'specimen', 'editorial', 'color'],
  },
  {
    id: 'works-in-progress',
    name: 'Works in Progress',
    domain: 'worksinprogress.co',
    url: 'https://www.worksinprogress.co/print',
    category: 'editorial-type',
    summary: 'A magazine of ideas that keeps the weight of print on the web, with covers as the main image.',
    whatToStudy: [
      'Printed covers as the hero, so the subscription has a real object behind it.',
      'Topics in one plain line, and prices as buttons for each region.',
    ],
    breakdown: {
      typography: 'A bold display serif with sharp details for titles, and a light mono for topics and small notes.',
      surfaces: 'Pale pink paper (#FFF7F4) with black text, and a mustard yellow (#F4D06F) for the price buttons only.',
      signatureDetail: 'The price is on the button, by region, so people decide before they fill in a form.',
      avoidCopying: 'The engraved logo style and the pink paper together. They are the identity of the magazine.',
    },
    notablePatterns: ['pretty-wrap-and-ste-copy', 'optical-cap-height-trim', 'tilt-card'],
    palette: { bg: '#FFF7F4', surface: '#FFFFFF', accent: '#F4D06F', ink: '#000000' },
    stylePrompt: `Design a subscription page for a printed or long-form publication (original brand and content):
- Use the real covers as the main image, large and slightly overlapped.
- Put the price and the region on the button itself.
- Use a display serif for titles, a readable serif for text, and one tinted paper color.`,
    tags: ['magazine', 'print', 'subscription', 'serif', 'long-form'],
  },

  // --- Consumer & Mobile ---
  {
    id: 'arc-net',
    name: 'Arc',
    domain: 'arc.net',
    url: 'https://arc.net/',
    category: 'consumer-mobile',
    summary: 'Expressive consumer browser identity pairing playful tactile motion with fresh sidebar spatial ergonomics.',
    whatToStudy: [
      'Energetic yet coherent visual storytelling that communicates product feel inside the first viewport.',
      'Sidebar-first spatial ergonomics and confident typography balancing warmth with modern utility.',
    ],
    breakdown: {
      typography: 'Expressive display sans paired with approachable conversational microcopy and crisp capsule buttons.',
      surfaces: 'Warm cream backdrop (#FAF7F2) balanced by pure white framed viewports and one signature cobalt accent.',
      signatureDetail: 'Collapsible sidebar-first spatial ergonomics with fluid view transitions and tactile sheet gestures.',
      avoidCopying: 'Multi-color pastel gradients behind text or hiding essential navigation behind non-obvious hover edges.',
    },
    notablePatterns: ['floating-tab-bar', 'view-transitions', 'collapsible-sidebar-rail', 'swipe-to-dismiss-sheets'],
    palette: { bg: '#FAF7F2', surface: '#FFFFFF', accent: '#3B4BFF', ink: '#18181B' },
    stylePrompt: `Design an expressive consumer app homepage with crisp editorial pacing (original brand and text):
- Combine warm soft background tones with bold crisp typography and one confident signature accent rather than muddy multi-hue neon glows.
- Showcase real product flows inside framed interactive viewports with gentle spring reveals.
- Keep controls approachable with rounded-full actions, clear contrast, and smooth sidebar/tab transitions.`,
    tags: ['browser', 'consumer', 'sidebar', 'motion', 'warm'],
  },
  {
    id: 'amie-so',
    name: 'Amie',
    domain: 'amie.so',
    url: 'https://amie.so/',
    category: 'consumer-mobile',
    summary: 'Joyful calendar-and-email craft combining playful color coding, crisp dragging, and zero-lag optimism.',
    whatToStudy: [
      'How bright pastel event accents remain serene when surrounded by pure white airy chrome.',
      'Seamless drag-and-drop scheduling feedback and snappy optimistic updates with effortless undo.',
    ],
    breakdown: {
      typography: 'Friendly crisp geometric sans with tightly aligned calendar timestamps set in tabular-nums.',
      surfaces: 'Stark airy white chrome framing subtle #F5F6FA panels so pastel category tags stay legible.',
      signatureDetail: 'Zero-lag optimistic toggles, velocity-tilted drag scheduling, and instant undo toasts.',
      avoidCopying: 'Rainbow category palettes without contrast-checked ink colors across light and dark modes.',
    },
    notablePatterns: ['physics-drag-and-drop', 'optimistic-updates', 'undo-toasts', 'swipe-row-actions'],
    palette: { bg: '#FFFFFF', surface: '#F5F6FA', accent: '#4F46E5', ink: '#111827' },
    stylePrompt: `Create a lively, calm calendar and inbox interface (original brand and copy):
- Keep outer navigation chrome stark clean white with subtle divider lines so pastel category tags breathe effortlessly.
- Support direct drag manipulation, instant optimistic UI updates with undo toasts, and keyboard shortcuts on dense views.
- Use friendly rounded corners (12px panels, 999px pills) and fast 180-220ms ease-out motion.`,
    tags: ['calendar', 'joyful', 'drag-drop', 'optimistic', 'productivity'],
  },
  {
    id: 'notion-calendar',
    name: 'Notion Calendar',
    domain: 'notion.com',
    url: 'https://www.notion.com/product/calendar',
    category: 'consumer-mobile',
    summary: 'Dense temporal grid rendered razor-sharp with clean light/dark parity and instant keyboard velocity.',
    whatToStudy: [
      'How crisp hairline grid geometry keeps a 7-day calendar readable across narrow and wide viewports.',
      'Consistent light/dark semantic tokens and fast zero-distraction time-zone inspection.',
    ],
    breakdown: {
      typography: 'Ultra-crisp 12-13px UI typography with aligned tabular timestamps and clean multi-timezone columns.',
      surfaces: 'Whisper-thin hairline temporal grids maintaining strict light/dark semantic token parity.',
      signatureDetail: 'Resizable side inspector panels, unobtrusive footer sync cues, and one sharp crimson current-time line.',
      avoidCopying: 'Hyper-dense 12px tables onto touch screens without enlarged 44px tap targets.',
    },
    notablePatterns: ['resizable-split-pane', 'status-bar-background-sync', 'vim-master-detail-list', 'tabular-numbers'],
    palette: { bg: '#FFFFFF', surface: '#F7F7F5', accent: '#E03E3E', ink: '#2F3437' },
    stylePrompt: `Design a dense time-grid workspace with crisp light/dark parity (original brand and text):
- Use whisper-thin horizontal and vertical grid hairlines, compact 12-13px UI labels with tabular-nums for hours, and one thin crimson/blue current-time line.
- Provide resizable side panels, quiet sync indicators in the footer, and instant hover highlights.
- Eliminate drop-shadow noise inside repeating grid cells.`,
    tags: ['calendar', 'dense', 'grid', 'split-pane', 'cross-platform'],
  },
  {
    id: 'flighty',
    name: 'Flighty',
    domain: 'flighty.com',
    url: 'https://flighty.com/',
    category: 'consumer-mobile',
    summary: 'Real-time travel telemetry elevated to native iOS excellence with Dynamic Island clarity and scannable hierarchy.',
    whatToStudy: [
      'Scannable critical-data hierarchy: live gate/delay status instantly readable from arm’s length.',
      'Live Activities, Dynamic Island morphing, and high-contrast status pills designed for dim cabins.',
    ],
    breakdown: {
      typography: 'Bold oversized tabular-nums for gate numbers, countdowns, and times legible from arm’s length.',
      surfaces: 'Deep cabin-ready dark surfaces (#0A0B0E / #16181F) paired with strict semantic traffic-light status colors.',
      signatureDetail: 'Live Activities, fluid Dynamic Island morphing, and one-handed thumb-arc bottom sheet detents.',
      avoidCopying: 'High-density dark telemetry badges on daytime reading apps or pulsing red alerts for minor updates.',
    },
    notablePatterns: ['dynamic-island-morph', 'ios-rubber-band-overscroll', 'pull-to-refresh-spring'],
    palette: { bg: '#0A0B0E', surface: '#16181F', accent: '#34C759', ink: '#F5F5F7' },
    stylePrompt: `Build a real-time mobile status tracker tuned for glanceable outdoor/cabin legibility (original domain and copy):
- Use dark high-contrast elevated cards (#16181F over #0A0B0E) with large tabular numbers for times, codes, and countdowns.
- Apply clear semantic traffic-light colors strictly to live status states (on time green, delayed amber, urgent red).
- Respect safe-area insets, add generous bottom-sheet detents, and keep primary controls inside the thumb arc.`,
    tags: ['ios', 'travel', 'telemetry', 'live-activity', 'dark-mode'],
  },
  {
    id: 'airbnb',
    name: 'Airbnb',
    domain: 'airbnb.com',
    url: 'https://www.airbnb.com/',
    category: 'consumer-mobile',
    summary: 'A booking app with one large search field, three kinds of things to book, and small 3D icons as its voice.',
    whatToStudy: [
      'Homes, experiences, and services as three tabs that share one search field.',
      'A trip shown as one list in time order, for stays, services, and tours.',
    ],
    breakdown: {
      typography: 'One custom sans (Cereal) at small, friendly sizes. Headings are rarely above 28px.',
      surfaces: 'White and light gray (#F7F7F7), with one raised search bar that holds where, when, and who.',
      signatureDetail: 'Three small 3D icons that move when people choose a tab, and stay still at all other times.',
      avoidCopying: 'The 3D icon style without the budget for a full set. One odd icon breaks the effect.',
    },
    notablePatterns: ['sliding-segmented-control', 'date-range-picker', 'shared-element-flip'],
    palette: { bg: '#FFFFFF', surface: '#F7F7F7', accent: '#DB124A', ink: '#222222' },
    stylePrompt: `Design a booking home screen with one search and three categories (original brand and content):
- Put place, dates, and guests in one field with three parts, and open each part as its own step.
- Use one icon style for all categories, and move an icon only when people choose it.
- Show a booked trip as one list in time order.`,
    tags: ['travel', 'booking', 'search', 'ios', 'android'],
  },
  {
    id: 'partiful',
    name: 'Partiful',
    domain: 'partiful.com',
    url: 'https://partiful.com/',
    category: 'consumer-mobile',
    summary: 'Party invitations that look like posters, and that guests can answer without an account.',
    whatToStudy: [
      'An answer in one press: going, maybe, or cannot go, with no sign-up first.',
      'Strong poster themes that people fill with their own words and pictures.',
    ],
    breakdown: {
      typography: 'A heavy, slightly uneven grotesque in capitals for the headline, like a cut-out flyer.',
      surfaces: 'Black first screen with one photo and chat bubbles, and light gray (#F7F7F7) for the rest.',
      signatureDetail: 'The guest sees the party first and the app second. The link works in any browser.',
      avoidCopying: 'The uneven type on forms and settings. It is for posters, and it is hard to read when small.',
    },
    notablePatterns: ['sliding-segmented-control', 'optimistic-updates', 'sonner-stacked-toasts'],
    palette: { bg: '#000000', surface: '#111111', accent: '#FFFFFF', ink: '#FFFFFF' },
    stylePrompt: `Design an event invitation that guests can answer in one press (original brand and content):
- Show title, time, place, and host before any button to install or sign up.
- Offer three answers in one control, and save the choice at once.
- Let the host choose a theme, and keep the text at 4.5:1 or more in each one.`,
    tags: ['events', 'invitations', 'social', 'mobile', 'bold'],
  },
  {
    id: 'duolingo-shape-language',
    name: 'Duolingo shape language',
    domain: 'blog.duolingo.com',
    url: 'https://blog.duolingo.com/shape-language-duolingos-art-style/',
    category: 'consumer-mobile',
    summary: 'A public guide to an illustration style that is built from a few round shapes.',
    whatToStudy: [
      'How a small set of shapes keeps hundreds of drawings from many artists in one family.',
      'Short celebrations after a lesson, and a count of days that is easy to see.',
    ],
    breakdown: {
      typography: 'A round custom face (Feather) for headings in brand green, with a plain sans for reading.',
      surfaces: 'White page, flat bright greens (#58CC02 and #89E219), and no outlines or gradients in the drawings.',
      signatureDetail: 'Characters are made from rounded rectangles, circles, and rounded triangles, so that they can be drawn at any size.',
      avoidCopying: 'The owl and the other characters, and a count of days that makes people feel guilty.',
    },
    notablePatterns: ['spring-vs-easing-curves', 'diagonal-badge-pop', 'button-to-progress-bar'],
    palette: { bg: '#FFFFFF', surface: '#DDF4FF', accent: '#58CC02', ink: '#4B4B4B' },
    stylePrompt: `Write and apply a small illustration system (original brand and content):
- Allow three basic shapes, one corner style, and flat color with no outlines.
- Draw each character so that it still reads at 32px.
- Keep a celebration under one second, and give it a version with no motion.`,
    tags: ['illustration', 'education', 'mascot', 'brand', 'gamification'],
  },
  {
    id: 'headspace',
    name: 'Headspace',
    domain: 'headspace.com',
    url: 'https://www.headspace.com/',
    category: 'consumer-mobile',
    summary: 'A meditation app that asks for a goal first, and uses color to set the mood.',
    whatToStudy: [
      'A question, "What are you looking for?", with a few goals in place of a feature list.',
      'Plain answers about the free trial and when it starts to cost money.',
    ],
    breakdown: {
      typography: 'A rounded grotesque (a custom Apercu) in bold for short headings, with much space around it.',
      surfaces: 'A sky gradient from lilac to pink behind the first screen, and warm off-white (#F9F4F2) below it.',
      signatureDetail: 'One orange circle with a calm face. It is the logo, the character, and the play button.',
      avoidCopying: 'The gradient sky on a tool for work. Here the mood is the product.',
    },
    notablePatterns: ['multi-select-tokens', 'zero-shift-bold-tabs', 'details-fragment-deep-link'],
    palette: { bg: '#FFFFFF', surface: '#F9F4F2', accent: '#0061EF', ink: '#2D2C2B' },
    stylePrompt: `Design a calm start page for a wellness app (original brand and content):
- Start with one question and four to six goals, and change the next section to fit the answer.
- Use one soft scene for the first screen, and flat warm neutrals below it.
- Say when the trial ends, what it costs then, and how to stop, next to the button.`,
    tags: ['wellness', 'health', 'meditation', 'subscription', 'mobile'],
  },

  // --- Design Systems ---
  {
    id: 'radix-ui',
    name: 'Radix UI',
    domain: 'radix-ui.com',
    url: 'https://www.radix-ui.com/',
    category: 'design-systems',
    summary: 'Perceptual color ramps and accessible web primitives setting the bar for design-system clarity.',
    whatToStudy: [
      '12-step perceptual neutral and accent ramps that guarantee legible light/dark pairing.',
      'Clean interactive state previews demonstrating keyboard navigation and focus polish.',
    ],
    breakdown: {
      typography: 'Clean technical sans documentation paired with crisp monospaced token tables and ARIA state labels.',
      surfaces: '12-step perceptual neutral and accent color ramps engineered for guaranteed AA+ contrast across modes.',
      signatureDetail: 'Accessible headless primitives with roving tabindex, origin-aware menus, and scrollbar-gutter: stable.',
      avoidCopying: 'Raw unstyled primitive defaults straight into production without defining brand type and spacing voice.',
    },
    notablePatterns: ['oklch-vs-rgb-gradient', 'focus-visible-polish', 'dropdown-menus'],
    palette: { bg: '#FFFFFF', surface: '#F9F9FB', accent: '#3E63DD', ink: '#1C2024' },
    stylePrompt: `Structure a design-system foundation with perceptual color scales and accessible primitives (original branding):
- Define explicit semantic token steps (canvas, subtle surface, border, strong border, muted text, primary text, solid accent) with verified AA+ contrast in light and dark.
- Prevent scroll-lock layout shift on overlays using scrollbar-gutter: stable.
- Present interactive components with restrained hairline frames and clear keyboard hints.`,
    tags: ['design-system', 'colors', 'a11y', 'tokens', 'primitives'],
  },
  {
    id: 'tailwind-css',
    name: 'Tailwind CSS',
    domain: 'tailwindcss.com',
    url: 'https://tailwindcss.com/',
    category: 'design-systems',
    summary: 'High-clarity technical docs combining tight visual utility previews with clean responsive code architecture.',
    whatToStudy: [
      'Instant side-by-side live rendering beside minimal code blocks across breakpoints.',
      'Disciplined spacing scale, balanced grid structure, and crisp search command modal.',
    ],
    breakdown: {
      typography: 'Sharp slate typography (#0F172A) paired with syntax-clean code snippets and concise utility tables.',
      surfaces: 'Crisp white and cool slate (#F8FAFC) bands anchored by one clear sky-cyan technical accent.',
      signatureDetail: 'Live inline responsive preview panes mounted directly beside minimal code examples and fast search.',
      avoidCopying: 'Utility-class soup inside design-system briefs without defining semantic CSS custom properties first.',
    },
    notablePatterns: ['adaptive-nav-breakpoints', 'scroll-shadow-sticky-header', 'css-scroll-timeline-progress'],
    palette: { bg: '#FFFFFF', surface: '#F8FAFC', accent: '#0EA5E9', ink: '#0F172A' },
    stylePrompt: `Design crisp responsive technical documentation paired with live interactive examples (original content and tokens):
- Use a 4px spacing scale, slate neutral ramp with one bright cyan/blue technical accent, and sticky top navigation with subtle scroll shadow.
- Pair compact interactive resize demos directly above minimal highlighted snippets.
- Ensure 16px+ mobile inputs, clean horizontal overflow rules, and effortless ⌘K doc search.`,
    tags: ['css', 'docs', 'responsive', 'tokens', 'utilities'],
  },
  {
    id: 'figma',
    name: 'Figma',
    domain: 'figma.com',
    url: 'https://www.figma.com/',
    category: 'design-systems',
    summary: 'Collaborative design-tool precision famous for tactile scrubbers, marquee selection, and direct manipulation.',
    whatToStudy: [
      'Precision desktop canvas craft: number scrubbers, clean inspector spacing, and non-blocking status cues.',
      'Playful yet sharp brand identity framing ultra-disciplined tool chrome.',
    ],
    breakdown: {
      typography: 'Ultra-compact 11-12px tabular inspector labels paired with crisp optical icons and explicit shortcut hints.',
      surfaces: 'Neutral low-distraction tool chrome (#FFFFFF / #F5F5F5) framing a calm canvas with one blue accent (#0D99FF).',
      signatureDetail: 'Direct-manipulation number scrubbers, marquee box selection, and reliable undo/redo history stacks.',
      avoidCopying: 'Dense floating desktop inspector panels on narrow mobile viewports without collapsing into bottom sheets.',
    },
    notablePatterns: ['figma-number-scrubber', 'desktop-marquee-selection', 'undo-redo-history-stack', 'inactive-window-dimming'],
    palette: { bg: '#FFFFFF', surface: '#F5F5F5', accent: '#0D99FF', ink: '#1E1E1E' },
    stylePrompt: `Craft a direct-manipulation design or canvas inspector interface (original brand and content):
- Pair a crisp neutral inspector rail (11-12px tight tabular labels, numeric scrubbers on drag) with a calm infinite-feeling canvas stage.
- Support box marquee selection, crisp selection handles using one clear electric blue accent, and keyboard Undo/Redo stacks.
- Keep toolbars compact, aligned optically, and uncluttered at every zoom level.`,
    tags: ['design-tool', 'desktop', 'canvas', 'inspector', 'direct-manipulation'],
  },
  {
    id: 'ibm-carbon',
    name: 'IBM Carbon',
    domain: 'carbondesignsystem.com',
    url: 'https://carbondesignsystem.com/',
    category: 'design-systems',
    summary: 'A system for dense business software, with detailed rules for data and a server for coding agents.',
    whatToStudy: [
      'Tables, filters, and empty states with rules for each density.',
      'An MCP server, so that an agent can read the components and not guess them.',
    ],
    breakdown: {
      typography: 'IBM Plex in three styles: Serif for large statements, Sans for interface text, and Mono for code.',
      surfaces: 'Flat blue fields (#BAE6FF) for the site, and square white and gray (#F4F4F4) surfaces for products.',
      signatureDetail: 'A strict grid with visible cells, where drawings of components stand on the lines.',
      avoidCopying: 'The square, dense look on a consumer product with three screens.',
    },
    notablePatterns: ['sortable-sticky-table', 'bulk-action-bar', 'actionable-empty-state'],
    palette: { bg: '#F4F4F4', surface: '#FFFFFF', accent: '#0F62FE', ink: '#161616' },
    stylePrompt: `Design a dense data screen for business software (original brand and content):
- Use a 2px or 8px step for all sizes, square corners, and one blue for actions.
- Give the table a filter bar, a bar for selected rows, and an empty state that says what to do.
- Offer two row heights, and keep numbers aligned to the right in tabular figures.`,
    tags: ['enterprise', 'data-table', 'ibm', 'mcp', 'accessibility'],
  },
  {
    id: 'github-primer',
    name: 'GitHub Primer',
    domain: 'primer.style',
    url: 'https://primer.style/',
    category: 'design-systems',
    summary: 'Two design tracks in one place: one for the product, and one for the brand.',
    whatToStudy: [
      'Product and marketing have different components, and the site says which one to use.',
      'Tokens with names for their job, such as "fg.muted", across light, dark, and high contrast.',
    ],
    breakdown: {
      typography: 'Mona Sans, with medium weight for statements and a gray second line, and regular text for docs.',
      surfaces: 'White and pale gray (#F6F8FA) panels, with bright 3D shapes only on the brand side.',
      signatureDetail: 'Themes for high contrast and for color blindness are part of the system, not an extra.',
      avoidCopying: 'The cat character, and product components on a marketing page.',
    },
    notablePatterns: ['stretch-tab-indicator', 'theme-switch-no-transition-flash', 'dark-mode-elevation-ladder'],
    palette: { bg: '#FFFFFF', surface: '#F6F8FA', accent: '#0969DA', ink: '#25292E' },
    stylePrompt: `Set up color tokens with more than two themes (original brand and content):
- Name each token for its job and not for its color.
- Ship light, dark, and a high contrast version of both, from the same names.
- Keep marketing components in a separate package, with their own rules.`,
    tags: ['github', 'tokens', 'themes', 'docs', 'open-source'],
  },
  {
    id: 'shopify-polaris',
    name: 'Shopify Polaris',
    domain: 'shopify.dev',
    url: 'https://shopify.dev/docs/api/app-home/polaris-web-components',
    category: 'design-systems',
    summary: 'The parts of a store admin, now as web components that work in any framework.',
    whatToStudy: [
      'Cards for numbers, tables for orders and products, and a drop zone for files.',
      'Each component shows a small live example before its code.',
    ],
    breakdown: {
      typography: 'Inter at 13 to 14px for dense admin text, with few sizes and strong labels.',
      surfaces: 'White panels on light gray (#F6F6F7), with soft edges and dark buttons.',
      signatureDetail: 'Plain HTML tags, such as a button with a variant, in place of a library for one framework.',
      avoidCopying: 'The admin style on a storefront. Buyers and sellers need different things.',
    },
    notablePatterns: ['window-file-dropzone', 'resizable-table-columns', 'tabular-numbers'],
    palette: { bg: '#FFFFFF', surface: '#F6F6F7', accent: '#202223', ink: '#202223' },
    stylePrompt: `Design the admin page of a small store (original brand and content):
- Put three numbers for today at the top, and the list of orders below them.
- Use one table for orders, with status as text and a color, never color only.
- Accept files by drop, by a button, and by paste.`,
    tags: ['commerce', 'admin', 'web-components', 'shopify', 'tables'],
  },
  {
    id: 'apple-liquid-glass',
    name: 'Apple Liquid Glass',
    domain: 'developer.apple.com',
    url: 'https://developer.apple.com/documentation/technologyoverviews/liquid-glass',
    category: 'design-systems',
    summary: 'The guide to the current material of iOS and macOS, where controls float over content that fills the screen.',
    whatToStudy: [
      'Content goes from edge to edge, and controls form a separate layer above it.',
      'Color is rare in controls, so that the content behind them can show through.',
    ],
    breakdown: {
      typography: 'San Francisco, with slightly heavier weights on glass so that text stays readable over moving content.',
      surfaces: 'One clear layer for navigation and controls, and plain solid surfaces for content below it.',
      signatureDetail: 'Controls that are close to each other join and part as one drop of material.',
      avoidCopying: 'Glass on cards, lists, or text. The guide keeps it for the control layer.',
    },
    notablePatterns: ['liquid-glass-control-layer', 'floating-tab-bar', 'apple-large-title-collapse'],
    palette: { bg: '#FFFFFF', surface: '#FAFAFC', accent: '#0071E3', ink: '#1D1D1F' },
    stylePrompt: `Design an app screen with a floating layer for controls (original brand and content):
- Let content fill the screen, and put navigation in one floating layer above it.
- Use the material for bars and buttons only. Do not put glass on glass.
- Give a solid version for people who reduce transparency, and check contrast over light and dark content.`,
    tags: ['ios', 'macos', 'material', 'glass', 'swiftui'],
  },
  {
    id: 'atlassian-design-system',
    name: 'Atlassian Design System',
    domain: 'atlassian.design',
    url: 'https://atlassian.design/',
    category: 'design-systems',
    summary: 'Foundations for work tools, with rules for how an AI assistant must behave next to people.',
    whatToStudy: [
      'Rules for an assistant panel: where it opens, what it may change, and how people stop it.',
      'A side navigation that opens, closes, and keeps its place.',
    ],
    breakdown: {
      typography: 'Atlassian Sans in heavy weights at a very large size, with the last word in blue.',
      surfaces: 'White with a faint grid of dots, and name tags on cursors that show teamwork.',
      signatureDetail: 'The home page shows people and an agent as cursors on the same canvas, with the same kind of label.',
      avoidCopying: 'Cursors with names as decoration, on a product where nobody works together.',
    },
    notablePatterns: ['collapsible-sidebar-rail', 'ai-tool-call-steps', 'inline-click-to-rename'],
    palette: { bg: '#FFFFFF', surface: '#F8F8F8', accent: '#1868DB', ink: '#292A2E' },
    stylePrompt: `Design an assistant panel inside a work tool (original brand and content):
- Open the assistant beside the work and not over it. Keep both usable.
- Show each change that it wants to make, and ask before it changes shared work.
- Label people and agents in the same way, and make clear which is which.`,
    tags: ['enterprise', 'collaboration', 'ai-assistant', 'jira', 'docs'],
  },

  // --- Fintech & Banking ---
  {
    id: 'mercury',
    name: 'Mercury',
    domain: 'mercury.com',
    url: 'https://mercury.com/',
    category: 'fintech-banking',
    summary: 'A bank account for companies that starts with one email field on a dark, quiet horizon.',
    whatToStudy: [
      'The email field and the button to open an account are one control in the first screen.',
      'Legal notes have numbers, and they open in the place where people read them.',
    ],
    breakdown: {
      typography: 'A light custom display face (Arcadia) at up to 120px, with small, clear text below it.',
      surfaces: 'Deep blue-black (#171721) with a soft light on the horizon, and raised panels one step lighter.',
      signatureDetail: 'It says in the first screen that it is not a bank, and which banks hold the money.',
      avoidCopying: 'The glowing horizon. It is now common on dark product pages, and it says nothing about money.',
    },
    notablePatterns: ['blur-time-validation', 'details-fragment-deep-link', 'dark-mode-elevation-ladder'],
    palette: { bg: '#171721', surface: '#1E1E2A', accent: '#5266EB', ink: '#EDEDF3' },
    stylePrompt: `Design the first screen of a finance product for companies (original brand and content):
- Join the email field and the main button in one control, and check the address when people leave the field.
- Say who holds the money, in normal text size, in the first screen.
- Put a number on each claim that needs a note, and open the note in place.`,
    tags: ['banking', 'startup', 'dark-mode', 'b2b', 'finance'],
  },
  {
    id: 'monzo',
    name: 'Monzo',
    domain: 'monzo.com',
    url: 'https://monzo.com/',
    category: 'fintech-banking',
    summary: 'A bank that explains itself with real app screens and short sentences.',
    whatToStudy: [
      'Each security feature has its own app screen, such as the one to freeze a card.',
      'Three numbered steps show how to open an account.',
    ],
    breakdown: {
      typography: 'A bold rounded sans of its own (Monzo Sans), with headlines that sound like a person.',
      surfaces: 'White with dark navy (#091723) buttons, soft green panels, and a photo of real life in the first screen.',
      signatureDetail: 'A card in hot coral that people see across a room. The website keeps that color for the logo.',
      avoidCopying: 'The coral color for a bank card or a bank. It is the brand.',
    },
    notablePatterns: ['biometric-auth-sheet', 'concrete-proof-card', 'step-directional-slide'],
    palette: { bg: '#FFFFFF', surface: '#F2F8F3', accent: '#091723', ink: '#091723' },
    stylePrompt: `Design a page that builds trust in a money app (original brand and content):
- Show one real screen for each promise, such as "freeze your card in one press".
- Explain the start in three numbered steps, and say how long they take.
- Write at the level of a 12-year-old reader, also for fees and limits.`,
    tags: ['banking', 'mobile', 'consumer', 'security', 'onboarding'],
  },
  {
    id: 'wealthsimple',
    name: 'Wealthsimple',
    domain: 'wealthsimple.com',
    url: 'https://www.wealthsimple.com/',
    category: 'fintech-banking',
    summary: 'An investment app that moves like a film and still shows what it costs next to the others.',
    whatToStudy: [
      'One story that moves with the scroll, from a photo to a balance to a chart.',
      'Charts that compare fees with other companies, with the numbers written out.',
    ],
    breakdown: {
      typography: 'A warm text serif (Tiempos) for headlines and a geometric sans (The Future) for the interface.',
      surfaces: 'Muted gradients in gray-blue and sand behind the first screen, and warm off-white (#F5F3EF) for content.',
      signatureDetail: 'A button to pause all motion is on the first screen, next to the help button.',
      avoidCopying: 'A long film that moves with the scroll for a simple product. It needs a large team to do well.',
    },
    notablePatterns: ['css-scroll-timeline-progress', 'odometer', 'reduced-motion-fallback'],
    palette: { bg: '#FCFCFC', surface: '#F5F3EF', accent: '#1C1B1B', ink: '#1C1B1B' },
    stylePrompt: `Design a finance story that moves with the scroll (original brand and content):
- Tie one visual to the scroll, and keep the text readable if nothing moves.
- Put a pause button for all motion on the first screen.
- Compare fees in a table with real numbers and a date, beside the chart.`,
    tags: ['investing', 'scroll', 'serif', 'motion', 'finance'],
  },

  // --- Ecommerce & Retail ---
  {
    id: 'aesop',
    name: 'Aesop',
    domain: 'aesop.com',
    url: 'https://www.aesop.com/',
    category: 'ecommerce-retail',
    summary: 'A skincare store that reads like a quiet library, with long names and short claims.',
    whatToStudy: [
      'Menus by skin concern and not only by product type.',
      'Product cards that change to a picture of the texture, mixed with cards to read.',
    ],
    breakdown: {
      typography: 'A neutral grotesque (Suisse) at small sizes, with a humanist serif for the names of collections.',
      surfaces: 'Cream (#FFFEF2) and charcoal (#252525) fields, square corners, and lines in place of shadows.',
      signatureDetail: 'Product cards and essays have the same size in the same grid, so that reading is part of the store.',
      avoidCopying: 'The brown bottles and the label layout. Many brands copied them, and people notice.',
    },
    notablePatterns: ['amazon-safe-triangle', 'image-accordion', 'pretty-wrap-and-ste-copy'],
    palette: { bg: '#FFFEF2', surface: '#F6F5E8', accent: '#252525', ink: '#333333' },
    stylePrompt: `Design a calm store where products and articles share one grid (original brand and content):
- Let people start from their need, and then show three to six products.
- Use one cream background, one dark color, and square corners. Use no badges.
- Give articles the same card size as products, and mark them as reading.`,
    tags: ['skincare', 'retail', 'editorial', 'calm', 'luxury'],
  },
  {
    id: 'oura',
    name: 'Oura',
    domain: 'ouraring.com',
    url: 'https://ouraring.com/product/rings',
    category: 'ecommerce-retail',
    summary: 'Sells a ring and a membership on one page, and makes clear that they are two things.',
    whatToStudy: [
      'Swatches for each metal finish that change the large photo.',
      'Tabs for sleep, heart, and activity, with one app screen for each.',
    ],
    breakdown: {
      typography: 'A clean grotesque (Akkurat) at a light weight and large size, with one word in italic.',
      surfaces: 'Warm browns from the photo run into sand panels (#EFE6DB), with text in soft cream.',
      signatureDetail: 'The cost of the membership is beside the price of the ring, before the checkout.',
      avoidCopying: 'Brown photos with cream text, if you cannot check the contrast on each one.',
    },
    notablePatterns: ['apple-finish-swatch-switcher', 'zero-shift-bold-tabs', 'apple-floating-closer-look-bar'],
    palette: { bg: '#F7F1E8', surface: '#EFE6DB', accent: '#2A72DE', ink: '#19191C' },
    stylePrompt: `Design a product page for hardware that needs a membership (original brand and content):
- Show the price of the device and the price of the membership together, above the button.
- Change the large photo when people choose a finish, and say the name of the finish.
- Use tabs for three to five features, each with one real app screen.`,
    tags: ['wearable', 'hardware', 'subscription', 'health', 'product-page'],
  },
  {
    id: 'glossier',
    name: 'Glossier',
    domain: 'glossier.com',
    url: 'https://www.glossier.com/',
    category: 'ecommerce-retail',
    summary: 'A beauty store with one electric blue, very large type, and a bag that never leaves the page.',
    whatToStudy: [
      'A bar at the top with messages that change, and that people can move by hand.',
      'A bag that opens from the side, and a message when a product is back.',
    ],
    breakdown: {
      typography: 'A quirky grotesque (Apercu) for text, and a huge italic wordmark that crosses the first photo.',
      surfaces: 'White, with one electric blue (#0600FF) for the top bar and the main button.',
      signatureDetail: 'The logo is the size of the screen and goes behind the product, so the photo and the name are one picture.',
      avoidCopying: 'The pink of the early brand or the blue of this one. Choose your own single loud color.',
    },
    notablePatterns: ['depth-layered-hero-type', 'swipe-to-dismiss-sheets', 'optimistic-updates'],
    palette: { bg: '#FFFFFF', surface: '#F7F7F7', accent: '#0600FF', ink: '#000000' },
    stylePrompt: `Design a beauty store with one loud color (original brand and content):
- Use white, black, and one strong color that is only for the top bar and the main action.
- Open the bag from the side, keep the page where it is, and move focus into the bag.
- For a product that is sold out, keep the page and offer one message when it returns.`,
    tags: ['beauty', 'ecommerce', 'bold', 'bag', 'brand'],
  },
  {
    id: 'hermes',
    name: 'Hermès',
    domain: 'hermes.com',
    url: 'https://www.hermes.com/us/en/',
    category: 'ecommerce-retail',
    summary: 'A luxury house whose online store mixes drawings, stories, and products in the same menu.',
    whatToStudy: [
      'Stories are entries in the menu, beside bags and scarves.',
      'A finder for fragrances that asks a few questions, and a way to try some items on by camera.',
    ],
    breakdown: {
      typography: 'A mono face in small capitals for navigation and labels, with a classic Garamond italic for stories.',
      surfaces: 'Warm paper (#FCF7F1) with white panels, thin dark lines, and no shadow.',
      signatureDetail: 'Mono labels next to a Garamond. It looks like a shipping label on an old box.',
      avoidCopying: 'The orange and the horse carriage, and the small, thin labels if your visitors need larger text.',
    },
    notablePatterns: ['amazon-safe-triangle', 'step-directional-slide', 'scroll-reveal'],
    palette: { bg: '#FCF7F1', surface: '#FFFFFF', accent: '#444444', ink: '#000000' },
    stylePrompt: `Design a luxury store where stories and products are equal (original brand and content):
- Put two or three stories in the main menu, with the same weight as the product groups.
- Use a paper-colored background, thin lines, and one classic serif for stories.
- Keep labels at 12px or more, and at 4.5:1 contrast, also when they look delicate.`,
    tags: ['luxury', 'fashion', 'editorial', 'serif', 'retail'],
  },

  // --- Public Sector & Civic ---
  {
    id: 'govuk-design-system',
    name: 'GOV.UK Design System',
    domain: 'design-system.service.gov.uk',
    url: 'https://design-system.service.gov.uk/',
    category: 'public-sector',
    summary: 'Components and patterns for public services, where each page says when to use a thing, when not to, and what research found.',
    whatToStudy: [
      'Every component page opens with a live example, then "When to use" and "When not to use" before the details.',
      'Whole-task patterns, such as validation, addresses, and confirmation pages, not only single components.',
    ],
    breakdown: {
      typography: 'GDS Transport at a 19px body size with 25px line height, and large bold headings. Almost no text is small or gray.',
      surfaces: 'White pages with a pale blue band (#F4F8FB), a solid blue header (#1D70B8), square corners, and thin gray rules.',
      signatureDetail: 'Focused links turn yellow (#FFDD00) with black text and a thick black underline, so keyboard focus is impossible to miss.',
      avoidCopying: 'The crown, the GOV.UK name, and the GDS Transport typeface. They identify official UK government services.',
    },
    notablePatterns: ['focus-visible-polish', 'blur-time-validation', 'pretty-wrap-and-ste-copy'],
    palette: { bg: '#FFFFFF', surface: '#F4F8FB', accent: '#1D70B8', ink: '#0B0C0C' },
    stylePrompt: `Design a calm, high-clarity public service or multi-step form (original brand and content):
- Use 19px body text with about 1.3 line height, large bold headings, one column, and square corners.
- Ask one question on each page. Put a hint under the label, and name the next step on the button.
- Use a strong focus style: a bright background, dark text, and a thick dark underline at 3:1 or more against its surroundings.
- On an error, show a linked summary at the top and a message next to each field. Keep all answers.`,
    tags: ['government', 'forms', 'accessibility', 'docs', 'patterns'],
  },
  {
    id: 'uswds',
    name: 'U.S. Web Design System',
    domain: 'designsystem.digital.gov',
    url: 'https://designsystem.digital.gov/',
    category: 'public-sector',
    summary: 'The shared parts of United States government sites, from the banner at the top to forms with many steps.',
    whatToStudy: [
      'A banner that says that the site is official, and opens to explain how people can know.',
      'A step indicator and a pattern for long forms.',
    ],
    breakdown: {
      typography: 'Public Sans, a neutral open face that was made for this system, at comfortable sizes.',
      surfaces: 'White and light gray bands with a dark blue header (#252F3E), and red and blue for two kinds of buttons.',
      signatureDetail: 'Each component has accessibility tests listed beside its code, with the date.',
      avoidCopying: 'The flag banner on a site that is not a government site. That is a false claim.',
    },
    notablePatterns: ['step-directional-slide', 'form-error-summary', 'details-fragment-deep-link'],
    palette: { bg: '#FCFCFC', surface: '#F0F0F0', accent: '#005EA2', ink: '#1B1B1B' },
    stylePrompt: `Design a long government or insurance form (original brand and content):
- Show the steps, the current step, and the number of steps in total.
- Ask one kind of thing on each page, and keep the answers if people go back.
- List all errors at the top with links, and repeat each one beside its field.`,
    tags: ['government', 'forms', 'accessibility', 'design-system', 'usa'],
  },
  {
    id: 'vote-gov',
    name: 'vote.gov',
    domain: 'vote.gov',
    url: 'https://vote.gov/',
    category: 'public-sector',
    summary: 'A site with one job: choose your state, and start to register to vote.',
    whatToStudy: [
      'One heading and one button. The first question is the state, because all the rest depends on it.',
      '"Here’s how you know" opens a short proof that the site is official.',
    ],
    breakdown: {
      typography: 'Merriweather for headings in dark blue, and Roboto for text, both at generous sizes.',
      surfaces: 'Flat pale teal (#A9CFD2) behind the first screen, and deep navy (#11385B) for the next section.',
      signatureDetail: 'The button says exactly what comes next: "Select your state or territory to begin".',
      avoidCopying: 'Flag photos as a quick sign of trust. The proof here is the address and the banner, not the flag.',
    },
    notablePatterns: ['async-combobox', 'details-fragment-deep-link', 'focus-visible-polish'],
    palette: { bg: '#FFFFFF', surface: '#A9CFD2', accent: '#992E30', ink: '#11385B' },
    stylePrompt: `Design a site that does one public task (original brand and content):
- Put one heading, one sentence, and one button on the first screen.
- Ask first for the answer that changes everything after it, such as the place.
- Name the next step on the button. Offer the page in the languages that people speak.`,
    tags: ['government', 'civic', 'single-task', 'accessibility', 'usa'],
  },
  {
    id: 'singapore-design-system',
    name: 'Singapore Government Design System',
    domain: 'designsystem.tech.gov.sg',
    url: 'https://designsystem.tech.gov.sg/',
    category: 'public-sector',
    summary: 'A government system made of web components, with tokens that work in Tailwind.',
    whatToStudy: [
      'Web components, so that each agency can use them with its own framework.',
      'Tokens that map to Tailwind v4, and ready page templates and blocks.',
    ],
    breakdown: {
      typography: 'Inter at 80px for the main statement, tight and dark, with light text for the second line.',
      surfaces: 'White, with black and violet (#6B4FEB) shapes, and 3D objects that stand for the tools.',
      signatureDetail: 'Blocks and whole page templates are part of the system, so that a small team can start from a page.',
      avoidCopying: 'The official banner of the Singapore government, and 3D cursors with no link to the content.',
    },
    notablePatterns: ['async-combobox', 'focus-visible-polish', 'theme-switch-no-transition-flash'],
    palette: { bg: '#FFFFFF', surface: '#F7F7F7', accent: '#6B4FEB', ink: '#1A1A1A' },
    stylePrompt: `Plan a design system for many teams with different code (original brand and content):
- Ship web components first, and map the same tokens to Tailwind and plain CSS.
- Offer blocks and full page templates, not only buttons.
- Write for each component when to use it, when not to, and how it works with a keyboard.`,
    tags: ['government', 'web-components', 'tailwind', 'tokens', 'singapore'],
  },

  // --- Data Viz & Dashboards ---
  {
    id: 'our-world-in-data',
    name: 'Our World in Data',
    domain: 'ourworldindata.org',
    url: 'https://ourworldindata.org/grapher/life-expectancy',
    category: 'data-viz',
    summary: 'Charts that people can question: change the view, add a country, and take the data home.',
    whatToStudy: [
      'One switch for table, map, and chart, with the same data and the same selection.',
      'A time slider, a list of countries with search, and a download with the source.',
    ],
    breakdown: {
      typography: 'Playfair Display for chart titles, and Lato for labels, controls, and long notes.',
      surfaces: 'White charts under a dark navy (#002147) header, with pale blue (#EBEEF2) for what is selected.',
      signatureDetail: 'Lines have their names at the end, in the same color, so people do not need a legend.',
      avoidCopying: 'All controls at once for a chart with one message. This is a tool to explore, not a slide.',
    },
    notablePatterns: ['brushing-and-linking', 'sliding-segmented-control', 'url-synced-filter-state'],
    palette: { bg: '#FFFFFF', surface: '#EBEEF2', accent: '#CE261E', ink: '#1D3D63' },
    stylePrompt: `Build a chart that people can explore (original brand and content):
- Offer chart, map, and table for the same data, and keep the selection when people switch.
- Put names at the end of lines, in place of a legend.
- Keep the state in the link, and show the source, the date, and a download.`,
    tags: ['charts', 'data', 'maps', 'research', 'open-data'],
  },
  {
    id: 'observable',
    name: 'Observable',
    domain: 'observablehq.com',
    url: 'https://observablehq.com/',
    category: 'data-viz',
    summary: 'Notebooks where code, charts, and text share a page, and an agent can see what people select.',
    whatToStudy: [
      'Each cell shows its current value next to the code that makes it.',
      'An agent that reads the selection in a chart, so that people can ask about "these points".',
    ],
    breakdown: {
      typography: 'A tight neutral sans for the product, with a serif inside notebooks for reading.',
      surfaces: 'Navy (#101828) behind the first screen, with white notebook pages that rise into it.',
      signatureDetail: 'Examples on the home page are real notebooks, so each picture is also a demo.',
      avoidCopying: 'Code cells for readers who only want the answer. Show the result first.',
    },
    notablePatterns: ['brushing-and-linking', 'ai-tool-call-steps', 'resizable-split-pane'],
    palette: { bg: '#101828', surface: '#FFFFFF', accent: '#2149C2', ink: '#F9FAFB' },
    stylePrompt: `Design a document that mixes text, code, and live charts (original brand and content):
- Show the value of each step beside it, and update all later steps when it changes.
- Let people select points in a chart, and use the selection as input for a question.
- Give readers a view without code, with one button to show it.`,
    tags: ['notebook', 'code', 'charts', 'ai', 'collaboration'],
  },

  // --- AI Products ---
  {
    id: 'perplexity',
    name: 'Perplexity',
    domain: 'perplexity.ai',
    url: 'https://www.perplexity.ai/',
    category: 'ai-products',
    summary: 'A search product that answers in sentences, and puts the sources where people can check them.',
    whatToStudy: [
      'Each claim has a number that opens its source.',
      'Suggestions for the next question, and a slower mode for deep research.',
    ],
    breakdown: {
      typography: 'A custom grotesque (pplxSans) at small sizes. The question is the only large text.',
      surfaces: 'Off-white (#FBFBFB) with one white prompt field in the middle, and a quiet side bar.',
      signatureDetail: 'Sources are cards above the answer, so people see who is speaking before they read.',
      avoidCopying: 'An empty page with one field, if your users do not know yet what to ask.',
    },
    notablePatterns: ['origin-aware-citation-popover', 'streaming-answer-stop', 'ai-starter-prompt-chips'],
    palette: { bg: '#FBFBFB', surface: '#FFFFFF', accent: '#01649B', ink: '#0B2833' },
    stylePrompt: `Design an answer page that people can check (original brand and content):
- Show the sources first, and put a number with a link after each claim.
- Stream the answer, and always offer a stop button.
- Suggest three next questions that come from this answer and not from a fixed list.`,
    tags: ['ai', 'search', 'citations', 'chat', 'research'],
  },
  {
    id: 'claude-artifacts',
    name: 'Claude Artifacts',
    domain: 'claude.com',
    url: 'https://claude.com/features/artifacts',
    category: 'ai-products',
    summary: 'A pane beside the chat where the result is a real thing: a document, a chart, or a small tool.',
    whatToStudy: [
      'The conversation and the result are side by side, and each one scrolls alone.',
      'People can publish a result, and others can start from it.',
    ],
    breakdown: {
      typography: 'A text serif with strong details for headings, and a humanist sans for the interface.',
      surfaces: 'Warm paper (#FAF9F5) with sand panels (#E8E6DC), and near-black buttons.',
      signatureDetail: 'The result has versions. People can go back to an older one without losing the chat.',
      avoidCopying: 'The serif on warm paper with an orange accent. It is now a sign of copied AI design.',
    },
    notablePatterns: ['resizable-split-pane', 'undo-redo-history-stack', 'streaming-answer-stop'],
    palette: { bg: '#FAF9F5', surface: '#E8E6DC', accent: '#C6613F', ink: '#141413' },
    stylePrompt: `Design a chat with a second pane for the result (original brand and content):
- Open the result beside the chat, and let people change the width of both panes.
- Keep each version, and show what changed between two of them.
- On a phone, show one pane at a time, with a button to switch.`,
    tags: ['ai', 'chat', 'canvas', 'documents', 'remix'],
  },
  {
    id: 'v0',
    name: 'v0',
    domain: 'v0.app',
    url: 'https://v0.app/',
    category: 'ai-products',
    summary: 'A prompt becomes a working interface, and people improve it by words, by clicks, or in code.',
    whatToStudy: [
      'One question in the middle, "What do you want to create?", with real starting points under it.',
      'Versions to choose from, and then a chat to change one of them.',
    ],
    breakdown: {
      typography: 'Geist at 32px for the question, and 14px for all the rest.',
      surfaces: 'Off-white (#FAFAFA) with a white prompt field, thin lines, and black buttons.',
      signatureDetail: 'Templates are shown as small live pages with the number of people who used them.',
      avoidCopying: 'A gallery of results from other people, if you cannot check their quality.',
    },
    notablePatterns: ['ai-starter-prompt-chips', 'auto-growing-textarea', 'undo-redo-history-stack'],
    palette: { bg: '#FAFAFA', surface: '#FFFFFF', accent: '#171717', ink: '#171717' },
    stylePrompt: `Design a start page for a tool that makes things from a prompt (original brand and content):
- Use one large prompt field, with a model menu and a button to add files inside it.
- Offer four to six starting points that fill the field and do not send it.
- Show the first result as soon as it exists, and let people compare two versions.`,
    tags: ['ai', 'ui-generator', 'prompt', 'templates', 'developer'],
  },

  // --- Hospitality & Travel ---
  {
    id: 'aman',
    name: 'Aman',
    domain: 'aman.com',
    url: 'https://www.aman.com/hotels-resorts',
    category: 'hospitality-travel',
    summary: 'Hotels shown with very few words, large photos, and clear labels for places that are not open yet.',
    whatToStudy: [
      'Tabs by region over one grid of places.',
      'Cards with a plain status, such as "Opening 2028".',
    ],
    breakdown: {
      typography: 'A text serif (Lyon) at a moderate 31px for titles, and letters with wide space for the logo only.',
      surfaces: 'Warm paper (#F3EEE7) with lighter panels (#FDF9F5), and dark gray in place of black.',
      signatureDetail: 'The button to reserve is the only solid shape on the page.',
      avoidCopying: 'Gray serif text at small sizes, and a menu that hides the prices.',
    },
    notablePatterns: ['zero-shift-bold-tabs', 'blurhash-placeholders', 'url-synced-filter-state'],
    palette: { bg: '#F3EEE7', surface: '#FDF9F5', accent: '#404040', ink: '#313131' },
    stylePrompt: `Design an index of places for a quiet, expensive brand (original brand and content):
- Use tabs for regions, and keep the choice in the link.
- Give each place one photo, one name, and one status. Put the details on its page.
- Use a warm paper color, one serif, and one solid button on the page.`,
    tags: ['hotel', 'luxury', 'travel', 'serif', 'photography'],
  },
  {
    id: 'ace-hotel',
    name: 'Ace Hotel',
    domain: 'acehotel.com',
    url: 'https://www.acehotel.com/',
    category: 'hospitality-travel',
    summary: 'A hotel group with poster type, and a booking panel that opens over any page.',
    whatToStudy: [
      '"Book Now" opens a panel with place, dates, guests, and a code, on every page.',
      'A calendar that works with the arrow keys.',
    ],
    breakdown: {
      typography: 'A heavy condensed gothic in capitals for headings, with a friendly sans for text.',
      surfaces: 'White and near-black (#231F20), with film in the first screen and one orange (#FF944C) button.',
      signatureDetail: 'The film has a large pause button in the same style as the page.',
      avoidCopying: 'Heavy condensed capitals for long text, and a film that plays with sound.',
    },
    notablePatterns: ['date-range-picker', 'bottom-sheet-detents', 'reduced-motion-fallback'],
    palette: { bg: '#FFFFFF', surface: '#EDEDED', accent: '#FF944C', ink: '#231F20' },
    stylePrompt: `Design a booking panel for a group of hotels (original brand and content):
- Open the panel over any page, keep the page behind it, and return focus when it closes.
- Let people type dates, choose them in a calendar, and move by arrow keys.
- Put a pause button on any film, and do not play sound.`,
    tags: ['hotel', 'booking', 'bold', 'video', 'calendar'],
  },
  {
    id: 'expedia-route-66',
    name: 'Expedia Route 66',
    domain: 'expedia.com',
    url: 'https://www.expedia.com/route66',
    category: 'hospitality-travel',
    summary: 'A road trip that people drag along, with 100 stories for the 100 years of Route 66.',
    whatToStudy: [
      'People move along the road by dragging, and collect things on the way.',
      'The start screen asks about sound, with "Enter without audio" as a clear second choice.',
    ],
    breakdown: {
      typography: 'A heavy geometric sans in capitals mixed with a script, like an old road sign.',
      surfaces: 'Sand paper (#F4EBCC) with brown ink (#4B3D2E) and one signal yellow (#FDDB32).',
      signatureDetail: 'The loading screen draws the real road on a map, with one fact to read while people wait.',
      avoidCopying: 'A heavy 3D world for information that people need fast. Give them a plain page too.',
    },
    notablePatterns: ['infinite-canvas-pan-zoom', 'button-to-progress-bar', 'scroll-horizontal-parallax'],
    palette: { bg: '#F4EBCC', surface: '#EAE2C7', accent: '#FDDB32', ink: '#4B3D2E' },
    stylePrompt: `Design a story that people move through by dragging (original brand and content):
- Ask before any sound, and make the quiet choice as easy as the other one.
- Show progress along the route, and let people jump to a stop by button or key.
- Offer the same stories as a normal page for people who cannot or will not drag.`,
    tags: ['travel', 'storytelling', 'webgl', 'retro', 'campaign'],
  },

  // --- Nonprofit & Impact ---
  {
    id: 'charity-water',
    name: 'charity: water',
    domain: 'charitywater.org',
    url: 'https://www.charitywater.org/',
    category: 'nonprofit-impact',
    summary: 'A charity that puts the gift form in the first screen, and proof of each project close to it.',
    whatToStudy: [
      'Once or monthly, four amounts, and a field of your own, in the first photo.',
      'Each water project has a place on a map, so people can see what was built.',
    ],
    breakdown: {
      typography: 'A warm display serif for the main line, with a geometric sans for the form and the numbers.',
      surfaces: 'One large photo with a light form panel (#F4F5F0), and yellow (#FFCA0A) for giving only.',
      signatureDetail: 'Yellow means "give" on every page. Nothing else has that color.',
      avoidCopying: 'The jerrycan yellow with water photos, and a monthly gift that people do not notice.',
    },
    notablePatterns: ['sliding-segmented-control', 'concrete-proof-card', 'form-error-summary'],
    palette: { bg: '#FFFFFF', surface: '#F4F5F0', accent: '#FFCA0A', ink: '#222520' },
    stylePrompt: `Design the gift form of a charity (original brand and content):
- Put once or monthly, four amounts, and a free field in the first screen.
- Say what each amount does, in things that people can picture.
- Keep one color for the gift button, and use it for nothing else.`,
    tags: ['charity', 'donate', 'impact', 'photography', 'nonprofit'],
  },
  {
    id: 'code-for-america-report',
    name: 'Code for America 2025 report',
    domain: 'codeforamerica.org',
    url: 'https://codeforamerica.org/impact/2025/',
    category: 'nonprofit-impact',
    summary: 'A yearly report as one long page, with a menu that follows and very large numbers.',
    whatToStudy: [
      'Links to each chapter stay at the top while people read.',
      'Large numbers, each with one sentence that says what it means.',
    ],
    breakdown: {
      typography: 'Source Sans at heavy weights. The title is a block of white capitals with a line under one word.',
      surfaces: 'Deep violet (#2B1A78) chapters that change with pale blue (#E6EBF9) ones, and folded paper shapes.',
      signatureDetail: 'The title is set as one solid block, and it is used again on social pictures.',
      avoidCopying: 'A large number with no source or no comparison. It looks strong and says little.',
    },
    notablePatterns: ['scroll-shadow-sticky-header', 'concrete-proof-card', 'css-scroll-timeline-progress'],
    palette: { bg: '#FFFFFF', surface: '#E6EBF9', accent: '#2B1A78', ink: '#000000' },
    stylePrompt: `Design a yearly report as one web page (original brand and content):
- Use one page with six to eight chapters, and a menu that shows the current one.
- Give each large number a sentence, a source, and last year’s number.
- Make the page print well, and offer the same data as a file.`,
    tags: ['report', 'annual-report', 'nonprofit', 'long-form', 'data'],
  },
  {
    id: 'walton-opportunity',
    name: 'Where Opportunity Takes Root',
    domain: 'opportunity.waltonfamilyfoundation.org',
    url: 'https://opportunity.waltonfamilyfoundation.org/',
    category: 'nonprofit-impact',
    summary: 'A foundation tells eight stories in chapters, with photos that lie between the words of the title.',
    whatToStudy: [
      'A counter such as 01/08 that shows where people are.',
      'Single numbers that people can share as a picture.',
    ],
    breakdown: {
      typography: 'A compressed display serif at up to 200px, in capitals, with some words in italic.',
      surfaces: 'Warm paper (#F7F4F0) with near-black ink, and color only from the photos.',
      signatureDetail: 'Photos of different sizes are placed in front of and behind the letters of the title.',
      avoidCopying: 'Type of 200px on a phone without a smaller plan, and eight chapters for a story of two.',
    },
    notablePatterns: ['depth-layered-hero-type', 'apple-carousel-progress-pill', 'scroll-card-depth-stack'],
    palette: { bg: '#F7F4F0', surface: '#FFFCF8', accent: '#12110E', ink: '#12110E' },
    stylePrompt: `Design a story in chapters for a foundation or a brand (original brand and content):
- Use four to eight chapters, show "2 of 8", and let people jump to any of them.
- Mix photos with one very large serif title, and keep the title as real text.
- Give each key number its own link, with a picture for sharing.`,
    tags: ['foundation', 'storytelling', 'serif', 'photography', 'chapters'],
  },
];
