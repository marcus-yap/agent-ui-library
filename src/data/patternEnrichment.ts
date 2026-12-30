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
  const tags = new Set(item.tags);
  const set = new Set<UseCaseId>(CATEGORY_DEFAULTS[item.category].useCases);
  if (tags.has('ai') || tags.has('stream') || tags.has('ste100')) set.add('ai-app');
  if (tags.has('forms') || tags.has('payments') || tags.has('otp') || tags.has('validation') || tags.has('auth')) set.add('forms-checkout');
  if (tags.has('landing') || tags.has('hero') || tags.has('cta') || tags.has('marquee') || tags.has('showcase')) set.add('landing-page');
  if (tags.has('mobile') || tags.has('ios') || tags.has('android')) set.add('mobile-app');
  if (tags.has('desktop') || tags.has('macos') || tags.has('ide') || tags.has('figma') || tags.has('raycast')) set.add('desktop-tool');
  if (tags.has('slop') || tags.has('anti-pattern')) set.add('design-audit');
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
