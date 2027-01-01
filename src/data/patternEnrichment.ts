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
      'Run a pre-ship anti-slop pass against the 18 visual, layout, typography, and motion clichés. Enforce a locked DESIGN.md brief with explicit Banned vs. Required lists, one disciplined neutral ramp, one accent color, and ASD-STE100 copy.',
    accessibilityNotes:
      'Many AI-slop tells (low-contrast glassmorphism, noisy dithering, harsh ALL-CAPS tracking, muddy pastel alpha tints) directly harm legibility and WCAG AA contrast compliance.',
    realWorldExamples: ['Braun Design Archive', 'Linear', 'Stripe Docs', 'heydamir/unslop'],
  },
};

// Specific high-detail overrides for standout items across categories
export const USE_CASE_CURATED_IDS: Record<UseCaseId, string[]> = {
  'landing-page': [
    'hero-scroll-resistance-snap',
    'depth-layered-hero-type',
    'concrete-proof-card',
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
    'container-query-card',
    'magnetic-button',
    'rim-glow-button',
    'tilt-card',
    'border-tracking-grid',
    'concentric-border-radii',
    'hairline-translucent-borders',
    'slop-claude-terracotta-template',
    'slop-autonomous-bouncing-ui',
    'slop-three-column-icon-grid',
    'slop-purple-cyan-glow',
    'back-to-top-button',
    'load-more-vs-infinite-scroll',
  ],
  'saas-dashboard': [
    'command-menu',
    'sortable-sticky-table',
    'bulk-action-bar',
    'date-range-picker',
    'alignment-line-reduction',
    'brushing-and-linking',
    'zero-flicker-hover-gaps',
    'zero-shift-bold-tabs',
    'priority-plus-tabs',
    'breadcrumb-overflow',
    'middle-truncation-filenames',
    'toast-pause-on-hover',
    'css-anchor-flip-popover',
    'stale-while-revalidate',
    'skeleton-loaders',
    'load-more-vs-infinite-scroll',
    'upload-progress-retry',
    'optimistic-updates',
    'optimistic-error-rollback',
    'tabular-numbers',
    'url-synced-filter-state',
    'async-combobox',
    'multi-select-tokens',
    'resizable-table-columns',
    'scroll-shadow-sticky-header',
    'dark-mode-elevation-ladder',
    'sonner-stacked-toasts',
    'undo-toasts',
    'pre-rendering',
    'traveling-tooltip',
    'sliding-segmented-control',
    'inline-click-to-rename',
    'form-error-summary',
    'password-requirements',
    'character-counter',
    'actionable-empty-state',
    'delayed-spinner-threshold',
    'odometer',
    'status-bar-background-sync',
    'resizable-split-pane',
    'collapsible-sidebar-rail',
    'container-query-card',
    'streaming-answer-stop',
  ],
  'mobile-app': [
    'ios-rubber-band-overscroll',
    'pull-to-refresh-spring',
    'liquid-glass-control-layer',
    'step-directional-slide',
    'dynamic-island-morph',
    'bottom-sheet-detents',
    'swipe-row-actions',
    'floating-tab-bar',
    'thumb-zone-ergonomics',
    'adaptive-nav-breakpoints',
    'container-query-card',
    'hit-slop',
    'material-ripple-feedback',
    'fab-speed-dial',
    'long-press-context-peek',
    'double-tap-zoom-media',
    'haptic-tick-wheel-picker',
    'biometric-auth-sheet',
    'password-requirements',
    'character-counter',
    'mobile-snackbar-vs-banner',
    'upload-progress-retry',
    'load-more-vs-infinite-scroll',
    'swipe-to-dismiss-sheets',
    'predictive-back',
  ],
  'desktop-tool': [
    'resizable-split-pane',
    'sortable-sticky-table',
    'resizable-table-columns',
    'figma-number-scrubber',
    'desktop-context-menu',
    'vim-master-detail-list',
    'raycast-action-bar',
    'desktop-marquee-selection',
    'bulk-action-bar',
    'platform-dialog-button-order',
    'alignment-line-reduction',
    'zero-flicker-hover-gaps',
    'middle-truncation-filenames',
    'theme-switch-no-transition-flash',
    'css-anchor-flip-popover',
    'brushing-and-linking',
    'collapsible-sidebar-rail',
    'breadcrumb-overflow',
    'priority-plus-tabs',
    'window-file-dropzone',
    'upload-progress-retry',
    'undo-redo-history-stack',
    'inactive-window-dimming',
    'status-bar-background-sync',
    'macos-dock-magnification',
    'amazon-safe-triangle',
    'shortcut-hints',
    'traveling-tooltip',
    'roving-tabindex',
    'async-combobox',
    'date-range-picker',
    'ai-tool-call-steps',
    'unsaved-changes-guard',
  ],
  'ai-app': [
    'reasoning-scroll',
    'streaming-answer-stop',
    'ai-tool-call-steps',
    'ai-starter-prompt-chips',
    'origin-aware-citation-popover',
    'icon-swap',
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
    'form-error-summary',
    'password-requirements',
    'async-combobox',
    'date-range-picker',
    'wrong-password-shake',
    'step-directional-slide',
    'optical-cap-height-trim',
    'details-fragment-deep-link',
    'blur-time-validation',
    'checkbox-no-dead-zone',
    'loading-button-width-lock',
    'unsaved-changes-guard',
    'upload-progress-retry',
    'cmd-enter-textarea-submit',
    'auto-growing-textarea',
    'character-counter',
    'multi-select-tokens',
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
    'theme-switch-no-transition-flash',
    'dark-mode-elevation-ladder',
    'never-scale-from-zero',
    'hit-slop',
    'focus-visible-polish',
    'reduced-motion-fallback',
    'checkbox-no-dead-zone',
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

/** Fill in the fields an author left out of meta.ts. Anything set there wins. */
export function enrichPattern(item: CatalogItem): CatalogItem {
  const base = CATEGORY_DEFAULTS[item.category];
  const {
    platforms = inferPlatforms(item),
    useCases = inferUseCases(item),
    whyItWorks = base.whyItWorks,
    implementationGuide = base.implementationGuide,
    accessibilityNotes = base.accessibilityNotes,
    realWorldExamples = base.realWorldExamples,
    verbosePrompt,
    ...authored
  } = item;

  return {
    ...authored,
    platforms,
    useCases,
    whyItWorks,
    implementationGuide,
    accessibilityNotes,
    realWorldExamples,
    verbosePrompt: verbosePrompt ?? [
      `Implement "${item.title}" (${item.id}) for ${platforms.join('/')}:`,
      `- Behavior: ${item.summary}`,
      `- Use case: ${item.whenToUse}`,
      `- Timing/Spec: ${item.timingSpec}`,
      `- Exact instruction: ${item.prompt}`,
      `- Must do: ${item.dos.join(' ')}`,
      `- Avoid: ${item.donts.join(' ')}`,
      `- Accessibility: ${accessibilityNotes}`,
      `- Verify: Confirm timing/layout on desktop (1440px) and mobile (390px), keyboard/focus accessibility, and prefers-reduced-motion fallback.`,
    ].join('\n'),
  };
}
