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
    id: 'govuk-design-system',
    name: 'GOV.UK Design System',
    domain: 'design-system.service.gov.uk',
    url: 'https://design-system.service.gov.uk/',
    category: 'design-systems',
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
];
