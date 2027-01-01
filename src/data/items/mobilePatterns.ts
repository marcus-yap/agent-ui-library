import type { CatalogItem } from '../../types/catalog';

const SRC_RUBBER = {
  creator: '@charles.unemployed',
  label: 'iPhone Rubber-Banding Origin',
  url: 'https://www.tiktok.com/@charles.unemployed/video/7724747879520275719',
};
const SRC_PTR = {
  creator: '@charles.unemployed',
  label: 'Pull-to-Refresh Origin',
  url: 'https://www.tiktok.com/@charles.unemployed/video/7723282413975031061',
};

export const MOBILE_PATTERN_ITEMS: CatalogItem[] = [
  {
    id: 'ios-rubber-band-overscroll',
    title: 'iOS rubber-band overscroll',
    category: 'mobile-patterns',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Dragging past the end of a list stretches smoothly with damped resistance and springs back on release.',
    whenToUse: 'Mobile lists, bottom sheets, carousels, and bounded drag gestures.',
    prompt: 'Add iOS-style rubber-band overscroll resistance when dragging past list bounds: move content by 0.5x pointer distance with logarithmic damping, then spring back cleanly over 320ms cubic-bezier(0.22, 1, 0.36, 1) on release.',
    timingSpec: '0.5× damping drag · 320ms spring return',
    interactionHint: 'Pull list · compare Stop',
    dos: [
      'Signal scroll limits immediately (Jakob Nielsen heuristic #1: visibility of system status).',
      'Clamp maximum overscroll so headers never detach wildly.',
    ],
    donts: [
      'Do not stop hard at boundary with zero visual feedback on touch lists.',
      'Do not apply rubber-banding on desktop spreadsheets where precision matters.',
    ],
    codeSnippet: `const damped = Math.sign(over) * Math.min(64, Math.log1p(Math.abs(over) * 0.08) * 34);
list.style.transform = \`translateY(\${damped}px)\`;`,
    swiftUiSnippet: `ScrollView {
  LazyVStack(spacing: 12) {
    ForEach(items) { item in ItemRow(item: item) }
  }
}
.scrollBounceBehavior(.always, axes: .vertical)`,
    tags: ['ios', 'scroll', 'overscroll', 'physics', 'mobile'],
    source: SRC_RUBBER,
  },
  {
    id: 'pull-to-refresh-spring',
    title: 'Pull-to-refresh spring',
    category: 'mobile-patterns',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Pulling a feed down past the threshold fills a progress ring, refreshes items, and springs cleanly back.',
    whenToUse: 'Mobile inboxes, social feeds, weather apps, and live status lists.',
    prompt: 'Implement pull-to-refresh: track downward drag at scrollTop === 0 with 0.5x resistance, rotate/fill a circular arc toward 52px threshold, show a spinner while refreshing, then collapse smoothly.',
    timingSpec: '52px trigger threshold · 280ms settle',
    interactionHint: 'Pull down · compare Instant',
    dos: [
      'Pair threshold crossing with a crisp visual tick (and haptic impact on native iOS/Android).',
      'Keep a quiet Refresh button or auto-refresh fallback for desktop/keyboard users.',
    ],
    donts: [
      'Do not trigger refresh from accidental 12px micro-swipes.',
      'Do not wipe existing rows while refreshing; update them in place.',
    ],
    codeSnippet: `const progress = Math.min(1, Math.max(0, pull / 52));
arc.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - progress));`,
    swiftUiSnippet: `List(items) { item in
  ItemRow(item: item)
}
.refreshable {
  await store.reload()
}
.sensoryFeedback(.impact(weight: .light), trigger: store.lastRefreshedAt)`,
    tags: ['ios', 'android', 'refresh', 'gesture', 'mobile'],
    source: SRC_PTR,
  },
  {
    id: 'dynamic-island-morph',
    title: 'Dynamic Island morph',
    category: 'mobile-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'A compact capsule expands and contracts between live activity states with spring overshoot.',
    whenToUse: 'Persistent live status pills for timers, uploads, calls, media playback, or deliveries.',
    prompt: 'Build a Dynamic Island-style live status capsule that smoothly morphs width, height, and border-radius between Idle, Timer, Music, and Delivery states using cubic-bezier(0.34, 1.32, 0.64, 1).',
    timingSpec: '340ms · cubic-bezier(0.34, 1.32, 0.64, 1)',
    interactionHint: 'Click state pills',
    dos: [
      'Fade inner content slightly faster than outer capsule resize so text never clips.',
      'Keep the capsule high-contrast and scannable in under one second.',
    ],
    donts: [
      'Do not bounce width violently above 1.1x overshoot.',
      'Do not hide critical error dialogs exclusively inside a tiny pill.',
    ],
    codeSnippet: `.island {
  transition: width 340ms cubic-bezier(0.34, 1.32, 0.64, 1),
              height 340ms cubic-bezier(0.34, 1.32, 0.64, 1),
              border-radius 280ms ease;
}
@media (prefers-reduced-motion: reduce) {
  .island { transition-duration: 0.01ms; }
}`,
    swiftUiSnippet: `struct StatusIsland: View {
  let expanded: Bool
  @Environment(\\.accessibilityReduceMotion) private var reduceMotion

  var body: some View {
    Capsule()
      .fill(.black)
      .frame(width: expanded ? 220 : 96, height: expanded ? 52 : 28)
      .overlay {
        if expanded {
          Label("3 min away", systemImage: "box.truck.fill")
            .font(.caption.weight(.semibold)).foregroundStyle(.green)
        }
      }
      .animation(
        reduceMotion ? .easeOut(duration: 0.14) : .spring(response: 0.34, dampingFraction: 0.72),
        value: expanded
      )
  }
}`,
    tags: ['ios', 'morph', 'capsule', 'live-activity', 'mobile'],
  },
  {
    id: 'swipe-row-actions',
    title: 'Swipe-to-reveal list actions',
    category: 'mobile-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Dragging a list row left reveals quick Archive and Delete buttons without opening a submenu.',
    whenToUse: 'Mobile mail inboxes, task lists, message threads, and notification drawers.',
    prompt: 'Build a swipe-to-reveal row: drag horizontally left with pointer capture to snap open at -116px exposing Archive and Delete buttons, or release past -170px to archive immediately.',
    timingSpec: 'Drag: 0ms · Snap: 220ms cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Drag row left',
    dos: [
      'Provide a clear Undo toast after any swipe-committed destructive action.',
      'Keep buttons large enough for thumb taps (at least 56px wide).',
    ],
    donts: [
      'Do not make swipe the only way to delete or archive (always offer menu/keyboard parity).',
      'Do not trigger swipe when the user is scrolling vertically.',
    ],
    codeSnippet: `.swipe-row {
  touch-action: pan-y;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
function onPointerUp(dx: number) {
  if (dx < -170) archiveItem();
  else setOffset(dx < -58 ? -116 : 0);
}
@media (prefers-reduced-motion: reduce) {
  .swipe-row { transition-duration: 0.01ms; }
}`,
    swiftUiSnippet: `List(messages) { msg in
  MessageRow(message: msg)
    .swipeActions(edge: .trailing, allowsFullSwipe: true) {
      Button(role: .destructive) { delete(msg) } label: {
        Label("Delete", systemImage: "trash")
      }
      Button { archive(msg) } label: {
        Label("Archive", systemImage: "archivebox")
      }
      .tint(.blue)
    }
}`,
    tags: ['ios', 'android', 'swipe', 'inbox', 'mobile'],
  },
  {
    id: 'floating-tab-bar',
    title: 'Floating mobile tab bar',
    category: 'mobile-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'A pill-shaped bottom tab bar tucks downward on scroll down and returns on scroll up.',
    whenToUse: 'Content-heavy mobile apps where vertical reading space matters.',
    prompt: 'Create a floating bottom tab bar with a shared sliding active capsule that translates down smoothly when scrolling down and slides back up on upward scroll or near top.',
    timingSpec: '240ms · cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Scroll inside phone',
    dos: [
      'Respect env(safe-area-inset-bottom) when positioning floating bars.',
      'Show at most 4 top-level destinations with short labels or clear icons.',
    ],
    donts: [
      'Do not hide the tab bar permanently after scrolling; bring it back on any upward flick.',
      'Do not place dense secondary controls inside the floating pill.',
    ],
    codeSnippet: `.tab-bar {
  position: fixed;
  left: 50%;
  bottom: max(12px, env(safe-area-inset-bottom));
  transform: translate(-50%, 0);
  backdrop-filter: blur(20px) saturate(180%);
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease;
}
.tab-bar[data-hidden="true"] { transform: translate(-50%, 140%); opacity: 0; }
@media (prefers-reduced-transparency: reduce) { .tab-bar { backdrop-filter: none; background: var(--surface); } }
@media (prefers-reduced-motion: reduce) { .tab-bar { transition: opacity 120ms ease; } }`,
    tags: ['ios', 'android', 'navigation', 'tab-bar', 'mobile'],
  },
  {
    id: 'bottom-sheet-detents',
    title: 'Multi-detent bottom sheet',
    category: 'mobile-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'A draggable mobile sheet snaps cleanly to Peek (25%), Half (55%), and Full (90%) height stops.',
    whenToUse: 'Maps, filters, music players, and secondary editors on mobile viewports.',
    prompt: 'Implement a multi-detent bottom sheet with snap stops at 26%, 56%, and 90% container height. Track vertical drag smoothly and snap to the nearest detent on release.',
    timingSpec: '260ms · cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Click stop or drag bar',
    dos: [
      'Match native iOS presentationDetents behavior for familiar thumb navigation.',
      'Keep the top grabber bar clearly visible with generous touch padding.',
    ],
    donts: [
      'Do not nest scrollable lists awkwardly inside non-locked sheet heights.',
      'Do not trap focus outside the full detent sheet.',
    ],
    codeSnippet: `const DETENTS = [26, 56, 90];
const nearest = DETENTS.reduce((a, b) => Math.abs(b - pct) < Math.abs(a - pct) ? b : a);`,
    swiftUiSnippet: `.sheet(isPresented: $showFilters) {
  FilterSheetView()
    .presentationDetents([.fraction(0.26), .medium, .large])
    .presentationDragIndicator(.visible)
    .presentationCornerRadius(24)
}`,
    tags: ['ios', 'sheet', 'detents', 'vaul', 'mobile'],
  },
  {
    id: 'long-press-context-peek',
    title: 'Long-press context peek',
    category: 'mobile-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Holding a tile blurs the background gently, scales the preview up, and reveals a floating menu.',
    whenToUse: 'Mobile photo grids, chat messages, and bookmark tiles.',
    prompt: 'Add a long-press context peek: after holding 320ms, apply subtle backdrop blur, elevate the focused card with scale(1.04), and animate a compact action menu below it.',
    timingSpec: '320ms hold trigger · 200ms ease-out peek',
    interactionHint: 'Hold card or tap Peek',
    dos: [
      'Add a subtle tap/button alternative for desktop and keyboard users.',
      'Dismiss cleanly on backdrop tap or Escape.',
    ],
    donts: [
      'Do not trigger accidental peeks during quick scrolling.',
      'Do not exceed 800ms hold duration or users assume it is broken.',
    ],
    codeSnippet: `let timer: number | undefined;
let startPos = { x: 0, y: 0 };
function onDown(e: React.PointerEvent) {
  startPos = { x: e.clientX, y: e.clientY };
  timer = window.setTimeout(() => setPeeking(true), 320);
}
function onMove(e: React.PointerEvent) {
  if (Math.hypot(e.clientX - startPos.x, e.clientY - startPos.y) > 8) clearTimeout(timer);
}
function onUp() { clearTimeout(timer); }
/* Always include a visible aria-haspopup="menu" button alternative */`,
    tags: ['ios', 'context-menu', 'long-press', 'peek', 'mobile'],
  },
  {
    id: 'thumb-zone-ergonomics',
    title: 'Thumb-zone ergonomics',
    category: 'mobile-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Places primary actions inside the natural bottom thumb arc instead of hard-to-reach top corners.',
    whenToUse: 'One-handed mobile apps, checkout bars, and quick-capture tools.',
    prompt: 'Design primary mobile actions inside the natural lower thumb zone (bottom 40% of screen), leaving destructive or rare actions higher up.',
    timingSpec: 'Ergonomic reachability layout',
    interactionHint: 'Toggle Good vs Poor zone',
    dos: [
      'Check one-handed reach on 6.1"–6.9" screens during mobile QA.',
      'Leave at least 16px breathing room from screen edges.',
    ],
    donts: [
      'Do not put the primary Save/Next button in the top-left corner on mobile.',
      'Do not crowd destructive Delete right beside the primary CTA.',
    ],
    codeSnippet: `/* Keep primary action pinned in bottom safe zone on mobile */
.mobile-cta { position: fixed; bottom: max(16px, env(safe-area-inset-bottom)); inset-x: 16px; }`,
    tags: ['mobile', 'ergonomics', 'thumb', 'layout'],
  },
  {
    id: 'material-ripple-feedback',
    title: 'Material 3 origin ripple',
    category: 'mobile-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'A translucent circle expands directly from the exact tap point to confirm touch input.',
    whenToUse: 'Android-inspired buttons, list tiles, and surface cards needing instant spatial confirmation.',
    prompt: 'Add a Material-style origin ripple on pointerdown: spawn a rounded-full span at exact local (x, y) coordinates and animate transform scale(0 -> 3.6) with opacity fade over 480ms.',
    timingSpec: '480ms · cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Click anywhere on card',
    dos: [
      'Use overflow: hidden on the clipped surface container.',
      'Clean up finished ripple elements automatically after animation ends.',
    ],
    donts: [
      'Do not keep ripple opacity overly dark or muddy.',
      'Do not fire ripples simultaneously with aggressive bounce scales.',
    ],
    codeSnippet: `const x = e.clientX - rect.left;
const y = e.clientY - rect.top;
// Animate circle from (x, y) via scale(0 -> 3.6) and fade out`,
    tags: ['android', 'material', 'ripple', 'touch', 'mobile'],
  },
  {
    id: 'fab-speed-dial',
    title: 'FAB morphing speed dial',
    category: 'mobile-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Tapping the floating + button rotates it 45° into × while fanning out labeled quick actions.',
    whenToUse: 'Mobile creation flows with 2–4 distinct create actions (Note, Task, Photo).',
    prompt: 'Build a Material 3 FAB speed dial: rotate the circular + trigger 45deg to × and stagger 3 labeled mini-actions upward with 40ms delay each.',
    timingSpec: '220ms · 40ms stagger per action',
    interactionHint: 'Tap + button',
    dos: [
      'Limit speed dial items to 3–4 clear actions.',
      'Keep action labels legible beside each mini icon.',
    ],
    donts: [
      'Do not hide the sole core action behind a speed dial if one tap suffices.',
      'Do not cover critical table rows without a scroll spacer.',
    ],
    codeSnippet: `.fab-icon { transform: rotate(open ? '45deg' : '0deg'); transition: transform 200ms ease-out; }
.dial-item { transition-delay: calc(var(--i) * 40ms); }`,
    tags: ['android', 'material', 'fab', 'menu', 'mobile'],
  },
  {
    id: 'double-tap-zoom-media',
    title: 'Double-tap coordinate zoom',
    category: 'mobile-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Double-tapping any spot on a photo zooms 2× anchored directly to those coordinates.',
    whenToUse: 'Image lightboxes, maps, product galleries, and document previews.',
    prompt: 'Implement double-tap zoom anchored at the tap point: set transform-origin to exact percentage (px%, py%) and toggle scale(1 -> 2) with 280ms cubic-bezier(0.22, 1, 0.36, 1).',
    timingSpec: '280ms · cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Double-click photo',
    dos: [
      'Anchor zoom to the tapped coordinates so the subject stays under the user finger.',
      'Always allow double-tap or Escape to return to 1× fit.',
    ],
    donts: [
      'Do not always zoom into dead center when the user tapped a corner detail.',
      'Do not skip pinch-to-zoom compatibility on real mobile devices.',
    ],
    codeSnippet: `const ox = ((e.clientX - rect.left) / rect.width) * 100;
const oy = ((e.clientY - rect.top) / rect.height) * 100;
img.style.transformOrigin = \`\${ox}% \${oy}%\`;`,
    tags: ['mobile', 'media', 'zoom', 'gesture'],
  },
  {
    id: 'haptic-tick-wheel-picker',
    title: 'Scroll-snap wheel picker',
    category: 'mobile-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'A vertical drum selector snaps cleanly to discrete options with scale falloff around center.',
    whenToUse: 'Time pickers, alarm intervals, tip amounts, and compact mobile numeric inputs.',
    prompt: 'Create a CSS scroll-snap wheel picker using scroll-snap-type: y mandatory, top/bottom gradient fade mask, centered highlight band, and scale/opacity falloff by distance from center.',
    timingSpec: 'Native scroll-snap + subtle haptic tick',
    interactionHint: 'Scroll or click · toggle tick',
    dos: [
      'Show the active center band clearly with subtle tint or hairline bounds.',
      'Pair native scroll changes with navigator.vibrate?.(5) only when supported and subtle.',
    ],
    donts: [
      'Do not force wheel pickers for long 200-country lists; use a searchable list.',
      'Do not disable keyboard or arrow selection fallback.',
    ],
    codeSnippet: `.wheel { overflow-y: auto; scroll-snap-type: y mandatory; }
.wheel-item { scroll-snap-align: center; height: 32px; }`,
    swiftUiSnippet: `Picker("Reminder", selection: $minutes) {
  ForEach([5, 10, 15, 20, 30, 45, 60], id: \\.self) { min in
    Text("\\(min) min").tag(min)
  }
}
.pickerStyle(.wheel)
.sensoryFeedback(.selection, trigger: minutes)`,
    tags: ['ios', 'picker', 'scroll-snap', 'mobile'],
  },
  {
    id: 'biometric-auth-sheet',
    title: 'Passkey / biometric sheet',
    category: 'mobile-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'An authentication prompt transitions smoothly from idle icon → pulse scan ring → green verified check.',
    whenToUse: 'Face ID / Touch ID / Passkey confirmations and high-trust checkout approvals.',
    prompt: 'Animate a biometric passkey confirmation sheet through 3 calm states: Ready, Scanning (concentric pulse ring), and Verified (solid emerald ring with drawn checkmark).',
    timingSpec: 'Pulse: 1s · Verified morph: 260ms ease-out',
    interactionHint: 'Click Verify',
    dos: [
      'Always display a visible fallback link (Use passcode / password).',
      'Finish immediately once WebAuthn resolves rather than adding fake wait time.',
    ],
    donts: [
      'Do not block auth with theatrical multi-second spinning animations.',
      'Do not shake aggressively on cancel; simply reset calmly.',
    ],
    codeSnippet: `type AuthState = 'idle' | 'scanning' | 'verified' | 'failed';
async function verifyPasskey() {
  setState('scanning');
  try {
    const cred = await navigator.credentials.get({ publicKey: options });
    setState(cred ? 'verified' : 'failed');
  } catch {
    setState('failed');
  }
}
<p role="status" aria-live="polite">
  {state === 'scanning' ? 'Waiting for passkey…' : state === 'verified' ? 'Verified' : ''}
</p>`,
    swiftUiSnippet: `import LocalAuthentication

func authenticate() async -> Bool {
  let ctx = LAContext()
  var error: NSError?
  guard ctx.canEvaluatePolicy(.deviceOwnerAuthentication, error: &error) else { return false }
  return (try? await ctx.evaluatePolicy(
    .deviceOwnerAuthentication,
    localizedReason: "Confirm this action"
  )) ?? false
}`,
    tags: ['mobile', 'auth', 'passkey', 'biometric', 'ios'],
  },
  {
    id: 'mobile-snackbar-vs-banner',
    title: 'Snackbar vs. top banner',
    category: 'mobile-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Places reversible action feedback in a bottom snackbar while reserving top banners for incoming alerts.',
    whenToUse: 'Mobile notifications where users need to act with their thumb or glance while reading.',
    prompt: 'Use bottom snackbars (above the tab bar and safe area) for action confirmations with Undo/Retry, and top banners (clearing the status bar) only for incoming system/chat alerts.',
    timingSpec: 'Enter: 220ms ease-out · Exit: 130ms ease-in',
    interactionHint: 'Trigger Bottom or Top',
    dos: [
      'Keep snackbar copy to 1 concise line plus optional 1-word action.',
      'Offset bottom snackbars cleanly above floating tab bars.',
    ],
    donts: [
      'Do not cover the primary bottom action button permanently.',
      'Do not put a 3-sentence essay inside a mobile toast.',
    ],
    codeSnippet: `.snackbar { bottom: calc(56px + env(safe-area-inset-bottom)); }
.banner   { top: max(12px, env(safe-area-inset-top)); }`,
    tags: ['mobile', 'android', 'ios', 'toast', 'notification'],
  },
  {
    id: 'liquid-glass-control-layer',
    title: 'Apple Liquid Glass control layer',
    category: 'mobile-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Places frosted Liquid Glass strictly on floating navigation chrome above solid content cards, with a Reduce Transparency toggle.',
    whenToUse: 'iOS 26-inspired floating tab bars, toolbars, search islands, and sheet headers.',
    prompt: 'Apply translucent backdrop-blur glass strictly to floating navigation controls (tab bar, toolbar, search pill). Keep scrolling content cards solid and honor prefers-reduced-transparency with opaque fills.',
    timingSpec: 'backdrop-filter: blur(20px) + opaque fallback',
    interactionHint: 'Toggle Reduce Transparency',
    dos: [
      'Use crisp translucent rim lighting on top of the blur layer.',
      'Fall back to solid opaque surfaces when Reduce Transparency is active.',
    ],
    donts: [
      'Do not turn every content list row into translucent frosted glass.',
      'Do not stack glass pills over glass drawers over glass cards.',
    ],
    codeSnippet: `.nav-glass { backdrop-filter: blur(20px); background: rgba(255,255,255,0.68); }
@media (prefers-reduced-transparency: reduce) {
  .nav-glass { backdrop-filter: none; background: #ffffff; }
}`,
    swiftUiSnippet: `TabView {
  FeedView().tabItem { Label("Home", systemImage: "house") }
  SearchView().tabItem { Label("Search", systemImage: "magnifyingglass") }
  ProfileView().tabItem { Label("You", systemImage: "person") }
}
.tabBarMinimizeBehavior(.onScrollDown)
/* iOS 26: keep glass strictly on floating bar chrome via .glassEffect() */`,
    tags: ['ios', 'apple', 'hig', 'liquid-glass', 'mobile'],
  },
  {
    id: 'adaptive-nav-breakpoints',
    title: 'M3 adaptive navigation scaffold',
    category: 'mobile-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Switches navigation chrome smoothly across Material 3 Window Size Classes: Bottom bar (<600dp), Rail (600–839dp), and Drawer (≥840dp).',
    whenToUse: 'Responsive web apps, Flutter/Compose builds, tablets, and foldables.',
    prompt: 'Adapt app navigation using Material 3 Window Size Classes: Compact (<600dp) bottom navigation bar, Medium (600–839dp) slim navigation rail, Expanded (>=840dp) permanent side drawer.',
    timingSpec: '600dp & 840dp breakpoints',
    interactionHint: 'Click Compact / Medium / Expanded',
    dos: [
      'Preserve the active route and scroll position when crossing breakpoints.',
      'Keep top-level destinations consistent (3–5 core routes).',
    ],
    donts: [
      'Do not stretch a 4-icon bottom bar across a 1440px desktop monitor.',
      'Do not squeeze a fixed 240px sidebar onto a 390px phone.',
    ],
    codeSnippet: `/* Material 3 Window Size Classes */
.app-shell { display: grid; grid-template-rows: 1fr auto; }
.nav-rail, .nav-drawer { display: none; }
@media (min-width: 600px) {
  .app-shell { grid-template-columns: 72px 1fr; grid-template-rows: 1fr; }
  .nav-bottom { display: none; }
  .nav-rail { display: flex; }
}
@media (min-width: 840px) {
  .app-shell { grid-template-columns: 240px 1fr; }
  .nav-rail { display: none; }
  .nav-drawer { display: flex; }
}`,
    tags: ['android', 'material', 'm3', 'responsive', 'mobile', 'navigation'],
  },
  {
    id: 'apple-large-title-collapse',
    title: 'iOS / macOS large-title collapse',
    category: 'mobile-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Collapses a bold left-aligned large title into a centered compact frosted top navigation bar as the user scrolls the list.',
    whenToUse: 'Mobile lists, settings sheets, inbox feeds, and macOS/iOS-inspired web apps.',
    prompt: 'Implement an iOS large-title collapsing header: keep a compact 40px sticky frosted top bar whose centered title starts at opacity 0; as scrollTop passes 0..56px, smoothly fade/scale the inline large left title out and crossfade the centered compact title and hairline border in.',
    timingSpec: 'Scroll-linked 0 → 56px collapse',
    interactionHint: 'Scroll inside phone frame',
    dos: [
      'Crossfade cleanly over 40–60px so there is never an abrupt snap or double title flash.',
      'Apply backdrop blur strictly to the compact header bar once content scrolls under it.',
    ],
    donts: [
      'Do not leave two full-opacity identical titles stacked simultaneously.',
      'Do not keep huge 34px titles pinned eating vertical phone space.',
    ],
    codeSnippet: `const p = Math.min(1, scrollTop / 52);
largeTitle.style.opacity = String(1 - p);
navTitle.style.opacity = String(p);
navBar.style.borderBottomColor = \`rgba(0,0,0,\${p * 0.08})\`;`,
    swiftUiSnippet: `NavigationStack {
  List(items) { item in
    ItemRow(item: item)
  }
  .navigationTitle("Inbox")
  .navigationBarTitleDisplayMode(.large)
}`,
    tags: ['apple', 'ios', 'macos', 'header', 'scroll', 'large-title', 'mobile'],
  },
];
