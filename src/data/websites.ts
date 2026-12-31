import type { WebsiteEntry } from '../types/catalog';

export const WEBSITES_LIBRARY: WebsiteEntry[] = [
  // --- Apple & Native (5) ---
  {
    id: 'apple-hig',
    name: 'Apple Human Interface Guidelines',
    domain: 'developer.apple.com',
    url: 'https://developer.apple.com/design/human-interface-guidelines/',
    category: 'apple-native',
    summary: 'The canonical reference for native hierarchy, materials, optical typography, and cross-device ergonomics.',
    whatToStudy: [
      'Calm optical SF Pro scale, wide reading margins, and disciplined blue-only primary actions.',
      'How floating navigation chrome uses translucent materials while content cards remain crisp and opaque.',
    ],
    notablePatterns: ['liquid-glass-control-layer', 'sticky-frosted-nav', 'tabular-numbers', 'balanced-headlines'],
    palette: { bg: '#FFFFFF', surface: '#F5F5F7', accent: '#0071E3', ink: '#1D1D1F' },
    stylePrompt: `Design with calm native-HIG restraint (do not copy any brand assets or text):
- Use pure system sans typography (-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif) with tight display tracking (-0.03em) and clean 1.47 body leading.
- Commit to a white/cool-gray neutral ladder (#FFFFFF canvas, #F5F5F7 subtle surface, #1D1D1F ink) with a single high-clarity blue action accent (#0071E3).
- Keep translucent blur strictly on floating navigation chrome; keep reading surfaces solid and unboxed.
- Ensure 44px minimum touch targets, AA+ contrast, and prefers-reduced-motion fallbacks.`,
    tags: ['apple', 'hig', 'system-type', 'materials', 'reference'],
  },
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
    notablePatterns: ['depth-layered-hero-type', 'balanced-headlines', 'eased-scrim-gradient', 'scroll-reveal'],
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
    notablePatterns: ['ease-out-resize', 'odometer', 'step-directional-slide', 'overshoot-toggle'],
    palette: { bg: '#FFFFFF', surface: '#F3F4F6', accent: '#00B2FF', ink: '#111111' },
    stylePrompt: `Craft a consumer mobile-first interface driven by responsive spring feedback (original domain and text):
- Use rounded-full primary actions, generous 48px+ tap targets, and clean high-contrast monochrome ink on light surfaces with one friendly bright accent.
- Animate container height changes smoothly (ease-out) when stepping through inline sheets or confirmation trays.
- Animate numeric balances with tabular-nums and digit transitions, keeping durations under 320ms.`,
    tags: ['mobile', 'springs', 'sheets', 'consumer', 'numerals'],
  },

  // --- Dev Tools & SaaS (6) ---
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
    notablePatterns: ['concrete-proof-card', 'tabular-numbers', 'idempotency-keys', 'one-time-code-autofill'],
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
    notablePatterns: ['copy-to-clipboard-morph', 'blur-crossfade-icon-swap', 'cursor-spotlight', 'hairline-translucent-borders'],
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
    notablePatterns: ['wrong-password-shake', 'one-time-code-autofill', 'blur-time-validation', 'optical-icon-alignment'],
    palette: { bg: '#F7F7F8', surface: '#FFFFFF', accent: '#6C47FF', ink: '#131316' },
    stylePrompt: `Design crisp form and authentication components built for trust and speed (original brand and palette):
- Frame compact single-purpose dialogs on subtle neutral backdrops with crisp hairline rings and gentle layered elevation.
- Support paste/autocomplete on verification codes, validate on blur, shake gently only on invalid submit, and disable spellcheck on codes/emails.
- Keep button labels specific (e.g., "Continue to workspace") and lock width during async submissions.`,
    tags: ['auth', 'forms', 'otp', 'validation', 'components'],
  },

  // --- Motion & Craft Labs (5) ---
  {
    id: 'rauno-freiberg',
    name: 'Rauno Freiberg',
    domain: 'rauno.me',
    url: 'https://rauno.me/craft',
    category: 'craft-labs',
    summary: 'Iconic interaction-design archive exploring physical metaphors, soundless haptics, and dock/lens details.',
    whatToStudy: [
      'Subtle pointer physics and optical polish across minimalist grayscale playgrounds.',
      'How quiet chrome disappears so a single interactive detail commands 100% attention.',
    ],
    notablePatterns: ['macos-dock-magnification', 'magnetic-slider', 'bending-photo-zoom', 'interruptible-animations'],
    palette: { bg: '#0A0A0A', surface: '#161616', accent: '#FFFFFF', ink: '#EDEDED' },
    stylePrompt: `Build a minimal interactive craft gallery focused strictly on live specimens (original work and text):
- Use near-zero decoration: uniform charcoal or off-white canvas, quiet monochrome labels, and clean generous gutters between experiments.
- Focus motion on responsive pointer/spring physics that remain 100% interruptible mid-flight.
- Keep descriptions to one precise sentence explaining the physical intuition behind each interaction.`,
    tags: ['craft', 'experiments', 'motion', 'physics', 'portfolio'],
  },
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
    notablePatterns: ['sonner-stacked-toasts', 'toast-pause-on-hover', 'never-scale-from-zero', 'asymmetric-enter-exit'],
    palette: { bg: '#FFFFFF', surface: '#F5F5F5', accent: '#171717', ink: '#171717' },
    stylePrompt: `Write and style an engineering-led UI showcase rooted in crisp web motion laws (original content only):
- Use comfortable editorial reading width (62-68ch) with live interactive playgrounds embedded directly between paragraphs.
- Animate entrances with ease-out from scale(0.95) (never 0) and exits ~40% faster with ease-in.
- Keep colors quiet monochrome neutral so subtle motion and state transitions stand out effortlessly.`,
    tags: ['motion', 'toasts', 'springs', 'writing', 'engineering'],
  },
  {
    id: 'jakub-krehel',
    name: 'Jakub Krehel',
    domain: 'jakub.kr',
    url: 'https://jakub.kr/',
    category: 'craft-labs',
    summary: 'Refined design-engineering studies showcasing icon morphs, blur crossfades, and optical micro-details.',
    whatToStudy: [
      'Blur-crossfade icon transitions that feel seamless even when inspected at 10% slow-motion playback.',
      'Balanced border rings, crisp concentric corners, and careful optical icon centering.',
    ],
    notablePatterns: ['blur-crossfade-icon-swap', 'optical-icon-alignment', 'concentric-border-radii', 'instant-subsequent-tooltips'],
    palette: { bg: '#FAFAFA', surface: '#FFFFFF', accent: '#18181B', ink: '#18181B' },
    stylePrompt: `Apply fine optical polish across every micro-control and icon state (original copy and assets):
- Swap stateful icons (copy/check, theme toggle, play/pause) by combining opacity, scale(0.75->1), and blur(3px->0) over 180ms ease-out.
- Center geometric icons optically inside buttons and ensure nested border radii satisfy inner = outer - padding.
- Remove tooltips delay on rapid consecutive hovers so toolbar exploration feels instant.`,
    tags: ['micro-interactions', 'optical', 'icons', 'blur', 'polish'],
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
    notablePatterns: ['command-menu', 'theme-switch-no-transition-flash', 'roving-tabindex', 'url-synced-filter-state'],
    palette: { bg: '#111111', surface: '#1C1C1C', accent: '#EDEDED', ink: '#EDEDED' },
    stylePrompt: `Design an ultra-minimal personal index or docs site driven by speed and restraint (original text):
- Use a single narrow reading column (~640px), calm neutral ink contrast, and hairline list rows with zero card boxes.
- Support instant keyboard shortcuts (⌘K search, Esc dismiss) and atomic dark/light switching with zero transition flicker.
- Keep animations nearly invisible — under 160ms opacity or color shifts only.`,
    tags: ['minimal', 'typography', 'keyboard', 'speed', 'index'],
  },
  {
    id: 'animations-dev',
    name: 'Animations on the Web',
    domain: 'animations.dev',
    url: 'https://animations.dev/',
    category: 'craft-labs',
    summary: 'Interactive curriculum pairing visual easing explanations directly beside live manipulable curves.',
    whatToStudy: [
      'Hands-on learning layout: small calm cards framing one focused interactive curve or spring comparison.',
      'Restrained educational tone that lets users feel timing differences rather than reading walls of theory.',
    ],
    notablePatterns: ['spring-vs-easing-curves', 'reduced-motion-fallback', 'shared-element-flip', 'origin-aware-popover'],
    palette: { bg: '#FAFAFA', surface: '#FFFFFF', accent: '#FACC15', ink: '#171717' },
    stylePrompt: `Build an educational technical showcase where every concept pairs with one live control (original branding):
- Present each lesson inside a serene light neutral stage with clean sans typography and minimal mono strictly for CSS timing values.
- Offer instant Replay / Reset buttons and side-by-side comparisons (e.g., ease-in vs ease-out, spring vs cubic-bezier).
- Always respect prefers-reduced-motion with clean instant fallbacks.`,
    tags: ['education', 'curves', 'interactive', 'easing', 'web'],
  },

  // --- Editorial & Type (4) ---
  {
    id: 'stripe-press',
    name: 'Stripe Press',
    domain: 'press.stripe.com',
    url: 'https://press.stripe.com/',
    category: 'editorial-type',
    summary: 'Bookish digital editorial design combining classical serif elegance, warm paper neutrals, and restrained pacing.',
    whatToStudy: [
      'Rich editorial atmosphere achieved through careful color temperature, serif sizing, and slow unhurried rhythm.',
      'Zero SaaS clichés — no floating badges, glowing gradients, or boxed feature grids.',
    ],
    notablePatterns: ['optical-cap-height-trim', 'balanced-headlines', 'pretty-wrap-and-ste-copy', 'emotion-driven-captions'],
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
    notablePatterns: ['active-press-scale', 'staggered-fade-in', 'hover-feedback', 'balanced-headlines'],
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
    notablePatterns: ['tabular-numbers', 'balanced-headlines', 'pretty-wrap-and-ste-copy', 'focus-visible-polish'],
    palette: { bg: '#F2F2EF', surface: '#FFFFFF', accent: '#D9381E', ink: '#121212' },
    stylePrompt: `Design a technical type-specimen or engineering manual interface (original brand and copy):
- Anchor layout on crisp horizontal hairline rules, high-contrast neutral ink on pale warm stone (#F2F2EF), and one restrained vermilion accent.
- Display specifications with aligned tabular columns, crisp optical weights, and zero decorative shadows or glass blur.
- Keep interactions direct, keyboard-accessible, and strictly functional.`,
    tags: ['typography', 'foundry', 'manual', 'grid', 'archival'],
  },

  // --- Consumer & Mobile (4) ---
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
    domain: 'notion.so',
    url: 'https://www.notion.so/product/calendar',
    category: 'consumer-mobile',
    summary: 'Dense temporal grid rendered razor-sharp with clean light/dark parity and instant keyboard velocity.',
    whatToStudy: [
      'How crisp hairline grid geometry keeps a 7-day calendar readable across narrow and wide viewports.',
      'Consistent light/dark semantic tokens and fast zero-distraction time-zone inspection.',
    ],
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
    notablePatterns: ['dynamic-island-morph', 'ios-rubber-band-overscroll', 'pull-to-refresh-spring', 'safe-area-insets'],
    palette: { bg: '#0A0B0E', surface: '#16181F', accent: '#34C759', ink: '#F5F5F7' },
    stylePrompt: `Build a real-time mobile status tracker tuned for glanceable outdoor/cabin legibility (original domain and copy):
- Use dark high-contrast elevated cards (#16181F over #0A0B0E) with large tabular numbers for times, codes, and countdowns.
- Apply clear semantic traffic-light colors strictly to live status states (on time green, delayed amber, urgent red).
- Respect safe-area insets, add generous bottom-sheet detents, and keep primary controls inside the thumb arc.`,
    tags: ['ios', 'travel', 'telemetry', 'live-activity', 'dark-mode'],
  },

  // --- Design Systems (4) ---
  {
    id: 'base-ui',
    name: 'Base UI',
    domain: 'base-ui.com',
    url: 'https://base-ui.com/',
    category: 'design-systems',
    summary: 'Unstyled accessible React primitives presented with calm editorial clarity and sharp interactive demos.',
    whatToStudy: [
      'Documentation anatomy that puts clean interactive specimens ahead of dense API walls.',
      'Accessible keyboard roving, focus trapping, and origin-aware floating positioning.',
    ],
    notablePatterns: ['origin-aware-popover', 'roving-tabindex', 'amazon-safe-triangle', 'css-anchor-flip-popover'],
    palette: { bg: '#FFFFFF', surface: '#F4F4F5', accent: '#18181B', ink: '#18181B' },
    stylePrompt: `Create accessible component documentation with serene technical balance (original brand and content):
- Pair a clean sticky left tree sidebar with crisp unboxed live component previews and collapsible code tabs.
- Enforce full ARIA semantics, roving tabindex, safe-triangle submenus, and Escape focus restoration on every interactive demo.
- Use quiet neutral monochrome styling so component states (hover, focus, disabled) remain unmistakable.`,
    tags: ['headless', 'primitives', 'a11y', 'docs', 'react'],
  },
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
    notablePatterns: ['oklch-vs-rgb-gradient', 'focus-visible-polish', 'dropdown-menus', 'scroll-lock-no-shift'],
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
    notablePatterns: ['adaptive-nav-breakpoints', 'scroll-shadow-sticky-header', 'css-scroll-timeline-progress', 'mobile-16px-no-zoom-input'],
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
    notablePatterns: ['figma-number-scrubber', 'desktop-marquee-selection', 'undo-redo-history-stack', 'inactive-window-dimming'],
    palette: { bg: '#FFFFFF', surface: '#F5F5F5', accent: '#0D99FF', ink: '#1E1E1E' },
    stylePrompt: `Craft a direct-manipulation design or canvas inspector interface (original brand and content):
- Pair a crisp neutral inspector rail (11-12px tight tabular labels, numeric scrubbers on drag) with a calm infinite-feeling canvas stage.
- Support box marquee selection, crisp selection handles using one clear electric blue accent, and keyboard Undo/Redo stacks.
- Keep toolbars compact, aligned optically, and uncluttered at every zoom level.`,
    tags: ['design-tool', 'desktop', 'canvas', 'inspector', 'direct-manipulation'],
  },
];
