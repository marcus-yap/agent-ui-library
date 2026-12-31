import type { CatalogItem, PatternEnrichment, Platform, UseCaseId } from '../types/catalog';

const CATEGORY_DEFAULTS: Record<
  CatalogItem['category'],
  Omit<PatternEnrichment, 'verbosePrompt'>
> = {
  'micro-interactions': {
    platforms: ['web', 'mobile', 'desktop'],
    useCases: ['landing-page', 'saas-dashboard', 'mobile-app', 'desktop-tool'],
    whyItWorks:
      'Small tactile responses confirm user input in under 200ms without adding cognitive load. Mapping control physics to real-world inertia helps users trust that an action registered before any network response arrives.',
    implementationGuide:
      'Web: Animate transform and opacity via CSS transitions or keyframes; keep hit bounds fixed. iOS/SwiftUI: Match with `.spring(response: 0.28, dampingFraction: 0.72)` and light `.impactFeedbackGenerator`. Android/Compose: Use `animateFloatAsState` with `Spring.DampingRatioMediumBouncy`.',
    accessibilityNotes:
      'Ensure keyboard activation (Enter/Space) triggers the same state change, expose `aria-pressed` or `aria-checked`, and suppress overshoot/bounce under `@media (prefers-reduced-motion: reduce)`.',
    realWorldExamples: ['Apple iOS Settings', 'Linear', 'Stripe Dashboard', 'Raycast'],
  },
  'spatial-motion': {
    platforms: ['web', 'desktop'],
    useCases: ['landing-page', 'saas-dashboard', 'ai-app'],
    whyItWorks:
      'Continuous spatial motion preserves object permanence across state changes. Instead of forcing the eye to re-scan a teleported screen, movement explains where elements came from and where they go next.',
    implementationGuide:
      'Web: Strictly animate compositor properties (`transform`, `opacity`, `clip-path`). Avoid animating `width`, `height`, `top`, or `left` directly — use FLIP, CSS grid rows, or View Transitions. Mobile/Desktop: Pair with native gesture velocity where applicable.',
    accessibilityNotes:
      'Never trap focus mid-transition, allow immediate interruption on rapid clicks, and replace large translations with fast 120–150ms opacity crossfades under `prefers-reduced-motion: reduce`.',
    realWorldExamples: ['Vercel', 'Apple macOS', 'Framer', 'Emil Kowalski / animations.dev'],
  },
  'loading-feedback': {
    platforms: ['web', 'mobile', 'desktop'],
    useCases: ['saas-dashboard', 'ai-app', 'mobile-app', 'forms-checkout'],
    whyItWorks:
      'Perceived speed matters more than raw server time. Immediate feedback, stable placeholder geometry, and optimistic state updates remove uncertainty and prevent double-clicks caused by dead interfaces.',
    implementationGuide:
      'Web: Keep skeleton geometry matched to loaded DOM to maintain zero CLS. Wrap async writes in try/catch rollback (`useOptimistic` in React 19 or TanStack Query). Mobile: Match loading transitions with subtle opacity crossfades rather than jarring full-screen spinners.',
    accessibilityNotes:
      'Announce state changes concisely using `role="status"` or `aria-live="polite"`. Never auto-dismiss error states requiring user action, and include plain-text status labels alongside animated dots.',
    realWorldExamples: ['Gmail', 'Vercel Dashboard', 'Linear', 'Wolt / BlurHash'],
  },
  'navigation-ergonomics': {
    platforms: ['web', 'desktop'],
    useCases: ['saas-dashboard', 'desktop-tool', 'ai-app'],
    whyItWorks:
      'Predictable navigation ergonomics lower Fitts’s Law aiming cost and eliminate friction for both keyboard power users and touch users. Small geometric details (safe triangles, hit slop, stable gutters) remove invisible annoyance.',
    implementationGuide:
      'Web: Use native `<button>`/`<kbd>` elements, `scrollbar-gutter: stable`, and `:focus-visible`. Desktop: Map `⌘K`/`Ctrl+K` cleanly and guard single-key shortcuts while inputs are focused. Mobile: Expand hit targets to `>= 44×44pt` (iOS) / `48×48dp` (Android).',
    accessibilityNotes:
      'Support full keyboard traversal (Tab, Arrow keys, Escape), restore focus to the triggering element after closing menus or palettes, and keep focus rings at `>= 3:1` contrast.',
    realWorldExamples: ['Linear', 'Superhuman', 'Amazon Mega-Menu', 'Raycast'],
  },
  'typography-forms': {
    platforms: ['web', 'mobile', 'desktop'],
    useCases: ['forms-checkout', 'saas-dashboard', 'landing-page', 'ai-app'],
    whyItWorks:
      'Refined typography and forgiving form behavior communicate reliability subconsciously. Preventing digit jitter, awkward orphan wraps, double charges, and premature errors removes friction right where users commit.',
    implementationGuide:
      'Web: Use `font-variant-numeric: tabular-nums`, `text-wrap: balance` (headings), `text-wrap: pretty` (body), and `inputMode`/`autoComplete` HTML hints. Backend/Forms: Pair checkout submits with a stable `Idempotency-Key` UUID per attempt.',
    accessibilityNotes:
      'Attach explicit `<label>` elements, announce form validation errors with `aria-describedby` + `aria-invalid`, maintain `>= 4.5:1` text contrast, and keep line lengths around 55–70 characters.',
    realWorldExamples: ['Stripe Checkout', 'Apple Typography', 'Notion', 'Mercury Bank'],
  },
  'mobile-patterns': {
    platforms: ['mobile'],
    useCases: ['mobile-app', 'forms-checkout'],
    whyItWorks:
      'Mobile interfaces succeed when they honor finger reach, touch momentum, and physical resistance. Direct manipulation gestures give immediate spatial confirmation that small screen controls are alive and reversible.',
    implementationGuide:
      'Web/PWA: Use `touch-action`, Pointer Capture (`setPointerCapture`), `env(safe-area-inset-*)`, and `scroll-snap-type`. Native iOS (SwiftUI): `.presentationDetents`, `.refreshable`, `UISelectionFeedbackGenerator`. Native Android (Compose): Material 3 ripple, `PredictiveBackHandler`, `ModalBottomSheet`.',
    accessibilityNotes:
      'Never rely solely on hidden swipe/long-press gestures — always provide an explicit tap button or menu alternative. Maintain `44×44pt` (iOS) / `48×48dp` (Android) targets and respect safe-area insets.',
    realWorldExamples: ['Apple iOS', 'Google Material 3', 'Things 3', 'Spotify Mobile'],
  },
  'desktop-patterns': {
    platforms: ['desktop', 'web'],
    useCases: ['desktop-tool', 'saas-dashboard'],
    whyItWorks:
      'Desktop power users spend hours inside dense workspaces with a mouse and keyboard. Direct-manipulation chrome (split panes, scrubbers, lasso selection, `j`/`k` lists, undo stacks) compounds speed every single minute.',
    implementationGuide:
      'Web/Electron/Tauri: Guard global shortcuts when focus is inside `<input>`/`<textarea>`, clamp floating menus inside viewport bounds, persist split-pane ratios in storage, and keep pointer-drag hit rails wider than 1px visual lines.',
    accessibilityNotes:
      'Provide keyboard equivalents for drag actions (arrow resizing, Shift+F10 context menu, `⌘Z`/`⌘⇧Z` undo/redo) and keep inactive windows visually calm without destroying text legibility.',
    realWorldExamples: ['Figma', 'VS Code', 'Linear', 'Raycast', 'macOS Finder', 'Arc'],
  },
  'anti-patterns': {
    platforms: ['web', 'mobile', 'desktop'],
    useCases: ['design-audit', 'landing-page', 'saas-dashboard', 'ai-app'],
    whyItWorks:
      'LLMs converge toward the statistical center of SaaS templates unless explicitly constrained with negative refusals. Naming and removing slop tells instantly raises perceived trust, clarity, and uniqueness.',
    implementationGuide:
      'Audit generated UI against `skills/ui-unslop/SKILL.md` before shipping. Enforce a locked `DESIGN.md` brief with explicit Banned vs. Required lists, one disciplined neutral ramp, one accent color, and ASD-STE100 copy.',
    accessibilityNotes:
      'Many AI-slop tells (low-contrast glassmorphism, noisy dithering, harsh ALL-CAPS tracking, muddy pastel alpha tints) directly harm legibility and WCAG AA contrast compliance.',
    realWorldExamples: ['Braun Design Archive', 'Linear', 'Stripe Docs', 'heydamir/unslop'],
  },
};

// Specific high-detail overrides for standout items across categories
const SPECIFIC_OVERRIDES: Record<string, Partial<PatternEnrichment>> = {
  'squash-and-stretch-toggle': {
    platforms: ['web', 'mobile'],
    whyItWorks:
      'Disney’s first animation principle gives abstract digital pills perceived mass and elasticity. Stretching along the axis of motion while compressing orthogonally preserves visual area so the switch feels physical instead of stiff.',
    realWorldExamples: ['Apple Dynamic Island / Switch demos', 'Jakub Antalik prototypes', 'Family Wallet'],
  },
  'gravity-dissolve': {
    platforms: ['web', 'mobile'],
    useCases: ['mobile-app', 'ai-app'],
    whyItWorks:
      'Sampling the rendered pixels into particles turns a destructive delete into a memorable signature moment. Because it runs in a single `<canvas>` loop, 600+ particles animate smoothly at 60fps without bloating the DOM.',
    implementationGuide:
      'Draw the target image onto an offscreen `<canvas>`, sample RGBA blocks every 4–6px via `getImageData()`, integrate `vy += gravity` per frame, fade alpha, and always cancel `requestAnimationFrame` on unmount. Always pair with Restore/Undo.',
    realWorldExamples: ['Telegram delete message dust', 'Apple Photos concepts', 'iOS app removal concepts'],
  },
  'amazon-safe-triangle': {
    platforms: ['web', 'desktop'],
    useCases: ['saas-dashboard', 'desktop-tool', 'landing-page'],
    whyItWorks:
      'Users naturally move their mouse in a straight diagonal line from a hovered category row toward items inside the open submenu. Without a triangular grace corridor, crossing adjacent rows closes the submenu mid-aim.',
    implementationGuide:
      'Use Floating UI’s `safePolygon()` helper in production React apps rather than hand-coding edge cases, or compute barycentric point-in-triangle tests from pointer exit point to submenu top-left and bottom-left corners.',
    realWorldExamples: ['Amazon Mega-Menu', 'macOS Finder Menus', 'Linear', 'Floating UI'],
  },
  'sonner-stacked-toasts': {
    platforms: ['web', 'desktop'],
    useCases: ['saas-dashboard', 'ai-app', 'forms-checkout'],
    whyItWorks:
      'Stacked toasts keep viewport noise low when multiple background jobs finish simultaneously, while fanning out smoothly on hover lets users inspect and dismiss individual alerts at their own pace.',
    realWorldExamples: ['Sonner (Emil Kowalski)', 'Vercel Dashboard', 'Linear'],
  },
  'ios-rubber-band-overscroll': {
    platforms: ['mobile'],
    whyItWorks:
      'Invented by Bas Ording for the original iPhone, logarithmic overscroll resistance (`~0.5×` travel) communicates list boundaries instantaneously without harsh dead stops or confusing error states.',
    realWorldExamples: ['Apple iOS UIKit / SwiftUI', 'Twitter/X Mobile', 'Instagram'],
  },
  'pull-to-refresh-spring': {
    platforms: ['mobile'],
    whyItWorks:
      'First popularized by Loren Brichter in Tweetie, pull-to-refresh turns an instinctive overscroll tug into an intuitive command — hiding refresh chrome when unneeded while keeping it reachable with one thumb.',
    realWorldExamples: ['Tweetie (origin)', 'Apple Mail', 'GitHub Mobile', 'Spotify'],
  },
  'dynamic-island-morph': {
    platforms: ['mobile'],
    whyItWorks:
      'Rather than interrupting users with modal banners, one persistent capsule expands smoothly to surface live timers, uploads, or deliveries while preserving context on the active screen.',
    realWorldExamples: ['Apple Dynamic Island (iOS)', 'Arc Mobile', 'Flighty'],
  },
  'figma-number-scrubber': {
    platforms: ['desktop', 'web'],
    whyItWorks:
      'Scrubbing bridges continuous exploration and exact numeric typing in one control. Designers adjust values visually at 60fps by dragging the label, hold `Shift` for `10×` jumps, and click inside to enter exact integers.',
    realWorldExamples: ['Figma', 'Blender', 'Adobe After Effects', 'Webflow'],
  },
  'raycast-action-bar': {
    platforms: ['desktop', 'web'],
    whyItWorks:
      'Separating primary selection (`Enter`) from contextual secondary actions (`⌘K`) keeps every search result row ultra-scannable while exposing dozens of power actions without clutter.',
    realWorldExamples: ['Raycast', 'Linear', 'Alfred', 'Arc Command Bar'],
  },
  'slop-bento-and-em-dash-overload': {
    platforms: ['web', 'mobile', 'desktop'],
    useCases: ['design-audit', 'landing-page'],
    whyItWorks:
      'Individually, bento grids, frosted glass, and em dashes can look refined. AI slop happens when a model piles every trendy ornament onto the same page at once, creating synthetic visual noise.',
    realWorldExamples: ['@charles.unemployed AI Slop Tells Part 3', 'heydamir/unslop'],
  },
  'slop-fake-testimonials-and-pricing-glow': {
    platforms: ['web'],
    useCases: ['design-audit', 'landing-page', 'forms-checkout'],
    whyItWorks:
      'Experienced buyers recognize placeholder names like "Sarah, Head of Growth" and glowing inflated pricing cards instantly, eroding trust before they ever read your real product value.',
    realWorldExamples: ['murphmaxxing.com/vault 10/10 Slop Signs', 'Stripe Pricing'],
  },
  'pretty-wrap-and-ste-copy': {
    platforms: ['web', 'mobile', 'desktop'],
    useCases: ['design-audit', 'ai-app', 'landing-page', 'forms-checkout'],
    whyItWorks:
      'Originally developed for aircraft maintenance manuals, ASD-STE100 forces short, active, concrete sentences so readers (including non-native speakers) act accurately on the first pass without decoding filler prose.',
    realWorldExamples: ['ASD-STE100 Aerospace Standard', 'Stripe Docs', 'GOV.UK Design System'],
  },
  'never-scale-from-zero': {
    platforms: ['web', 'mobile', 'desktop'],
    useCases: ['saas-dashboard', 'landing-page', 'desktop-tool'],
    whyItWorks:
      'Real objects keep volume and emerge subtly rather than expanding from an invisible point. Starting popovers at 0.93–0.95 with opacity matches natural visual inertia and reads crisper at 60fps.',
    realWorldExamples: ['Emil Kowalski / animations.dev', 'Radix UI / Base UI', 'Linear'],
  },
  'loading-button-width-lock': {
    platforms: ['web', 'desktop', 'mobile'],
    useCases: ['forms-checkout', 'saas-dashboard', 'ai-app'],
    whyItWorks:
      'Stacking the label and spinner in the same CSS grid cell keeps the hit box width identical during async submits, eliminating distracting sibling shifts and accidental mis-clicks.',
    realWorldExamples: ['Stripe Checkout', 'Vercel Dashboard', 'GitHub'],
  },
  'instant-subsequent-tooltips': {
    platforms: ['web', 'desktop'],
    useCases: ['desktop-tool', 'saas-dashboard'],
    whyItWorks:
      'A single warmup delay prevents accidental flashes while moving across the screen, and instant 0ms swaps across siblings let users scan unfamiliar icon toolbars rapidly.',
    realWorldExamples: ['Linear', 'Figma', 'Radix TooltipProvider', 'GitHub'],
  },
  'checkbox-no-dead-zone': {
    platforms: ['web', 'mobile', 'desktop'],
    useCases: ['forms-checkout', 'saas-dashboard', 'design-audit'],
    whyItWorks:
      'Fitts’s Law applies directly to form labels. Wrapping the checkbox, gap, and text in one <label> surface removes frustrating missed clicks in the margin between box and copy.',
    realWorldExamples: ['Vercel Web Interface Guidelines', 'Stripe Settings', 'GOV.UK Design System'],
  },
  'url-synced-filter-state': {
    platforms: ['web', 'desktop'],
    useCases: ['saas-dashboard', 'ai-app', 'desktop-tool'],
    whyItWorks:
      'Treating the URL as source of truth makes every filtered view bookmarkable, reload-safe, and shareable in Slack or GitHub issues without copying step-by-step instructions.',
    realWorldExamples: ['GitHub Issues', 'Linear Views', 'Vercel Logs', 'nuqs'],
  },
  'cmd-enter-textarea-submit': {
    platforms: ['web', 'desktop'],
    useCases: ['forms-checkout', 'ai-app', 'saas-dashboard'],
    whyItWorks:
      'Users expect Enter to break lines in multi-line editors. Reserving ⌘/Ctrl+Enter for submit prevents half-written messages while keeping keyboard-only workflows fast.',
    realWorldExamples: ['GitHub PR comments', 'Linear', 'Slack composer option', 'Notion'],
  },
  'mobile-16px-no-zoom-input': {
    platforms: ['mobile', 'web'],
    useCases: ['mobile-app', 'forms-checkout', 'design-audit'],
    whyItWorks:
      'iOS Safari automatically zooms any focused form field below 16px, breaking page framing without resetting cleanly. Using 16px on mobile fixes it while preserving pinch-zoom.',
    realWorldExamples: ['Vercel Web Interface Guidelines', 'Stripe Mobile Checkout', 'Apple WebKit'],
  },
  'dark-mode-elevation-ladder': {
    platforms: ['web', 'mobile', 'desktop'],
    useCases: ['saas-dashboard', 'desktop-tool', 'design-audit'],
    whyItWorks:
      'Drop shadows vanish on black screens. Stepping background luminance lighter by tier (#121212 → #1E1E1E → #2D2D2D → #383838) with white hairline rings restores physical depth effortlessly.',
    realWorldExamples: ['Material Dark Theme', 'Linear', 'Vercel', 'Raycast'],
  },
  'liquid-glass-control-layer': {
    platforms: ['mobile', 'desktop'],
    useCases: ['mobile-app', 'landing-page', 'desktop-tool'],
    whyItWorks:
      'Confining translucent glass to floating navigation chrome preserves instant contrast on content cards below while honoring Reduce Transparency preferences for low-vision legibility.',
    realWorldExamples: ['Apple iOS 26 HIG', 'Apple macOS Tahoe', 'Apple Music floating tab bar'],
  },
  'adaptive-nav-breakpoints': {
    platforms: ['web', 'mobile', 'desktop'],
    useCases: ['mobile-app', 'saas-dashboard', 'desktop-tool'],
    whyItWorks:
      'Material 3 Window Size Classes put primary navigation inside the thumb arc on phones, shift to a space-saving rail on tablets, and expand to a persistent drawer on desktops.',
    realWorldExamples: ['Google Material Design 3', 'Gmail Web/Android', 'Google Drive'],
  },
  'platform-dialog-button-order': {
    platforms: ['desktop'],
    useCases: ['desktop-tool', 'forms-checkout'],
    whyItWorks:
      'Respecting OS-native button muscle memory ([Cancel] [Save] on macOS vs [Save] [Cancel] on Windows) prevents accidental cancellations and makes cross-platform apps feel handcrafted.',
    realWorldExamples: ['Apple macOS HIG', 'Microsoft Fluent 2', 'VS Code', 'Figma Desktop'],
  },
  'unsaved-changes-guard': {
    platforms: ['web', 'desktop'],
    useCases: ['forms-checkout', 'desktop-tool', 'saas-dashboard'],
    whyItWorks:
      'A subtle dirty indicator plus guarded close dialog protects users from losing careful edits on accidental backdrop clicks or tab refreshes without nagging on clean forms.',
    realWorldExamples: ['Notion', 'Linear', 'GitHub', 'Vercel Project Settings'],
  },
  'alignment-line-reduction': {
    platforms: ['web', 'desktop', 'mobile'],
    useCases: ['saas-dashboard', 'desktop-tool', 'design-audit'],
    whyItWorks:
      'Scattered horizontal indents create subtle visual static even when every element looks individually neat. Snapping existing icons, text, and counters onto 3 shared rails restores calm scanning without deleting content.',
    realWorldExamples: ['Linear Sidebar', 'Raycast Settings', 'macOS System Settings'],
  },
  'depth-layered-hero-type': {
    platforms: ['web', 'desktop'],
    useCases: ['landing-page'],
    whyItWorks:
      'Sandwiching tight display lettering (-4% tracking) between background sky and foreground ridge silhouette produces editorial magazine depth using pure CSS stacking instead of heavy WebGL.',
    realWorldExamples: ['Editorial travel launches', 'Apple Watch Ultra hero', 'Swiss alpine guides'],
  },
  'concrete-proof-card': {
    platforms: ['web', 'mobile'],
    useCases: ['landing-page', 'forms-checkout'],
    whyItWorks:
      'Visitors tune out generic emoji claims ("Fast · Secure · Easy") instantly. One compact card of real tabular numbers paired with a specific CTA label builds immediate credibility.',
    realWorldExamples: ['Stripe Pricing', 'Alpine expedition booking cards', 'Flighty stats'],
  },
  'emotion-driven-captions': {
    platforms: ['web', 'mobile'],
    useCases: ['ai-app'],
    whyItWorks:
      'Flat monochrome subtitles discard vocal inflection and pacing. Scaling and weighting stressed words to mirror tone lets viewers read sarcasm, urgency, or whisper even with sound muted.',
    realWorldExamples: ['Voice AI companions', 'Modern short-form caption tools', 'Apple Live Captions'],
  },
  'slop-claude-terracotta-template': {
    platforms: ['web', 'desktop'],
    useCases: ['design-audit', 'landing-page'],
    whyItWorks:
      'Moving away from purple SaaS templates often lands in a second recognizable AI cliché: cream canvas, terracotta CTA, one italic serif word, and fake KPI charts. Sampling real photography breaks the pattern immediately.',
    realWorldExamples: ['Photo-derived editorial palettes', 'Stripe Press', 'Independent studio sites'],
  },
  'slop-autonomous-bouncing-ui': {
    platforms: ['web', 'mobile', 'desktop'],
    useCases: ['design-audit', 'landing-page'],
    whyItWorks:
      'Elements that bounce, pulse, or ping without user action compete against reading flow. Triggering fast cubic-bezier(0.22, 1, 0.36, 1) motion strictly on interaction makes products feel calm and intentional.',
    realWorldExamples: ['Linear', 'Vercel', 'Braun digital interfaces'],
  },
  'wrong-password-shake': {
    platforms: ['web', 'mobile', 'desktop'],
    whyItWorks:
      'A damped 360ms horizontal shake pairs physical rejection feedback with clear red outline and error copy so failed submissions register instantly even in peripheral vision.',
    realWorldExamples: ['macOS login screen', 'iOS Passcode lock', 'Stripe Checkout'],
  },
  'zero-shift-bold-tabs': {
    platforms: ['web', 'desktop'],
    whyItWorks:
      'Reserving the bold advance width inside the same inline-grid cell eliminates horizontal tab jumps when active labels gain weight.',
    realWorldExamples: ['Stripe Docs', 'Linear nav bars', 'GitHub tabs'],
  },
  'css-scroll-timeline-progress': {
    platforms: ['web', 'desktop'],
    whyItWorks:
      'Driving progress bars via CSS animation-timeline: scroll() executes on the compositor thread with zero JS scroll handlers or main-thread jank.',
    realWorldExamples: ['Modern editorial reading bars', 'Chrome Dev blog', 'MDN'],
  },
  'css-anchor-flip-popover': {
    platforms: ['web', 'desktop'],
    whyItWorks:
      'Declarative position-try: flip-block offloads viewport edge detection directly to the browser layout engine instead of brittle manual bounding-box math.',
    realWorldExamples: ['Native Popover API menus', 'Radix / Floating UI flip', 'Linear'],
  },
  'fluted-glass-refraction': {
    platforms: ['web', 'desktop'],
    whyItWorks:
      'Vertical refraction strips add editorial materiality over rich gradients or photography while keeping headlines cleanly unblurred on top.',
    realWorldExamples: ['Editorial covers', 'Apple material showcases', 'Studio launches'],
  },
  'ai-starter-prompt-chips': {
    platforms: ['web', 'mobile', 'desktop'],
    whyItWorks:
      'Starter chips apply recognition over recall, turning intimidating blank AI boxes into instant one-tap tasks tailored to the product domain.',
    realWorldExamples: ['Claude', 'Perplexity', 'Linear Ask', 'ChatGPT'],
  },
  'origin-aware-citation-popover': {
    platforms: ['web', 'desktop'],
    whyItWorks:
      'Anchoring citation details directly to the clicked inline badge keeps reading position intact instead of flashing a detached full-screen dialog.',
    realWorldExamples: ['Perplexity citations', 'Claude artifacts/sources', 'Wikipedia previews'],
  },
  'zero-flicker-hover-gaps': {
    platforms: ['web', 'desktop'],
    whyItWorks:
      'Bridging the dead space between stacked sidebar rows keeps hover feedback solid as users sweep vertically through menus.',
    realWorldExamples: ['Linear sidebar', 'Arc browser tabs', 'Raycast menus'],
  },
  'brushing-and-linking': {
    platforms: ['web', 'desktop'],
    whyItWorks:
      'Linking chart marks and table rows through one shared hovered ID eliminates eye ping-ponging across legends and connects overview to detail at 0ms.',
    realWorldExamples: ['Observable notebooks', 'Vercel Analytics', 'Mapbox explorers'],
  },
  'middle-truncation-filenames': {
    platforms: ['web', 'desktop'],
    whyItWorks:
      'Preserving file extensions and version suffixes (-v2.pdf) prevents visually identical truncated rows inside narrow sidebars and file pickers.',
    realWorldExamples: ['macOS Finder', 'VS Code tabs', 'GitHub PR file tree'],
  },
  'eased-scrim-gradient': {
    platforms: ['web', 'mobile', 'desktop'],
    whyItWorks:
      'A multi-stop eased alpha gradient eliminates the harsh horizontal edge seam of 2-stop fades so text legibility blends seamlessly into photography.',
    realWorldExamples: ['Apple Photos / Music', 'Airbnb cards', 'Editorial magazines'],
  },
  'oklch-vs-rgb-gradient': {
    platforms: ['web', 'mobile', 'desktop'],
    whyItWorks:
      'OKLCH interpolates along perceptual lightness and chroma arcs, keeping complementary hue transitions vivid instead of muddy gray midpoints.',
    realWorldExamples: ['CSS Color 4', 'Tailwind v4 palettes', 'Evil Martians OKLCH'],
  },
  'optical-cap-height-trim': {
    platforms: ['web', 'desktop', 'mobile'],
    whyItWorks:
      'Trimming asymmetric font leading aligns labels on true cap-height so buttons and icon pills look visually dead-center.',
    realWorldExamples: ['CSS Inline Layout L3', 'Figma optical vertical trim', 'Apple SF Pro'],
  },
  'overscroll-contain-modal': {
    platforms: ['mobile', 'web'],
    whyItWorks:
      'Stopping scroll chaining at sheet boundaries preserves page position underneath and feels native on iOS and Android browsers.',
    realWorldExamples: ['iOS bottom sheets', 'Vaul drawers', 'Linear modals'],
  },
  'dvh-mobile-viewport': {
    platforms: ['mobile', 'web'],
    whyItWorks:
      '100dvh adapts live as mobile Safari and Chrome show or collapse address bars, ensuring primary CTAs never get pushed below the fold.',
    realWorldExamples: ['Mobile web auth screens', 'Chat composers', 'Checkout flows'],
  },
  'hero-scroll-resistance-snap': {
    platforms: ['web', 'desktop', 'mobile'],
    whyItWorks:
      'Damped boundary resistance absorbs accidental micro-scrolls while making intentional transitions feel weighted and physical, like turning a heavy chapter page rather than jittering halfway past a hero.',
    implementationGuide:
      'Web: Listen to wheel and touchmove with `{ passive: false }` only at chapter boundaries (`scrollY <= 6` pushing down, or top of workspace pushing up with a ~320ms momentum guard). Clamp delta per tick, drive a compositor transform (`translateY` + `scale`), rebound after ~200ms idle, and bypass completely under `prefers-reduced-motion: reduce`.',
    accessibilityNotes:
      'Keep direct jump buttons (card links and "Scroll to explore"), never trap keyboard PageDown/Space/Arrow keys, and use instant scroll under `prefers-reduced-motion: reduce`.',
    realWorldExamples: ['Apple Product Pages', 'Agent UI Library', 'Stripe Sessions'],
  },
};

export const USE_CASE_CURATED_IDS: Record<UseCaseId, string[]> = {
  'landing-page': [
    'hero-scroll-resistance-snap',
    'depth-layered-hero-type',
    'concrete-proof-card',
    'balanced-headlines',
    'fluted-glass-refraction',
    'eased-scrim-gradient',
    'oklch-vs-rgb-gradient',
    'css-scroll-timeline-progress',
    'rounded-gradient-border-area',
    'before-after-slider',
    'progressive-blur-header',
    'marquee-edge-fade',
    'scroll-reveal',
    'sticky-frosted-nav',
    'magnetic-button',
    'rim-glow-button',
    'tilt-card',
    'cursor-spotlight',
    'concentric-border-radii',
    'hairline-translucent-borders',
    'slop-claude-terracotta-template',
    'slop-autonomous-bouncing-ui',
    'slop-fake-testimonials-and-pricing-glow',
    'slop-bento-and-em-dash-overload',
    'slop-three-column-icon-grid',
    'slop-purple-cyan-glow',
    'back-to-top-button',
    'smooth-scrolling',
  ],
  'saas-dashboard': [
    'command-menu',
    'alignment-line-reduction',
    'brushing-and-linking',
    'zero-flicker-hover-gaps',
    'zero-shift-bold-tabs',
    'middle-truncation-filenames',
    'toast-pause-on-hover',
    'css-anchor-flip-popover',
    'stale-while-revalidate',
    'skeleton-loaders',
    'optimistic-updates',
    'optimistic-error-rollback',
    'tabular-numbers',
    'url-synced-filter-state',
    'scroll-shadow-sticky-header',
    'dark-mode-elevation-ladder',
    'sonner-stacked-toasts',
    'undo-toasts',
    'pre-rendering',
    'instant-subsequent-tooltips',
    'sliding-segmented-control',
    'inline-click-to-rename',
    'actionable-empty-state',
    'delayed-spinner-threshold',
    'odometer',
    'status-bar-background-sync',
    'resizable-split-pane',
    'collapsible-sidebar-rail',
  ],
  'mobile-app': [
    'ios-rubber-band-overscroll',
    'pull-to-refresh-spring',
    'liquid-glass-control-layer',
    'overscroll-contain-modal',
    'dvh-mobile-viewport',
    'step-directional-slide',
    'dynamic-island-morph',
    'bottom-sheet-detents',
    'swipe-row-actions',
    'floating-tab-bar',
    'thumb-zone-ergonomics',
    'adaptive-nav-breakpoints',
    'mobile-16px-no-zoom-input',
    'safe-area-insets',
    'hit-slop',
    'material-ripple-feedback',
    'fab-speed-dial',
    'long-press-context-peek',
    'double-tap-zoom-media',
    'haptic-tick-wheel-picker',
    'biometric-auth-sheet',
    'mobile-snackbar-vs-banner',
    'swipe-to-dismiss-sheets',
    'predictive-back',
  ],
  'desktop-tool': [
    'resizable-split-pane',
    'figma-number-scrubber',
    'desktop-context-menu',
    'vim-master-detail-list',
    'raycast-action-bar',
    'desktop-marquee-selection',
    'platform-dialog-button-order',
    'alignment-line-reduction',
    'zero-flicker-hover-gaps',
    'middle-truncation-filenames',
    'theme-switch-no-transition-flash',
    'css-anchor-flip-popover',
    'brushing-and-linking',
    'collapsible-sidebar-rail',
    'window-file-dropzone',
    'undo-redo-history-stack',
    'inactive-window-dimming',
    'status-bar-background-sync',
    'macos-dock-magnification',
    'amazon-safe-triangle',
    'shortcut-hints',
    'traveling-tooltip',
    'instant-subsequent-tooltips',
    'roving-tabindex',
    'unsaved-changes-guard',
    'scroll-lock-no-shift',
  ],
  'ai-app': [
    'reasoning-scroll',
    'ai-starter-prompt-chips',
    'origin-aware-citation-popover',
    'blur-crossfade-icon-swap',
    'toast-pause-on-hover',
    'edge-glow',
    'dot-field-reveal',
    'dot-matrix-loaders',
    'emotion-driven-captions',
    'pretty-wrap-and-ste-copy',
    'cmd-enter-textarea-submit',
    'auto-growing-textarea',
    'animated-beam-flow',
    'text-morph',
    'optimistic-updates',
    'optimistic-error-rollback',
    'loading-button-width-lock',
    'copy-to-clipboard-morph',
    'command-menu',
    'actionable-empty-state',
    'never-scale-from-zero',
    'sonner-stacked-toasts',
  ],
  'forms-checkout': [
    'one-time-code-autofill',
    'idempotency-keys',
    'wrong-password-shake',
    'step-directional-slide',
    'optical-cap-height-trim',
    'details-fragment-deep-link',
    'blur-time-validation',
    'checkbox-no-dead-zone',
    'loading-button-width-lock',
    'mobile-16px-no-zoom-input',
    'unsaved-changes-guard',
    'cmd-enter-textarea-submit',
    'auto-growing-textarea',
    'hold-to-confirm',
    'inline-click-to-rename',
    'biometric-auth-sheet',
    'concrete-proof-card',
    'tabular-numbers',
    'active-press-scale',
    'ring-to-checkbox',
    'squash-and-stretch-toggle',
    'overshoot-toggle',
  ],
  'design-audit': [
    'slop-claude-terracotta-template',
    'slop-autonomous-bouncing-ui',
    'alignment-line-reduction',
    'oklch-vs-rgb-gradient',
    'eased-scrim-gradient',
    'zero-flicker-hover-gaps',
    'dvh-mobile-viewport',
    'overscroll-contain-modal',
    'theme-switch-no-transition-flash',
    'dark-mode-elevation-ladder',
    'never-scale-from-zero',
    'hit-slop',
    'focus-visible-polish',
    'reduced-motion-fallback',
    'scroll-lock-no-shift',
    'checkbox-no-dead-zone',
    'mobile-16px-no-zoom-input',
    'pretty-wrap-and-ste-copy',
  ],
};

function inferPlatforms(item: CatalogItem): Platform[] {
  const tags = item.tags;
  const set = new Set<Platform>(CATEGORY_DEFAULTS[item.category].platforms);
  if (tags.includes('mobile') || tags.includes('ios') || tags.includes('android') || tags.includes('touch')) {
    set.add('mobile');
  }
  if (tags.includes('desktop') || tags.includes('macos') || tags.includes('windows') || tags.includes('keyboard')) {
    set.add('desktop');
  }
  return Array.from(set);
}

function inferUseCases(item: CatalogItem): UseCaseId[] {
  const set = new Set<UseCaseId>();
  for (const [uc, ids] of Object.entries(USE_CASE_CURATED_IDS) as [UseCaseId, string[]][]) {
    if (ids.includes(item.id)) set.add(uc);
  }
  if (item.category === 'anti-patterns') set.add('design-audit');
  return Array.from(set);
}

export function enrichPattern(item: CatalogItem): CatalogItem {
  const base = CATEGORY_DEFAULTS[item.category];
  const override = SPECIFIC_OVERRIDES[item.id] ?? {};
  const platforms = override.platforms ?? inferPlatforms(item);
  const useCases = override.useCases ?? inferUseCases(item);
  const whyItWorks = override.whyItWorks ?? base.whyItWorks;
  const implementationGuide = override.implementationGuide ?? base.implementationGuide;
  const accessibilityNotes = override.accessibilityNotes ?? base.accessibilityNotes;
  const realWorldExamples = override.realWorldExamples ?? base.realWorldExamples;

  const verbosePrompt =
    override.verbosePrompt ??
    [
      `Implement "${item.title}" (${item.id}) for ${platforms.join('/')}:`,
      `- Behavior: ${item.summary}`,
      `- Use case: ${item.whenToUse}`,
      `- Timing/Spec: ${item.timingSpec}`,
      `- Exact instruction: ${item.prompt}`,
      `- Must do: ${item.dos.join(' ')}`,
      `- Avoid: ${item.donts.join(' ')}`,
      `- Accessibility: ${accessibilityNotes}`,
    ].join('\n');

  return {
    ...item,
    platforms,
    useCases,
    whyItWorks,
    implementationGuide,
    accessibilityNotes,
    realWorldExamples,
    verbosePrompt,
  };
}
