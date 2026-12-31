import type { CatalogItem } from '../../types/catalog';

const SRC_T4 = {
  creator: '@saraevuploads',
  label: '10 Web Animations',
  url: 'https://www.tiktok.com/@saraevuploads/video/7713916314045254914',
};
const SRC_T5 = {
  creator: '@murphmaxxing',
  label: '20 UI Tips for Claude',
  url: 'https://www.tiktok.com/@murphmaxxing/video/7707385006267665678',
};
const SRC_T9 = {
  creator: '@charles.unemployed',
  label: '10 Premium UI Animations',
  url: 'https://www.tiktok.com/@charles.unemployed/video/7722951106547961094',
};

export const NAVIGATION_ERGONOMICS_ITEMS: CatalogItem[] = [
  {
    id: 'command-menu',
    title: 'Command menu (⌘K)',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'A fast keyboard-driven palette filters actions and jumps anywhere without leaving the home row.',
    whenToUse: 'Apps with 15+ routes, actions, or searchable entities.',
    prompt: 'Build a keyboard-first ⌘K command menu: auto-focus search input, filter items instantaneously, support ArrowUp/ArrowDown/Enter/Esc, and show right-aligned shortcut hints.',
    timingSpec: '180ms enter · 0ms instant filter',
    interactionHint: 'Type or use ↑ ↓ keys',
    dos: [
      'Return focus to the previous trigger element when closed.',
      'Highlight the first matching result automatically.',
    ],
    donts: [
      'Do not hide the only way to navigate inside ⌘K without visible links.',
      'Do not add network lag before showing local route commands.',
    ],
    codeSnippet: `useEffect(() => {
  const onKey = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault(); setOpen(o => !o);
    }
  };
  window.addEventListener('keydown', onKey);
  return () => window.removeEventListener('keydown', onKey);
}, []);`,
    tags: ['command', 'keyboard', 'search', 'palette'],
    source: SRC_T5,
  },
  {
    id: 'shortcut-hints',
    title: 'Shortcut hints',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Context menus display subtle right-aligned keycaps (⌘C, ⌘V, ⌘D, ⌫) so power users learn shortcuts naturally.',
    whenToUse: 'Context menus, toolbars, modal headers, and command rows.',
    prompt: 'Render crisp right-aligned keyboard shortcut hints using <kbd> elements in muted monospace, highlighting subtly when the action fires.',
    timingSpec: '120ms press flash',
    interactionHint: 'Click rows to trigger',
    dos: [
      'Detect Mac (⌘) vs Windows/Linux (Ctrl) labels cleanly.',
      'Align keycaps flush right in a consistent column.',
    ],
    donts: [
      'Do not print raw text like "[CTRL+SHIFT+P]" inline inside labels.',
      'Do not display fake shortcut badges that are not wired up.',
    ],
    codeSnippet: `<kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">⌘C</kbd>`,
    tags: ['shortcuts', 'menu', 'kbd', 'ergonomics'],
    source: SRC_T5,
  },
  {
    id: 'traveling-tooltip',
    title: 'Traveling tooltip',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'One shared tooltip glides smoothly between hovered icons instead of popping out and back in.',
    whenToUse: 'Dense icon toolbars, bottom docks, and editor action strips.',
    prompt: 'Create a single shared traveling tooltip that tracks the active toolbar button X center via transform: translateX() and updates text smoothly with no repeated fade flicker.',
    timingSpec: '200ms · cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Hover icons across bar',
    dos: [
      'Delay the very first appearance slightly, then slide with 0ms delay between siblings.',
      'Set pointer-events: none on the tooltip.',
    ],
    donts: [
      'Do not mount separate delayed tooltips per button when users skim a toolbar.',
      'Do not hide essential button info exclusively in hover tooltips.',
    ],
    codeSnippet: `.tooltip {
  position: absolute; pointer-events: none;
  transform: translateX(calc(var(--center-x) - 50%));
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 140ms ease;
}`,
    tags: ['tooltip', 'toolbar', 'shared', 'motion'],
    source: SRC_T9,
  },
  {
    id: 'dropdown-menus',
    title: 'Dropdown menus',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Menus anchor tightly to their trigger, separate destructive options cleanly, and close on outside click or Esc.',
    whenToUse: 'Account menus, overflow actions ("..."), and filter selectors.',
    prompt: 'Build an accessible dropdown menu anchored below its trigger with origin-aware scale entrance, hairline separators, outside-click close, and Escape handling.',
    timingSpec: 'Enter: 170ms ease-out · Exit: 110ms ease-in',
    interactionHint: 'Click Actions trigger',
    dos: [
      'Place destructive actions at the bottom separated by a subtle hairline.',
      'Keep active item hover highlight crisp with generous row padding.',
    ],
    donts: [
      'Do not let dropdowns overflow off the right edge of narrow screens.',
      'Do not skip Esc dismissal.',
    ],
    codeSnippet: `<div role="menu" className="origin-top-left transition duration-150 ease-out">
  <button role="menuitem">Rename</button>
  <div className="my-1 h-px bg-black/10" />
  <button role="menuitem" className="text-red-600">Delete</button>
</div>`,
    tags: ['dropdown', 'menu', 'popover', 'navigation'],
    source: SRC_T4,
  },
  {
    id: 'amazon-safe-triangle',
    title: 'Amazon safe triangle',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Keeps a nested submenu open while the pointer travels diagonally across adjacent parent rows.',
    whenToUse: 'Mega-menus, nested context submenus, and desktop flyouts.',
    prompt: 'Implement an Amazon safe triangle aim corridor: when the pointer moves toward an open submenu corner triangle, keep the current submenu open instead of switching rows immediately.',
    timingSpec: 'Geometric cross-product check on pointermove',
    interactionHint: 'Hover rows & move diagonally',
    dos: [
      'Compute a triangle from the pointer exit point to the submenu top-left and bottom-left corners.',
      'Offer a debug overlay during testing to verify hit corridors.',
    ],
    donts: [
      'Do not switch submenus on the exact pixel the cursor crosses a neighbor row.',
      'Do not use a sluggish fixed 500ms hover delay on straight vertical moves.',
    ],
    codeSnippet: `// Point-in-triangle check using barycentric signs keeps submenu stable
function inTriangle(p, a, b, c) {
  const s = (p1, p2, p3) => (p1.x - p3.x)*(p2.y - p3.y) - (p2.x - p3.x)*(p1.y - p3.y);
  const d1 = s(p, a, b), d2 = s(p, b, c), d3 = s(p, c, a);
  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
}`,
    tags: ['submenu', 'menu', 'triangle', 'ergonomics'],
    source: SRC_T5,
  },
  {
    id: 'hit-slop',
    title: 'Hit slop',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Expands the clickable target of small 16px icons to 44x44px invisibly so taps never miss.',
    whenToUse: 'Close buttons, mini chevrons, inline clear icons, and mobile controls.',
    prompt: 'Preserve a crisp small icon visually while expanding its interactive hit area to at least 44x44px using an invisible ::after pseudo-element (inset: -12px).',
    timingSpec: 'Minimum 44×44px target (WCAG 2.5.8 / HIG)',
    interactionHint: 'Toggle hit-area overlay',
    dos: [
      'Ensure hit slop areas of adjacent buttons never overlap.',
      'Keep hit targets >= 44px on touch viewports.',
    ],
    donts: [
      'Do not force users to snipe a 12x12px SVG close button.',
      'Do not bloat the visual icon size just to hit 44px.',
    ],
    codeSnippet: `.icon-btn { position: relative; width: 20px; height: 20px; }
.icon-btn::after { content: ''; position: absolute; inset: -12px; }`,
    tags: ['touch', 'target', 'accessibility', 'mobile'],
    source: SRC_T5,
  },
  {
    id: 'safe-area-insets',
    title: 'Safe area insets',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Pads fixed bottom bars with env(safe-area-inset-bottom) so home indicators never overlap buttons.',
    whenToUse: 'Mobile PWAs, fixed bottom navbars, sticky checkout bars, and full-bleed sheets.',
    prompt: 'Add viewport-fit=cover and pad fixed bars with padding-bottom: max(12px, env(safe-area-inset-bottom)) so iOS/Android system bars never overlap controls.',
    timingSpec: 'CSS env() hardware inset',
    interactionHint: 'Toggle safe-area padding',
    dos: [
      'Include viewport-fit=cover in the viewport meta tag.',
      'Apply safe-area insets to left/right too for landscape notches.',
    ],
    donts: [
      'Do not hardcode 34px bottom padding on desktop or older devices.',
      'Do not let a primary CTA sit directly under the home pill.',
    ],
    codeSnippet: `.bottom-bar {
  padding-bottom: max(12px, env(safe-area-inset-bottom));
}`,
    tags: ['mobile', 'ios', 'viewport', 'safe-area'],
    source: SRC_T5,
  },
  {
    id: 'roving-tabindex',
    title: 'Roving tabindex',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Only the active toolbar button has tabIndex={0}; Left/Right arrows move focus cleanly inside the group.',
    whenToUse: 'Toolbars, segmented controls, tab lists, and radio groups.',
    prompt: 'Implement roving tabindex on this toolbar: assign tabIndex={0} only to the active item and -1 to siblings, moving focus on ArrowLeft/ArrowRight with wrap-around.',
    timingSpec: 'Keyboard 0ms · 1 Tab stop for entire group',
    interactionHint: 'Focus button & press ← / →',
    dos: [
      'Allow users to Tab past an entire toolbar in a single keypress.',
      'Wrap cleanly from last button back to first.',
    ],
    donts: [
      'Do not force keyboard users to press Tab 12 times inside one toolbar.',
      'Do not trap focus inside non-modal toolbars.',
    ],
    codeSnippet: `tabIndex={i === activeIndex ? 0 : -1}
onKeyDown={(e) => {
  if (e.key === 'ArrowRight') focus((i + 1) % items.length);
  if (e.key === 'ArrowLeft') focus((i - 1 + items.length) % items.length);
}}`,
    tags: ['keyboard', 'a11y', 'toolbar', 'tabindex'],
  },
  {
    id: 'focus-visible-polish',
    title: 'Focus-visible ring polish',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Shows a crisp offset ring for keyboard navigation while staying clean on mouse clicks.',
    whenToUse: 'Every interactive element across the entire application.',
    prompt: 'Style focus rings exclusively with :focus-visible (outline: 2px solid var(--accent); outline-offset: 2px) instead of removing outlines globally.',
    timingSpec: 'Instant keyboard indicator',
    interactionHint: 'Click vs Tab to compare',
    dos: [
      'Keep at least 3:1 contrast between the focus ring and surrounding surface.',
      'Offset the ring by 2px so button edges stay legible.',
    ],
    donts: [
      'Never write outline: none without a clear :focus-visible replacement.',
      'Do not leave clunky browser focus boxes stuck after mouse clicks.',
    ],
    codeSnippet: `:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
}`,
    tags: ['accessibility', 'focus', 'keyboard', 'css'],
  },
  {
    id: 'scroll-lock-no-shift',
    title: 'Scroll lock without shift',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Reserving scrollbar space with scrollbar-gutter: stable stops centered layouts from jumping when modals open.',
    whenToUse: 'Pages that open modals, drawers, or lightboxes on desktop browsers.',
    prompt: 'Add scrollbar-gutter: stable to the root scroll container so locking overflow: hidden when modals open causes zero horizontal layout jump.',
    timingSpec: '0px horizontal shift',
    interactionHint: 'Toggle lock & compare mode',
    dos: [
      'Set scrollbar-gutter: stable on html/body or scrollable panels.',
      'Verify on Windows/Linux where classic scrollbars occupy 15-17px.',
    ],
    donts: [
      'Do not blindly apply overflow: hidden without compensating for scrollbar width.',
      'Do not rely solely on macOS overlay scrollbars during QA.',
    ],
    codeSnippet: `html {
  scrollbar-gutter: stable;
}`,
    tags: ['scroll', 'layout-shift', 'modal', 'css'],
  },
  {
    id: 'scroll-shadow-sticky-header',
    title: 'Scroll-shadow sticky header',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Sticky table headers stay seamless at rest and fade in a subtle bottom line once rows scroll beneath.',
    whenToUse: 'Scrollable tables, sidebars, drawers, and modal bodies.',
    prompt: 'Show a subtle bottom divider/shadow on sticky headers only when scrollTop > 0 so resting panels stay clean without extra borders.',
    timingSpec: '160ms opacity transition',
    interactionHint: 'Scroll rows below',
    dos: [
      'Start with zero border at scrollTop === 0.',
      'Keep shadow very light so it implies depth without visual weight.',
    ],
    donts: [
      'Do not stack heavy 2px black dividers above scrollable lists.',
      'Do not forget an opaque background on sticky headers.',
    ],
    codeSnippet: `.sticky-head {
  position: sticky; top: 0; background: var(--surface);
  transition: box-shadow 160ms ease;
}
.sticky-head[data-stuck="true"] {
  box-shadow: 0 1px 0 var(--ring), 0 6px 12px -6px rgba(0,0,0,0.08);
}`,
    tags: ['scroll', 'sticky', 'header', 'depth'],
  },
  {
    id: 'instant-subsequent-tooltips',
    title: 'Instant subsequent tooltips',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Delays the first tooltip to prevent noise, then shows neighboring tooltips at 0ms while the user scans a toolbar.',
    whenToUse: 'Icon toolbars, formatting bars, side rails, and dense action strips.',
    prompt: 'Implement grouped tooltip warmup: apply a 450ms delay on the first tooltip hover, keep a warm window for ~500ms after leaving, and show subsequent sibling tooltips at 0ms.',
    timingSpec: 'First: 450ms delay · Subsequent: 0ms',
    interactionHint: 'Hover icons across bar',
    dos: [
      'Share a group-level warm boolean across adjacent buttons.',
      'Reset to the initial delay after the pointer leaves the toolbar for ~500ms.',
    ],
    donts: [
      'Do not make users wait 450ms on every single icon when scanning left to right.',
      'Do not flash tooltips immediately when a cursor briefly crosses the page.',
    ],
    codeSnippet: `const delay = groupWarm ? 0 : 450;
// Keep groupWarm=true for 500ms after pointerleave so adjacent hovers feel instant`,
    tags: ['tooltip', 'emil-kowalski', 'toolbar', 'latency', 'desktop'],
  },
  {
    id: 'checkbox-no-dead-zone',
    title: 'Zero checkbox/label dead zone',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Wraps checkbox and label inside one padded clickable surface so tapping the gap between them still toggles the box.',
    whenToUse: 'Settings rows, consent checkboxes, filter lists, and radio options.',
    prompt: 'Eliminate dead zones between checkboxes and their text labels by wrapping both inside a single <label> row with gap and full-row padding.',
    timingSpec: 'Continuous hit region · WCAG 2.5.8',
    interactionHint: 'Click gap between box & text',
    dos: [
      'Apply cursor: pointer and padding to the outer <label>, not only the text span.',
      'Keep vertical row height >= 36px on desktop and >= 44px on touch.',
    ],
    donts: [
      'Do not put margin-right on <input> outside a clickable label container.',
      'Do not force users to click the exact 14×14px checkbox square.',
    ],
    codeSnippet: `<label className="flex items-center gap-2.5 px-3 py-2 rounded-lg cursor-pointer">
  <input type="checkbox" />
  <span>Enable alerts</span>
</label>`,
    tags: ['checkbox', 'forms', 'vercel', 'a11y', 'hit-area'],
  },
  {
    id: 'url-synced-filter-state',
    title: 'URL-synced filter state',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Mirrors active tabs, search queries, and sort options into URL query params so reload and sharing keep the exact view.',
    whenToUse: 'Directories, dashboards, documentation search, tables, and multi-tab settings.',
    prompt: 'Store shareable filter, tab, and sort state inside URL search params (URLSearchParams / history.replaceState) so copying the URL or refreshing restores the identical view.',
    timingSpec: '0ms replaceState · zero scroll jump',
    interactionHint: 'Toggle filters & inspect URL',
    dos: [
      'Use replaceState for keystrokes so browser Back does not step through every letter.',
      'Omit default values to keep shared URLs short and clean.',
    ],
    donts: [
      'Do not keep critical list filters exclusively inside ephemeral React useState.',
      'Do not push a new history entry on every search character.',
    ],
    codeSnippet: `const params = new URLSearchParams(window.location.search);
if (filter === 'all') params.delete('status');
else params.set('status', filter);
history.replaceState(null, '', \`?\${params.toString()}\`);`,
    tags: ['url', 'state', 'vercel', 'navigation', 'sharing'],
  },
  {
    id: 'alignment-line-reduction',
    title: 'Alignment-line reduction',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Snaps icons, titles, subtitles, and badges onto 3 shared vertical rails instead of 6 scattered offsets so sidebars read calmly.',
    whenToUse: 'Sidebars, settings pages, dropdown panels, and dense toolbars that feel noisy despite being aligned.',
    prompt: 'Count the distinct vertical alignment rails in this sidebar or settings screen and snap icons, headings, body copy, and trailing badges onto at most 3 shared rails without deleting any content.',
    timingSpec: 'Static grid · 6 rails → 3 shared rails',
    interactionHint: 'Toggle 6 rails vs 3 rails',
    dos: [
      'Share identical left padding tokens across section headers and list rows.',
      'Align trailing badges and counters flush to one consistent right rail.',
    ],
    donts: [
      'Do not indent subtitles slightly differently from their section titles.',
      'Do not add extra divider lines to compensate for messy horizontal alignment.',
    ],
    codeSnippet: `/* Snap icons, labels, and badges to 3 shared rails */
.nav-row {
  display: grid;
  grid-template-columns: 20px 1fr auto;
  gap: 10px;
  align-items: center;
}`,
    tags: ['sidebar', 'alignment', 'grid', 'hierarchy', 'layout'],
  },
  {
    id: 'zero-flicker-hover-gaps',
    title: 'Zero-flicker sidebar hover gaps',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Eliminates hover blink-off dead zones between stacked rows or tabs by merging gap hit area directly onto adjacent items.',
    whenToUse: 'Sidebars, horizontal tab strips, vertical nav lists, and command menus.',
    prompt: 'Remove margin/gap dead zones between adjacent hoverable nav items: apply spacing as inner padding inside each button (or extend hit pseudo-elements) so hovering across rows never blinks off.',
    timingSpec: '0px hover dead zone',
    interactionHint: 'Sweep pointer vertically',
    dos: [
      'Use padding inside each item or negative margin compensation to keep visual rhythm.',
      'Animate hover highlights cleanly with crisp color shifts.',
    ],
    donts: [
      'Do not put 8px unhovered flex gaps between rows when using shared hover indicators.',
      'Do not force slow hover transitions to disguise flickering dead space.',
    ],
    codeSnippet: `/* Visual gap via inner padding or ::after hitbox bridging the spacing */
.nav-item { position: relative; }
.nav-item::after { content: ''; position: absolute; inset: -3px 0; }`,
    tags: ['sidebar', 'hover', 'ergonomics', 'navigation', 'tabs'],
  },
  {
    id: 'details-fragment-deep-link',
    title: 'Native <details> fragment deep-link',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Links directly to an id placed inside a collapsed <details> panel so native browser navigation opens the accordion without JS glue.',
    whenToUse: 'FAQs, help docs, policy disclosures, and settings pages with shareable answers.',
    prompt: 'Put stable fragment id attributes on content INSIDE <details> elements (not on <details> itself) so clicking href="#answer-id" expands the closed disclosure natively.',
    timingSpec: 'Zero JS hashchange listener',
    interactionHint: 'Click Jump to refund link',
    dos: [
      'Place the target id on the inner paragraph or heading inside <details>.',
      'Keep collapsed answer DOM present so search-in-page and fragment links work.',
    ],
    donts: [
      'Do not lazy-mount FAQ text on click if users expect deep links to work.',
      'Do not write brittle manual hashchange listeners where native <details> suffices.',
    ],
    codeSnippet: `<a href="#refund-answer">Jump to refund policy</a>
<details>
  <summary>Refund policy</summary>
  <p id="refund-answer">Full refund within 30 days.</p>
</details>`,
    tags: ['accordion', 'html', 'deep-link', 'accessibility', 'navigation'],
  },
  {
    id: 'brushing-and-linking',
    title: 'Brushing & linking across panels',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Hovering a chart bar highlights its matching table row at 0ms — and vice versa — linking visual summaries to exact records.',
    whenToUse: 'Analytics dashboards, AI citation panes, budget tools, and map/list explorers.',
    prompt: 'Share a single activeId state between visual summaries (bars, pins, citations) and detail rows so hovering either side highlights its counterpart instantaneously.',
    timingSpec: '0ms linked state highlight',
    interactionHint: 'Hover bars or rows',
    dos: [
      'Support keyboard focus alongside pointer hover for linked highlighting.',
      'Dim non-matching siblings slightly instead of flashing bright neon outlines.',
    ],
    donts: [
      'Do not lock linked state permanently after pointerleave unless clicked.',
      'Do not force users to read legends to match chart bars to rows.',
    ],
    codeSnippet: `const [activeId, setActiveId] = useState<string | null>(null);
// Both bar and row call onPointerEnter={() => setActiveId(id)}`,
    tags: ['dashboard', 'charts', 'hover', 'ergonomics', 'ai'],
  },
  {
    id: 'notion-slash-command-menu',
    title: 'Caret-anchored slash menu (/)',
    category: 'navigation-ergonomics',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Opens a filterable inline command popover right beneath the composer when typing /, supporting Arrow Up/Down and Enter insertion.',
    whenToUse: 'Block editors, AI chat composers, note apps, and markdown writing tools.',
    prompt: 'Implement a Notion-style slash command menu: detect "/" followed by filter letters, anchor a compact floating popover directly to the input/caret with transform-origin top-left, support ArrowUp/ArrowDown/Enter/Escape without losing input focus, and replace the "/query" token cleanly when an item is inserted.',
    timingSpec: '140ms ease-out · keyboard-first',
    interactionHint: 'Type / or click trigger',
    dos: [
      'Filter options live as the user types immediately after /.',
      'Close cleanly on Escape, Backspace past /, or outside click.',
    ],
    donts: [
      'Do not steal focus away from the text input while arrowing through suggestions.',
      'Do not trap users when no command matches — offer dismiss on Space or Enter.',
    ],
    codeSnippet: `if (value.includes('/')) {
  const q = value.slice(value.lastIndexOf('/') + 1).toLowerCase();
  setMatches(BLOCKS.filter(b => b.label.toLowerCase().includes(q)));
}`,
    tags: ['notion', 'slash', 'editor', 'command', 'keyboard', 'menu', 'ai'],
  },
];
