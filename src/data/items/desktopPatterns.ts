import type { CatalogItem } from '../../types/catalog';

export const DESKTOP_PATTERN_ITEMS: CatalogItem[] = [
  {
    id: 'resizable-split-pane',
    title: 'Resizable split pane',
    category: 'desktop-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'A draggable vertical divider resizes neighboring panes smoothly with min/max clamps and double-click reset.',
    whenToUse: 'IDEs, email clients, documentation split views, and inspector sidebars.',
    prompt: 'Build a resizable split pane: track pointer drag on a 1px divider with an expanded 10px hit area, clamp width between 25% and 75%, highlight on hover, and reset to 50% on double-click.',
    timingSpec: '0ms drag tracking · 120ms rail highlight',
    interactionHint: 'Drag divider (2× click resets)',
    dos: [
      'Give the thin visual divider a wider invisible hit rail (8–12px).',
      'Persist user-preferred split sizes in localStorage.',
    ],
    donts: [
      'Do not let users collapse a pane to 0px accidentally without a restore toggle.',
      'Do not highlight text in sibling panes while dragging the divider.',
    ],
    codeSnippet: `const pct = Math.max(25, Math.min(75, ((e.clientX - rect.left) / rect.width) * 100));
leftPane.style.width = \`\${pct}%\`;`,
    tags: ['desktop', 'layout', 'split-pane', 'resize', 'ide'],
  },
  {
    id: 'figma-number-scrubber',
    title: 'Scrubbable numeric input',
    category: 'desktop-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Dragging horizontally across the input label adjusts numeric values continuously (Shift for 10× step).',
    whenToUse: 'Design inspectors, video/audio tools, sliders with exact typing needs, and developer controls.',
    prompt: 'Add Figma-style label scrubbing to numeric inputs: set cursor: ew-resize on the label, increment/decrement on horizontal pointer drag (10× with Shift, 0.1× with Alt), and keep direct typing active inside the input.',
    timingSpec: '0ms scrub · Shift=10× precision modifier',
    interactionHint: 'Drag W / R label horizontally',
    dos: [
      'Use tabular-nums inside the input so digits never shake while scrubbing.',
      'Allow double-click or direct focus inside the input for exact keyboard entry.',
    ],
    donts: [
      'Do not remove standard numeric keyboard entry.',
      'Do not forget min/max clamping.',
    ],
    codeSnippet: `function onScrubberDown(e: React.PointerEvent<HTMLLabelElement>, startVal: number) {
  e.currentTarget.setPointerCapture(e.pointerId);
  const startX = e.clientX;
  const onMove = (ev: PointerEvent) => {
    const mult = ev.shiftKey ? 10 : ev.altKey ? 0.1 : 1;
    const next = startVal + Math.round((ev.clientX - startX) / 2) * mult;
    setValue(Math.min(max, Math.max(min, Number(next.toFixed(1)))));
  };
  const onUp = () => {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
  };
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
}`,
    tags: ['desktop', 'figma', 'inspector', 'input', 'scrub'],
  },
  {
    id: 'desktop-context-menu',
    title: 'Right-click context menu',
    category: 'desktop-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Right-clicking opens a pointer-anchored menu with keyboard shortcuts, separators, and edge clamping.',
    whenToUse: 'Desktop web apps, canvases, file trees, code editors, and data tables.',
    prompt: 'Implement a custom context menu on onContextMenu: preventDefault, anchor cleanly inside container bounds so it never clips off-screen, include hairline separators + shortcut hints, and close on Esc or outside click.',
    timingSpec: 'Enter: 140ms ease-out · Exit: 90ms ease-in',
    interactionHint: 'Right-click (or click trigger)',
    dos: [
      'Clamp X/Y so the menu flips neatly near right or bottom edges.',
      'Keep destructive options separated at the bottom.',
    ],
    donts: [
      'Do not hijack right-click inside ordinary text inputs or links where Copy/Paste is expected.',
      'Do not omit keyboard Shift+F10 or visible menu button alternatives.',
    ],
    codeSnippet: `const x = Math.min(container.width - menuW - 8, localX);
const y = Math.min(container.height - menuH - 8, localY);`,
    tags: ['desktop', 'macos', 'windows', 'menu', 'right-click'],
  },
  {
    id: 'vim-master-detail-list',
    title: 'Keyboard master-detail (j/k)',
    category: 'desktop-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Pressing j/k or ↑/↓ glides down a list while updating the adjacent preview pane at 0ms.',
    whenToUse: 'Email triage, issue trackers (Linear), log viewers, and documentation browsers.',
    prompt: 'Build a keyboard-first master-detail list supporting j/k and ArrowUp/ArrowDown navigation with instant preview pane updates and automatic scroll-into-view on selection.',
    timingSpec: '0ms selection swap',
    interactionHint: 'Click list & press j / k',
    dos: [
      'Ignore j/k global shortcuts whenever focus is inside an input or textarea.',
      'Show clear active row contrast independent of mouse hover.',
    ],
    donts: [
      'Do not add fake spinner lag when switching between locally loaded previews.',
      'Do not lose track of the active row when scrolling quickly.',
    ],
    codeSnippet: `if (e.key === 'j' || e.key === 'ArrowDown') setIdx(i => Math.min(items.length - 1, i + 1));
if (e.key === 'k' || e.key === 'ArrowUp') setIdx(i => Math.max(0, i - 1));`,
    tags: ['desktop', 'keyboard', 'linear', 'superhuman', 'list'],
  },
  {
    id: 'raycast-action-bar',
    title: 'Command bar with action footer',
    category: 'desktop-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'A desktop command window pairs filtered results with a persistent bottom footer for primary and secondary actions.',
    whenToUse: 'Launcher palettes, global search modals, and developer power tools.',
    prompt: 'Add a Raycast-style persistent action footer to your command menu showing the primary Enter action on the right and an expandable Actions menu (⌘K) listing secondary commands.',
    timingSpec: '0ms filter · 140ms action popover',
    interactionHint: 'Click Actions footer',
    dos: [
      'Always show the single default Enter action clearly on the bottom right.',
      'Support arrow navigation across both results and the action submenu.',
    ],
    donts: [
      'Do not cram 6 colored buttons into every search result row.',
      'Do not hide the shortcut keycap for secondary actions.',
    ],
    codeSnippet: `<footer className="h-9 px-3 border-t flex items-center justify-between text-[11px]">
  <span>Raycast-style palette</span>
  <div className="flex gap-3"><kbd>↵ Open</kbd><kbd>⌘K Actions</kbd></div>
</footer>`,
    tags: ['desktop', 'raycast', 'command', 'palette', 'keyboard'],
  },
  {
    id: 'desktop-marquee-selection',
    title: 'Marquee lasso multi-select',
    category: 'desktop-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Dragging across empty canvas draws a translucent rectangle that live-selects every intersecting item.',
    whenToUse: 'File managers, photo grids, node canvases, and whiteboard tools.',
    prompt: 'Implement marquee lasso selection: record drag origin on empty canvas pointerdown, compute normalized bounding rect, test AABB intersection against item refs, and highlight matched items live.',
    timingSpec: '0ms frame-synced rectangle',
    interactionHint: 'Drag across tiles',
    dos: [
      'Render a crisp translucent fill (8–12% accent) with a 1px solid border.',
      'Support Shift-drag or click to add/remove individual selections.',
    ],
    donts: [
      'Do not accidentally trigger browser text highlighting while dragging (use select-none).',
      'Do not leave stale selection rects stuck if pointer releases outside the window.',
    ],
    codeSnippet: `type Rect = { left: number; top: number; right: number; bottom: number };
function rectFromDrag(x0: number, y0: number, x1: number, y1: number): Rect {
  return { left: Math.min(x0, x1), top: Math.min(y0, y1), right: Math.max(x0, x1), bottom: Math.max(y0, y1) };
}
function intersects(a: Rect, b: DOMRect): boolean {
  return !(b.right < a.left || b.left > a.right || b.bottom < a.top || b.top > a.bottom);
}
const nextSelected = itemRefs.flatMap((el, i) => (el && intersects(dragRect, el.getBoundingClientRect()) ? [i] : []));`,
    tags: ['desktop', 'finder', 'figma', 'canvas', 'select'],
  },
  {
    id: 'window-file-dropzone',
    title: 'Full-window file dropzone',
    category: 'desktop-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Dragging a file over the app raises a clean full-inset overlay instead of forcing users to hit a tiny upload box.',
    whenToUse: 'Desktop editors, chat apps, cloud drives, and Electron/Tauri apps.',
    prompt: 'Show a calm full-window dropzone overlay whenever dragenter carries files: highlight with a subtle dashed inset border and crisp label, clear safely on dragleave/drop using a depth counter.',
    timingSpec: '160ms fade + subtle inset ring',
    interactionHint: 'Toggle Simulate file drag',
    dos: [
      'Track dragenter/dragleave with an integer counter so child elements do not flicker the overlay.',
      'State accepted file types clearly in one concise line.',
    ],
    donts: [
      'Do not force users to aim at a tiny 60×24px upload button when dropping a file.',
      'Do not leave the overlay stuck if a drag cancels outside the window.',
    ],
    codeSnippet: `onDragEnter={() => { depth.current++; setDraggingFile(true); }}
onDragLeave={() => { depth.current--; if (depth.current <= 0) setDraggingFile(false); }}`,
    tags: ['desktop', 'electron', 'drag', 'upload', 'files'],
  },
  {
    id: 'collapsible-sidebar-rail',
    title: 'Collapsible sidebar & hover-peek',
    category: 'desktop-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Collapsing the sidebar maximizes canvas width while hovering the left edge peeks navigation temporarily.',
    whenToUse: 'Focused document editors, browsers (Arc), Linear, and analytics workbenches.',
    prompt: 'Allow collapsing the desktop sidebar smoothly; while collapsed, hovering a 12px left edge trigger floats the sidebar over content as a crisp shadow drawer without shifting the main layout.',
    timingSpec: '220ms · cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Collapse, then hover left edge',
    dos: [
      'Keep a clear toggle button + shortcut hint (e.g., ⌘\\) visible.',
      'Use overlay positioning during hover-peek so content never reflows.',
    ],
    donts: [
      'Do not shift the whole document layout sideways every time the pointer grazes the left edge.',
      'Do not hide the reopen button from touch/keyboard users.',
    ],
    codeSnippet: `.workspace[data-collapsed="true"] { grid-template-columns: 0px minmax(0, 1fr); }
.sidebar-peek {
  position: fixed; inset: 0 auto 0 0; width: 240px;
  transform: translateX(-100%);
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
  box-shadow: 12px 0 32px -12px rgba(0, 0, 0, 0.25);
}
.sidebar-peek[data-open="true"] { transform: translateX(0); }
@media (prefers-reduced-motion: reduce) { .sidebar-peek { transition-duration: 0.01ms; } }`,
    tags: ['desktop', 'sidebar', 'arc', 'navigation', 'layout'],
  },
  {
    id: 'macos-dock-magnification',
    title: 'macOS dock magnification',
    category: 'desktop-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Moving the pointer across a dock smoothly scales the hovered icon and its close neighbors.',
    whenToUse: 'Desktop launchers, playful toolbars, and showcase navigation docks.',
    prompt: 'Build a macOS-style dock magnification bar: compute horizontal pointer distance to each icon center and apply cosine/Gaussian scale interpolation from 1.0 up to 1.45 with smooth upward lift.',
    timingSpec: '0ms live curve · 180ms reset on leave',
    interactionHint: 'Move pointer across icons',
    dos: [
      'Anchor scaling to transform-origin: bottom center so icons rise cleanly above the dock floor.',
      'Keep magnification restrained (1.35×–1.5×) so adjacent tooltips stay legible.',
    ],
    donts: [
      'Do not magnify dense productivity table icons or form buttons.',
      'Do not animate on touch screens.',
    ],
    codeSnippet: `const d = Math.abs(pointerX - iconCenterX);
const scale = d < 72 ? 1 + Math.cos((d / 72) * (Math.PI / 2)) * 0.42 : 1;
icon.style.transformOrigin = 'bottom center';
icon.style.transform = \`scale(\${scale.toFixed(3)})\`;`,
    swiftUiSnippet: `struct DockIconBar: View {
  let icons: [String]
  @State private var hoverX: CGFloat?
  @Environment(\\.accessibilityReduceMotion) private var reduceMotion

  var body: some View {
    HStack(alignment: .bottom, spacing: 10) {
      ForEach(Array(icons.enumerated()), id: \\.offset) { idx, symbol in
        let center = CGFloat(idx) * 50 + 20
        let dist = hoverX.map { abs($0 - center) } ?? 999
        let factor = !reduceMotion && dist < 80 ? 1 + cos((dist / 80) * (.pi / 2)) * 0.42 : 1
        Image(systemName: symbol)
          .frame(width: 40 * factor, height: 40 * factor)
          .background(.regularMaterial, in: RoundedRectangle(cornerRadius: 10 * factor))
      }
    }
    .padding(10)
    .onContinuousHover { phase in
      switch phase {
      case .active(let location): hoverX = location.x
      case .ended: hoverX = nil
      }
    }
    .animation(.interactiveSpring(response: 0.18, dampingFraction: 0.78), value: hoverX)
  }
}`,
    tags: ['desktop', 'macos', 'dock', 'magnification', 'physics'],
  },
  {
    id: 'undo-redo-history-stack',
    title: 'Undo / Redo history stack',
    category: 'desktop-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Tracks discrete user edits in a reversible past/present/future stack with live step readout.',
    whenToUse: 'Desktop editors, design tools, kanban boards, and multi-field builders.',
    prompt: 'Maintain an explicit undo/redo history array (past, index, present): push snapshots on commit, clear redo branch on new edit, wire ⌘Z / ⌘⇧Z, and disable buttons accurately at boundaries.',
    timingSpec: '0ms instant state travel',
    interactionHint: 'Toggle cells, click Undo / Redo',
    dos: [
      'Cap history length sensibly (e.g., 50–100 snapshots) to protect memory.',
      'Debounce continuous text typing so Undo reverts whole phrases, not single letters.',
    ],
    donts: [
      'Do not leave Redo enabled after a new edit diverges history.',
      'Do not intercept ⌘Z inside native text inputs.',
    ],
    codeSnippet: `const nextHistory = history.slice(0, index + 1);
nextHistory.push(nextState);
setHistory(nextHistory); setIndex(nextHistory.length - 1);`,
    tags: ['desktop', 'editor', 'undo', 'redo', 'history'],
  },
  {
    id: 'inactive-window-dimming',
    title: 'Inactive window dimming',
    category: 'desktop-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Unfocused windows subtly mute their titlebar controls and soften elevation so the active window reads first.',
    whenToUse: 'Multi-window desktop apps, Electron/Tauri workspaces, and floating tool panels.',
    prompt: 'Apply calm inactive window styling when the window blurs: desaturate window chrome lights, lower titlebar text ink slightly, and drop shadow depth compared to the focused window.',
    timingSpec: '160ms ease transition',
    interactionHint: 'Toggle Active / Inactive',
    dos: [
      'Keep content readable inside inactive reference windows while dimming chrome.',
      'Pair window focus state cleanly with keyboard shortcut routing.',
    ],
    donts: [
      'Do not blur the entire content of inactive side-by-side windows.',
      'Do not flash harsh bright rings every time focus switches.',
    ],
    codeSnippet: `.win[data-active="false"] .traffic-dot { background: #a1a1aa; }
.win[data-active="false"] { opacity: 0.9; box-shadow: 0 0 0 1px var(--ring); }`,
    tags: ['desktop', 'macos', 'windows', 'focus', 'chrome'],
  },
  {
    id: 'status-bar-background-sync',
    title: 'Quiet status bar progress',
    category: 'desktop-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'A slim 24px footer bar shows live sync, branch, and background tasks without interrupting active work.',
    whenToUse: 'Desktop IDEs (VS Code), local-first apps, sync clients, and design suites.',
    prompt: 'Place non-blocking background activity inside a compact 24px bottom status bar with subtle spinner + tabular count, opening an activity popover on click.',
    timingSpec: '24px fixed chrome · 150ms popover',
    interactionHint: 'Click status bar',
    dos: [
      'Keep status bar copy short and scannable with tabular numerals.',
      'Reserve modal progress bars exclusively for blocking foreground steps.',
    ],
    donts: [
      'Do not pop annoying toast banners every time background sync runs.',
      'Do not cram multi-line logs directly into the status bar.',
    ],
    codeSnippet: `<footer className="h-6 px-3 border-t text-[10.5px] flex items-center justify-between">
  <span>main · Synced</span><span className="tabular-nums">0 errors</span>
</footer>`,
    tags: ['desktop', 'vscode', 'status-bar', 'sync', 'background'],
  },
  {
    id: 'platform-dialog-button-order',
    title: 'macOS vs. Windows dialog buttons',
    category: 'desktop-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Matches native muscle memory by placing primary commit on the far right for macOS ([Cancel] [Save]) and left for Windows ([Save] [Cancel]).',
    whenToUse: 'Electron/Tauri desktop apps, native cross-platform modals, and OS-aware web tools.',
    prompt: 'Order dialog action buttons to match platform conventions: on macOS place [Cancel] left and [Primary] far right; on Windows/Fluent 2 place [Primary] left and [Cancel] right. Keep only 1 filled primary CTA.',
    timingSpec: 'OS-aware button layout',
    interactionHint: 'Toggle macOS / Windows',
    dos: [
      'Detect OS cleanly when rendering Electron/Tauri native-style modals.',
      'Show matching keyboard shortcut glyphs (⌘S vs Ctrl+S).',
    ],
    donts: [
      'Do not put two competing filled primary buttons side-by-side.',
      'Do not swap Cancel and Delete without unmistakable color contrast.',
    ],
    codeSnippet: `const isMac = /mac/i.test(navigator.userAgentData?.platform ?? navigator.platform);
/* macOS: [Cancel] [Save]  |  Windows (Fluent 2): [Save] [Cancel] */
<div className={\`flex gap-2 \${isMac ? 'justify-end flex-row' : 'justify-end flex-row-reverse'}\`}>
  <button type="button" onClick={onCancel}>Cancel</button>
  <button type="submit" className="btn-primary">Save changes</button>
</div>`,
    tags: ['desktop', 'macos', 'windows', 'fluent', 'hig', 'dialogs'],
  },
  {
    id: 'unsaved-changes-guard',
    title: 'Unsaved changes guard',
    category: 'desktop-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Shows a calm dirty-state dot and intercepts close/navigation until the user explicitly chooses Keep editing or Discard.',
    whenToUse: 'Settings editors, document composers, multi-field drawers, and desktop forms.',
    prompt: 'Track form dirty state with a subtle header indicator dot. If the user tries to close or leave with unsaved edits, prompt with a clear Keep editing / Discard dialog (and wire beforeunload).',
    timingSpec: 'Instant dirty indicator · 1-click guard',
    interactionHint: 'Edit field, then try Close',
    dos: [
      'Clear the dirty indicator immediately after successful save or revert.',
      'Use clear action verbs ("Discard changes", not "OK").',
    ],
    donts: [
      'Do not silently throw away 5 minutes of typing on an accidental backdrop click.',
      'Do not nag users with a warning when no fields actually changed.',
    ],
    codeSnippet: `useEffect(() => {
  if (!dirty) return;
  const onBeforeUnload = (e: BeforeUnloadEvent) => { e.preventDefault(); };
  window.addEventListener('beforeunload', onBeforeUnload);
  return () => window.removeEventListener('beforeunload', onBeforeUnload);
}, [dirty]);`,
    tags: ['desktop', 'forms', 'vercel', 'safety', 'modal'],
  },
  {
    id: 'theme-switch-no-transition-flash',
    title: 'Instant theme swap (no lag flash)',
    category: 'desktop-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Temporarily suppresses CSS transitions during light/dark toggling so cards, headers, and borders flip in one crisp frame.',
    whenToUse: 'Apps with theme toggles where buttons, cards, and borders have different transition durations.',
    prompt: 'When switching between light and dark themes, add a .theme-switching class setting transition: none !important on descendants, toggle .dark, force reflow, and remove the class next frame so every surface flips atomically.',
    timingSpec: '0ms atomic flip (vs mismatched fade lag)',
    interactionHint: 'Toggle Atomic vs Laggy',
    dos: [
      'Use a blocking <head> script to apply the saved theme before first paint.',
      'Re-enable interactive hover transitions immediately on the next animation frame.',
    ],
    donts: [
      'Do not let borders flip in 100ms while backgrounds lag for 500ms.',
      'Do not ship white refresh flashes when a user saved dark mode.',
    ],
    codeSnippet: `.theme-switching * { transition: none !important; }
root.classList.add('theme-switching');
root.classList.toggle('dark');
void document.body.offsetHeight;
root.classList.remove('theme-switching');`,
    tags: ['desktop', 'theme', 'dark-mode', 'css', 'polish'],
  },
  {
    id: 'infinite-canvas-pan-zoom',
    title: 'Cursor-anchored canvas pan & zoom',
    category: 'desktop-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Pans freely on pointer drag and zooms toward the exact cursor point instead of jumping to top-left, paired with a live % reset pill.',
    whenToUse: 'Design boards, node graphs, image lightboxes, map previews, and whiteboard tools.',
    prompt: 'Implement cursor-anchored pan & zoom: store {x, y, scale} and on zoom adjust offset using tx = mx - (mx - tx) * (nextScale / scale) so the point beneath the pointer stays locked. Clamp scale (0.5..3), support pointer drag pan, and show a 1-click percentage Reset button.',
    timingSpec: '60fps transform translate + scale',
    interactionHint: 'Drag to pan · wheel or +/− zoom',
    dos: [
      'Anchor zoom strictly to cursor coordinates (mx, my), never top-left origin.',
      'Provide accessible + / − / Reset buttons alongside wheel gestures.',
    ],
    donts: [
      'Do not zoom the whole browser document when scrolling over an embedded canvas.',
      'Do not allow users to pan objects permanently off-screen with no Reset button.',
    ],
    codeSnippet: `const ratio = nextScale / prevScale;
const nextX = mx - (mx - tx) * ratio;
const nextY = my - (my - ty) * ratio;`,
    tags: ['figma', 'canvas', 'zoom', 'pan', 'desktop', 'whiteboard', 'map'],
  },
  {
    id: 'radial-pie-menu',
    title: 'Radial pie action menu',
    category: 'desktop-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Pops a circular 4-sector action wheel centered directly on the cursor so directional flicks or clicks trigger actions at equal Fitts’s Law distance.',
    whenToUse: 'Creative editors, stylus/Apple Pencil tools, 3D apps, and quick media tagging.',
    prompt: 'Implement a radial pie menu: open a circular cluster of 4–6 actions positioned around the pointer click point (clamped inside bounds); highlight whichever quadrant matches pointer angle/hover, commit immediately on click/release, and dismiss on Escape or center click.',
    timingSpec: '140ms scale 0.88 → 1 · equal radius',
    interactionHint: 'Click stage to open wheel',
    dos: [
      'Keep sector count compact (4–6 max) with short single-word labels or icons.',
      'Clamp menu center inside container padding so no wedge clips off-edge.',
    ],
    donts: [
      'Do not pack 12+ tiny wedges into a radial wheel.',
      'Do not replace standard right-click lists where users expect 10+ commands.',
    ],
    codeSnippet: `// Place items evenly around circle at radius R using cos/sin angles
const x = Math.cos(angle) * radius;
const y = Math.sin(angle) * radius;`,
    tags: ['blender', 'apple-pencil', 'radial', 'pie', 'menu', 'desktop', 'fitts'],
  },
];
