import type { CatalogItem } from '../../types/catalog';

const SRC_T1 = {
  creator: '@charles.unemployed',
  label: '10 High Craft Transitions',
  url: 'https://www.tiktok.com/@charles.unemployed/video/7724463910245502260',
};
const SRC_T2 = {
  creator: '@charles.unemployed',
  label: '10 Insane Transitions',
  url: 'https://www.tiktok.com/@charles.unemployed/video/7724048195365424385',
};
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
const SRC_T10 = {
  creator: '@charles.unemployed',
  label: '10 High Craft UI Effects',
  url: 'https://www.tiktok.com/@charles.unemployed/video/7725523991057714452',
};

export const SPATIAL_MOTION_ITEMS: CatalogItem[] = [
  {
    id: 'arc-paths',
    title: 'Arc paths',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Elements fly along a curved arc by giving X and Y different easing curves.',
    whenToUse: 'Add-to-cart thumbnails, bookmark pins, and saving items into a dock icon.',
    prompt: 'Animate this item along a curved arc path into the target cart badge by applying linear timing to translateX and cubic-bezier(0.2, 0.9, 0.4, 1.3) or quadratic Bezier motion to translateY.',
    timingSpec: '520ms · X: ease-in-out · Y: arc lift curve',
    interactionHint: 'Toggle Arc / Straight & add',
    dos: [
      'Split horizontal and vertical transforms on nested wrappers for pure CSS arcs.',
      'Pop the destination badge briefly on arrival.',
    ],
    donts: [
      'Do not fly objects slower than 650ms or the action feels sluggish.',
      'Do not block clicking Add again while the previous item flies.',
    ],
    codeSnippet: `.fly-x { transition: transform 520ms cubic-bezier(0.25, 0.46, 0.45, 0.94); }
.fly-y { transition: transform 520ms cubic-bezier(0.18, -0.45, 0.4, 1.0); }
@media (prefers-reduced-motion: reduce) {
  .fly-x, .fly-y { transition-duration: 0.01ms; }
}`,
    tags: ['arc', 'bezier', 'cart', 'spatial'],
    source: SRC_T1,
  },
  {
    id: 'staggered-fade-in',
    title: 'Staggered fade-in',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Reveals headline words or sibling list items sequentially with tight 30–55ms steps (capped at 300ms total).',
    whenToUse: 'Short hero headlines, dropdown groups, radial menus, and compact card reveals.',
    prompt: 'Stagger sibling items or headline words with transition-delay: calc(var(--i) * 40ms) (30-50ms step, capped around 300ms total). Combine opacity 0->1, translateY(6px->0), and optional blur(4px->0) on short headings; disable blur and offsets under prefers-reduced-motion.',
    timingSpec: '220-360ms each · 30-55ms step (cap 300ms)',
    interactionHint: 'Toggle Headline / List & replay',
    dos: [
      'Keep stagger steps tight (30-50ms) and cap total sequence wait at ~300ms.',
      'Reserve blur-fade reveals for short phrases under 16 words.',
    ],
    donts: [
      'Do not stagger 40 rows by 80ms (3+ seconds wait).',
      'Do not leave text invisible if JS fails to run.',
    ],
    codeSnippet: `.stagger-item {
  transition: opacity 280ms ease-out, transform 280ms cubic-bezier(0.22, 1, 0.36, 1), filter 280ms ease-out;
  transition-delay: calc(min(var(--i), 6) * 45ms);
}
.is-hidden .stagger-item { opacity: 0; transform: translateY(6px); filter: blur(4px); }
@media (prefers-reduced-motion: reduce) {
  .stagger-item { transition-delay: 0ms; filter: none; transform: none; }
}`,
    tags: ['stagger', 'text', 'list', 'menu', 'blur', 'reveal'],
    source: SRC_T9,
  },
  {
    id: 'genie-effect',
    title: 'Genie effect',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'A window or note panel compresses and pulls straight into its corner dock icon.',
    whenToUse: 'Minimizing floating tools, chat widgets, and picture-in-picture panels.',
    prompt: 'Animate this panel with a genie-style minimize transition anchored at transform-origin: bottom right, scaling down with subtle skew toward its dock icon.',
    timingSpec: '320ms · cubic-bezier(0.4, 0, 0.2, 1)',
    interactionHint: 'Click Minimize / Dock icon',
    dos: [
      'Anchor transform-origin exactly to the dock button location.',
      'Keep the dock icon highlighted so the user knows where the panel went.',
    ],
    donts: [
      'Do not shrink to the viewport center when the trigger is in a corner.',
      'Do not run long multi-second distortion warps.',
    ],
    codeSnippet: `.panel {
  transform-origin: bottom right;
  transition: transform 320ms cubic-bezier(0.4, 0, 0.2, 1), opacity 240ms ease;
}
.panel.minimized { transform: translate(24px, 24px) scale(0.12) skewX(-18deg); opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .panel { transition: opacity 140ms ease; }
  .panel.minimized { transform: none; }
}`,
    tags: ['minimize', 'dock', 'window', 'origin'],
    source: SRC_T1,
  },
  {
    id: 'physics-drag-and-drop',
    title: 'Physics drag and drop',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'A dragged card leans dynamically based on horizontal pointer velocity before snapping into the drop zone.',
    whenToUse: 'Kanban boards, photo uploads, inbox triage, and deck interactions.',
    prompt: 'Add velocity-based tilt to this draggable card: compute pointer vx = dx / dt, map to rotate(clamp(vx * 8, -14, 14)deg), and highlight the drop target on overlap.',
    timingSpec: 'Drag: 0ms lag · Release: 280ms spring settle',
    interactionHint: 'Drag card · compare Flat',
    dos: [
      'Smooth or clamp rotation between -14deg and +14deg.',
      'Always capture the pointer with setPointerCapture for reliable dragging.',
    ],
    donts: [
      'Do not spin cards wildly on fast flicks.',
      'Do not skip keyboard or click-to-move alternatives in real apps.',
    ],
    codeSnippet: `const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const tilt = reduce ? 0 : Math.max(-14, Math.min(14, velocityX * 14));
card.style.transform = \`translate(\${x}px, \${y}px) rotate(\${tilt}deg) scale(\${reduce ? 1 : 1.03})\`;`,
    tags: ['drag', 'physics', 'tilt', 'velocity'],
    source: SRC_T2,
  },
  {
    id: 'gap-opening-reorder',
    title: 'Gap-opening reorder',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Dragging a list row causes neighboring rows to slide smoothly apart and open a clear drop slot.',
    whenToUse: 'Sortable task lists, playlist editors, and priority queues.',
    prompt: 'Build a gap-opening reorderable list: elevate the dragged row, track its target index, and translate sibling rows smoothly by ±rowHeight to open the drop gap.',
    timingSpec: '200ms · cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Drag row · compare Instant',
    dos: [
      'Animate sibling displacement with transform only (zero reflow).',
      'Elevate the active row slightly with shadow and scale(1.02).',
    ],
    donts: [
      'Do not snap neighboring items instantaneously without motion.',
      'Do not forget touch-action: none on the drag handle.',
    ],
    codeSnippet: `// Each non-dragged row computes its visual slot shift
const shiftY = getVisualShift(index, fromIdx, overIdx) * ROW_HEIGHT;
row.style.transform = \`translateY(\${shiftY}px)\`;
/* @media (prefers-reduced-motion: reduce) { .reorder-row { transition-duration: 0.01ms; } } */`,
    tags: ['reorder', 'sortable', 'drag', 'list'],
    source: SRC_T9,
  },
  {
    id: 'bending-photo-zoom',
    title: 'Bending photo zoom',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'A photo card subtly curves in 3D perspective as it scales up on click or tap.',
    whenToUse: 'Media galleries, album covers, and editorial hero thumbnails.',
    prompt: 'Add a subtle bending zoom on click/tap: animate perspective(800px) rotateX(6deg) -> rotateX(0deg) while scaling from 1 to 1.22 with ease-out.',
    timingSpec: '360ms · cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Click photo card',
    dos: [
      'Keep perspective tilt subtle (4-8deg) so images stay crisp.',
      'Pair with crisp shadow depth growth while zoomed.',
    ],
    donts: [
      'Do not distort text-heavy screenshots with strong 3D skew.',
      'Do not clip the zoomed edge harshly without enough stage margin.',
    ],
    codeSnippet: `.photo-card {
  transition: transform 360ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 360ms ease;
}
.photo-card[data-zoomed="true"] {
  transform: perspective(700px) rotateX(0deg) scale(1.22);
}
@media (prefers-reduced-motion: reduce) {
  .photo-card { transition: opacity 160ms ease; }
  .photo-card[data-zoomed="true"] { transform: scale(1.06); }
}`,
    tags: ['photo', 'zoom', 'perspective', '3d'],
    source: SRC_T9,
  },
  {
    id: 'blurred-page-slide',
    title: 'Blurred page slide',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Sub-views glide horizontally with brief directional motion blur during mid-flight travel.',
    whenToUse: 'Step wizards, nested settings navigation, and tabbed card carousels.',
    prompt: 'Animate view transitions with a blurred slide: cross-translate outgoing and incoming panels while applying filter: blur(4px) briefly mid-transition.',
    timingSpec: '280ms · cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Click Next / Back',
    dos: [
      'Keep blur subtle (3-6px) and return to blur(0px) sharply at rest.',
      'Respect forward vs. backward slide direction.',
    ],
    donts: [
      'Do not keep blur active on resting text.',
      'Do not animate large full-4K canvases with heavy CSS blur filters.',
    ],
    codeSnippet: `.view-enter { opacity: 0; transform: translateX(28px); filter: blur(4px); }
.view-active { opacity: 1; transform: translateX(0); filter: blur(0); }
@media (prefers-reduced-motion: reduce) {
  .view-enter { transform: none; filter: none; }
}`,
    tags: ['slide', 'blur', 'navigation', 'wizard'],
    source: SRC_T9,
  },
  {
    id: 'ease-out-resize',
    title: 'Ease-out resize',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'A container resizes rapidly at first and decelerates smoothly before coming to rest.',
    whenToUse: 'Expanding cards, inline editors, and dynamic alert panels.',
    prompt: 'Animate container resizing with a strong ease-out curve cubic-bezier(0.16, 1, 0.3, 1) over 360ms so it starts fast and glides to a stop.',
    timingSpec: '360ms · cubic-bezier(0.16, 1, 0.3, 1)',
    interactionHint: 'Click Animate',
    dos: [
      'Start fast so the interface feels instantly responsive.',
      'Prevent inner text reflow flicker during width transitions.',
    ],
    donts: [
      'Do not use linear easing on container size changes.',
      'Do not wait 700ms+ for a simple panel toggle.',
    ],
    codeSnippet: `.card-resize {
  transition: width 360ms cubic-bezier(0.16, 1, 0.3, 1), height 360ms cubic-bezier(0.16, 1, 0.3, 1);
}
@media (prefers-reduced-motion: reduce) {
  .card-resize { transition-duration: 0.01ms; }
}`,
    tags: ['resize', 'ease-out', 'layout', 'card'],
    source: SRC_T2,
  },
  {
    id: 'gravity-dissolve',
    title: 'Gravity dissolve',
    category: 'spatial-motion',
    renderMode: 'canvas',
    origin: 'tiktok',
    summary: 'Deleting a photo samples its canvas pixels into particles that fall away under gravity.',
    whenToUse: 'Playful delete actions, creative media apps, and signature product moments.',
    prompt: 'Build a canvas gravity-dissolve effect: sample the rendered image into a grid of colored particles and integrate downward velocity + gravity (vy += g * dt) with alpha fade.',
    timingSpec: 'rAF canvas loop · ~900ms fall + Restore button',
    interactionHint: 'Click Delete (×)',
    dos: [
      'Use coarse pixel blocks (4-6px) so particle count stays fast at 60fps.',
      'Provide an immediate Undo or Restore path.',
    ],
    donts: [
      'Do not run particle physics over critical financial delete flows.',
      'Do not leak requestAnimationFrame loops after unmount.',
    ],
    codeSnippet: `for (const p of particles) {
  p.vy += 0.42;        // gravity acceleration
  p.x += p.vx;
  p.y += p.vy;
  p.alpha -= 0.018;
}`,
    tags: ['canvas', 'particles', 'gravity', 'delete'],
    source: SRC_T9,
  },
  {
    id: 'view-transitions',
    title: 'View transitions',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Uses the browser View Transitions API (with fallback) to morph a card between list and detail states.',
    whenToUse: 'Gallery-to-detail navigation, filter rearrangements, and route changes.',
    prompt: 'Wrap state changes in document.startViewTransition(() => updateState()) when supported, assigning matching view-transition-name values with a graceful fallback.',
    timingSpec: '260ms · browser compositor morph',
    interactionHint: 'Click card to expand',
    dos: [
      'Feature-detect document.startViewTransition before calling it.',
      'Ensure view-transition-name values are unique in the DOM at any instant.',
    ],
    donts: [
      'Do not crash browsers that lack startViewTransition support.',
      'Do not wrap rapid slider drags inside startViewTransition.',
    ],
    codeSnippet: `if ('startViewTransition' in document) {
  document.startViewTransition(() => setExpanded(prev => !prev));
} else {
  setExpanded(prev => !prev);
}`,
    tags: ['view-transition', 'morph', 'navigation', 'browser-api'],
    source: SRC_T5,
  },
  {
    id: 'swipe-to-dismiss-sheets',
    title: 'Swipe-to-dismiss sheets',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'A mobile bottom sheet follows pointer drag downward and dismisses past threshold or springs back.',
    whenToUse: 'Mobile action sheets, filter drawers, and quick detail overlays.',
    prompt: 'Add swipe-to-dismiss to this bottom sheet: track vertical pointer delta while dragging down, resist upward drag, dismiss past 72px or velocity, else spring back.',
    timingSpec: 'Drag: 0ms · Snap/dismiss: 240ms ease-out',
    interactionHint: 'Drag sheet handle down',
    dos: [
      'Show a subtle pill drag handle at the top edge.',
      'Fade the backdrop opacity proportionally to drag distance.',
    ],
    donts: [
      'Do not hijack internal scroll content; swipe from handle or top boundary.',
      'Do not leave users without a visible close button for desktop/keyboard.',
    ],
    codeSnippet: `const offset = dy > 0 ? dy : dy * 0.15; // rubber-band upward drag
if (offset > 72) dismiss();
else resetWithSpring();`,
    tags: ['mobile', 'sheet', 'swipe', 'gesture'],
    source: SRC_T5,
  },
  {
    id: 'interruptible-animations',
    title: 'Interruptible animations',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Rapidly changing targets retarget smoothly mid-flight instead of freezing or snapping awkwardly.',
    whenToUse: 'Tabs, active indicators, hover menus, and fast keyboard navigation.',
    prompt: 'Use interruptible CSS transitions (or spring physics) instead of locked keyframe animations so rapid clicks retarget smoothly from the element current position.',
    timingSpec: '320ms · retargets from live matrix',
    interactionHint: 'Click fast · test Queued',
    dos: [
      'Use CSS transitions on transform for instant mid-flight retargeting.',
      'Compare rapid taps during implementation to verify zero jitter.',
    ],
    donts: [
      'Do not disable pointer input until an animation finishes.',
      'Do not restart keyframes from 0% when a user changes target mid-way.',
    ],
    codeSnippet: `/* Transitions interpolate smoothly from the current computed transform */
.pill { transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1); }`,
    tags: ['interruptible', 'transition', 'responsiveness', 'tabs'],
    source: SRC_T5,
  },
  {
    id: 'predictive-back',
    title: 'Predictive back',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Dragging from the left edge shrinks the current screen and peeks the previous screen underneath.',
    whenToUse: 'Mobile web apps, embedded drawers, and multi-step detail stacks.',
    prompt: 'Build a predictive back gesture: drag from the left edge to translate and scale down the foreground screen while brightening and translating the previous view behind it.',
    timingSpec: 'Gesture-driven · release threshold 42%',
    interactionHint: 'Drag from left edge',
    dos: [
      'Scale down the active page subtly (1 -> 0.88) as the user swipes.',
      'Give immediate tactile visual preview of where back leads.',
    ],
    donts: [
      'Do not trigger destructive form discards without confirmation.',
      'Do not conflict with native horizontal carousels.',
    ],
    codeSnippet: `foreground.style.transform = \`translateX(\${dx}px) scale(\${1 - p * 0.1})\`;
background.style.transform = \`translateX(\${-24 + p * 24}px)\`;`,
    tags: ['mobile', 'gesture', 'navigation', 'back'],
    source: SRC_T5,
  },
  {
    id: 'scroll-reveal',
    title: 'Scroll reveal',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Sections fade and settle upward once when scrolled into view via IntersectionObserver.',
    whenToUse: 'Long landing pages, case studies, and editorial showcases.',
    prompt: 'Animate sections into view once using IntersectionObserver (threshold: 0.2): fade from opacity 0, translateY(14px) to rest and unobserve after reveal.',
    timingSpec: '380ms · cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Scroll & switch style',
    dos: [
      'Call observer.unobserve(entry.target) after revealing once.',
      'Keep travel short (10-16px) so content stays readable fast.',
    ],
    donts: [
      'Do not re-hide sections every time the user scrolls past.',
      'Do not hide above-the-fold hero content behind scroll observers.',
    ],
    codeSnippet: `const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) {
    e.target.dataset.visible = 'true';
    io.unobserve(e.target);
  }
}, { threshold: 0.2 });
/* @media (prefers-reduced-motion: reduce) { [data-reveal] { opacity: 1; transform: none; } } */`,
    tags: ['scroll', 'intersection-observer', 'reveal', 'landing'],
    source: SRC_T4,
  },
  {
    id: 'tilt-card',
    title: 'Tilt card',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Pointer position rotates the card in 3D space with a subtle specular light reflection.',
    whenToUse: 'Featured showcase cards, membership passes, and product previews.',
    prompt: 'Add a 3D tilt card effect: map pointer position inside the card to rotateX/rotateY (±10deg) with perspective(700px) and a subtle radial sheen.',
    timingSpec: 'Move: 90ms · Reset: 360ms ease-out',
    interactionHint: 'Move pointer across card',
    dos: [
      'Keep maximum tilt under 12 degrees for calm realism.',
      'Reset cleanly to 0deg on pointerleave.',
    ],
    donts: [
      'Do not tilt data-heavy interactive forms or spreadsheets.',
      'Do not apply harsh white glare that ruins text contrast.',
    ],
    codeSnippet: `const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const rx = reduce ? 0 : (0.5 - py) * 18;
const ry = reduce ? 0 : (px - 0.5) * 18;
card.style.transform = \`perspective(700px) rotateX(\${rx}deg) rotateY(\${ry}deg)\`;`,
    tags: ['3d', 'tilt', 'perspective', 'card'],
    source: SRC_T4,
  },
  {
    id: 'sticky-frosted-nav',
    title: 'Sticky frosted-glass nav',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'The top bar shrinks slightly and adds a translucent backdrop blur once content scrolls underneath.',
    whenToUse: 'App headers, documentation navs, and sticky toolbars.',
    prompt: 'Create a sticky header that transitions height (56px -> 44px), semi-transparent surface, backdrop-filter: blur(12px), and a bottom hairline ring once scrollTop > 16.',
    timingSpec: '200ms · ease-out',
    interactionHint: 'Scroll · compare Static',
    dos: [
      'Use opaque-enough background alpha (0.78-0.88) so scrolled text never hurts nav legibility.',
      'Keep scrollTop listener passive or lightweight.',
    ],
    donts: [
      'Do not shrink header height with huge layout shifts underneath.',
      'Do not apply heavy blur to dozens of overlapping layers.',
    ],
    codeSnippet: `.nav[data-scrolled="true"] {
  height: 44px;
  backdrop-filter: blur(12px);
  background: color-mix(in srgb, var(--surface) 82%, transparent);
  box-shadow: 0 1px 0 var(--ring);
}
@media (prefers-reduced-motion: reduce) { .nav { transition-duration: 0.01ms; } }`,
    tags: ['nav', 'sticky', 'blur', 'scroll'],
    source: SRC_T4,
  },
  {
    id: 'back-to-top-button',
    title: 'Back to top button',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'A compact return button fades in only after the user scrolls past a sensible depth.',
    whenToUse: 'Long articles, catalog galleries, and infinite feeds.',
    prompt: 'Show a floating back-to-top button once scrollTop exceeds threshold (e.g., 160px in contained view, 600px on full page); hide when near top and scroll smoothly on click.',
    timingSpec: '200ms · ease-out fade + translateY',
    interactionHint: 'Scroll down, click ↑',
    dos: [
      'Use pointer-events: none when hidden so invisible buttons never capture clicks.',
      'Place it consistently away from mobile bottom nav bars.',
    ],
    donts: [
      'Do not show the button when already at the top of the page.',
      'Do not bounce the arrow endlessly.',
    ],
    codeSnippet: `.to-top {
  opacity: 0; transform: translateY(8px); pointer-events: none;
  transition: opacity 200ms ease, transform 200ms ease;
}
.to-top[data-visible="true"] { opacity: 1; transform: translateY(0); pointer-events: auto; }`,
    tags: ['scroll', 'navigation', 'button', 'utility'],
    source: SRC_T4,
  },
  {
    id: 'custom-cursor',
    title: 'Custom cursor',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'A responsive custom pointer ring expands and swaps context labels over interactive zones.',
    whenToUse: 'Creative portfolios or interactive visual sandboxes — scoped carefully.',
    prompt: 'Create a lightweight custom cursor ring that tracks pointer position smoothly via transform: translate3d, expands over interactive targets, and hides on touch devices.',
    timingSpec: 'rAF lerp or 90ms transform follow',
    interactionHint: 'Move pointer inside box',
    dos: [
      'Keep native pointer usable inside forms, inputs, and text selection areas.',
      'Disable on @media (pointer: coarse).',
    ],
    donts: [
      'Do not hijack the cursor in productivity tools, checkouts, or dashboards.',
      'Do not add lag above 120ms; it feels broken.',
    ],
    codeSnippet: `.custom-cursor {
  position: fixed; top: 0; left: 0;
  pointer-events: none;
  z-index: 999;
  transition: width 160ms ease-out, height 160ms ease-out, opacity 120ms ease;
}
/* Update via rAF: cursorEl.style.transform = translate3d(x, y, 0) translate(-50%, -50%) */
@media (pointer: coarse), (prefers-reduced-motion: reduce) {
  .custom-cursor { display: none; }
}`,
    tags: ['cursor', 'pointer', 'interactive', 'portfolio'],
    source: SRC_T4,
  },
  {
    id: 'asymmetric-enter-exit',
    title: 'Asymmetric enter/exit timing',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Overlays open with deliberate polish (240ms) and close faster (130ms) so the UI feels nimble.',
    whenToUse: 'Popovers, modals, drawers, tooltips, and menus.',
    prompt: 'Apply asymmetric timing to all overlays: slower ease-out entrances (220-260ms) and ~40% faster ease-in exits (120-150ms).',
    timingSpec: 'Enter: 240ms ease-out · Exit: 130ms ease-in',
    interactionHint: 'Click Toggle popovers',
    dos: [
      'Give exits zero bounce and short duration.',
      'Compare side-by-side when tuning motion tokens.',
    ],
    donts: [
      'Do not leave exits dragging at 350-500ms.',
      'Do not use identical slow cubic-beziers for both open and close.',
    ],
    codeSnippet: `.popover-enter { transition: transform 240ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out; }
.popover-exit  { transition: transform 130ms ease-in, opacity 110ms ease-in; }
@media (prefers-reduced-motion: reduce) {
  .popover-enter, .popover-exit { transition: opacity 120ms ease; transform: none; }
}`,
    tags: ['timing', 'easing', 'popover', 'asymmetric'],
  },
  {
    id: 'origin-aware-popover',
    title: 'Origin-aware popover scaling',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Menus scale out from their exact trigger button instead of popping awkwardly from the center.',
    whenToUse: 'Dropdowns, context menus, profile menus, and floating tooltips.',
    prompt: 'Set transform-origin on this popover to match its anchor corner (e.g., top right for a top-right trigger) so scale(0.92 -> 1) emerges directly from the button.',
    timingSpec: '180ms · cubic-bezier(0.16, 1, 0.3, 1)',
    interactionHint: 'Compare origin and click trigger',
    dos: [
      'Match transform-origin dynamically if the menu flips near viewport edges.',
      'Start scale near 0.92-0.95 rather than 0.',
    ],
    donts: [
      'Do not scale dropdowns from center when anchored to a button edge.',
      'Do not scale from 0; it feels jerky and slow.',
    ],
    codeSnippet: `.menu {
  transform-origin: top right;
  transition: opacity 160ms ease, transform 180ms cubic-bezier(0.16, 1, 0.3, 1);
}
@media (prefers-reduced-motion: reduce) {
  .menu { transform: none; transition: opacity 120ms ease; }
}`,
    tags: ['popover', 'origin', 'dropdown', 'scale'],
  },
  {
    id: 'spring-vs-easing-curves',
    title: 'Spring vs. easing curves',
    category: 'spatial-motion',
    renderMode: 'canvas',
    origin: 'curated',
    summary: 'Interactive canvas curve plotter comparing linear, ease-out, spring overshoot, and ease-in-out across Slide, Pop, and Drawer previews.',
    whenToUse: 'Selecting the right motion curve before implementing a new component.',
    prompt: 'Use ease-out (cubic-bezier(0.16, 1, 0.3, 1)) for entrances and state changes, ease-in for exits, spring overshoot sparingly for tactile controls, and reserve linear for spinners/progress.',
    timingSpec: '720ms canvas curve plot',
    interactionHint: 'Pick curve or scenario',
    dos: [
      'Default to ease-out for almost every UI movement.',
      'Use linear only for constant-rate spinners, timers, or color cycles.',
    ],
    donts: [
      'Do not animate modals or drawers with linear timing.',
      'Do not use bouncy springs on serious financial alerts.',
    ],
    codeSnippet: `:root {
  --ease-linear: linear;                        /* spinners, timers, progress */
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);    /* entrances, state changes */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);        /* exits (~40% faster) */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1); /* tactile toggles only */
}
@media (prefers-reduced-motion: reduce) {
  :root { --ease-out: linear; --ease-spring: linear; }
}`,
    tags: ['easing', 'spring', 'linear', 'playbook'],
  },
  {
    id: 'shared-element-flip',
    title: 'Shared-element FLIP morph',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Measures First and Last bounding rects, Inverts with transform, and Plays smoothly to rest at 60fps.',
    whenToUse: 'Expanding list cards into details or moving selected items between containers.',
    prompt: 'Animate this card transition using the FLIP technique: capture getBoundingClientRect() before and after layout change, apply inverse translate/scale at 0ms, then transition to identity on the next frame.',
    timingSpec: '300ms · cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Click any tile',
    dos: [
      'Apply transform-origin: top left so rect deltas calculate cleanly.',
      'Fall back cleanly if rect widths are zero.',
    ],
    donts: [
      'Do not animate width/height/top/left directly during card morphs.',
      'Do not skip requestAnimationFrame between invert and play.',
    ],
    codeSnippet: `const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) {
  const dx = first.left - last.left, dy = first.top - last.top;
  el.style.transform = \`translate(\${dx}px, \${dy}px) scale(\${first.width / last.width})\`;
  requestAnimationFrame(() => { el.style.transition = 'transform 300ms ease-out'; el.style.transform = 'none'; });
}`,
    tags: ['flip', 'shared-element', 'morph', 'layout'],
  },
  {
    id: 'reduced-motion-fallback',
    title: 'Reduced-motion fallback',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Replaces large slides and bounces with a gentle opacity crossfade when reduced motion is active.',
    whenToUse: 'Every app that ships movement, parallax, auto-cycling, or scale transitions.',
    prompt: 'Wrap spatial motion inside @media (prefers-reduced-motion: no-preference), and provide instant or subtle opacity-only fallbacks for prefers-reduced-motion: reduce.',
    timingSpec: 'Standard: 320ms slide · Reduced: 140ms fade',
    interactionHint: 'Toggle Reduced motion & Trigger',
    dos: [
      'Preserve state clarity with subtle opacity or border highlights.',
      'Test key transitions with OS reduced-motion enabled.',
    ],
    donts: [
      'Do not turn off helpful focus rings or loading indicators entirely.',
      'Do not keep parallax or spinning decorations running under reduce mode.',
    ],
    codeSnippet: `@media (prefers-reduced-motion: reduce) {
  .animated-panel { transition: opacity 140ms ease !important; transform: none !important; }
}`,
    tags: ['accessibility', 'a11y', 'reduced-motion', 'css'],
  },
  {
    id: 'progressive-blur-header',
    title: 'Progressive multi-layer blur',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Stacks masked backdrop-filter layers so scrolled content fades smoothly into blur without a sharp header seam.',
    whenToUse: 'Hero overlays, photo cards, mobile top bars, and editorial sticky headers.',
    prompt: 'Replace a hard-edged sticky blur box with a progressive blur header using layered backdrop-filter masks (linear-gradient transparent -> black) fading softly into content.',
    timingSpec: 'Static compositor blur mask',
    interactionHint: 'Scroll cards underneath',
    dos: [
      'Layer 2–3 subtle blur steps (2px, 6px, 12px) with overlapping vertical masks.',
      'Keep header text crisp above the masked blur layers.',
    ],
    donts: [
      'Do not span massive heavy blur stacks over entire 4K dashboards.',
      'Do not use progressive blur on low-power pages where solid bg is clearer.',
    ],
    codeSnippet: `.prog-blur {
  backdrop-filter: blur(12px);
  -webkit-mask-image: linear-gradient(to bottom, black 35%, transparent 100%);
  mask-image: linear-gradient(to bottom, black 35%, transparent 100%);
}
@media (prefers-reduced-transparency: reduce) {
  .prog-blur { backdrop-filter: none; background: var(--surface); }
}`,
    tags: ['blur', 'scroll', 'header', 'apple', 'rauno'],
  },
  {
    id: 'before-after-slider',
    title: 'Before / after comparison slider',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'A draggable vertical clip divider reveals Before vs. After states seamlessly, with optional velocity-driven follow-through spring curvature while dragging.',
    whenToUse: 'Design case studies, image editors, unslop showcases, and feature demos.',
    prompt: 'Build an accessible before/after comparison slider using clip-path driven by pointer drag and a full-overlay keyboard <input type="range">. Optionally add follow-through spring curvature: track horizontal drag velocity via a requestAnimationFrame critically damped spring so the top and bottom edges of an SVG <clipPath clipPathUnits="objectBoundingBox"> quadratic Bezier divider lag subtly behind the midpoint handle while dragging and settle straight when paused. Respect prefers-reduced-motion: reduce by keeping the divider straight.',
    timingSpec: '0ms midpoint tracking · spring lag settle',
    interactionHint: 'Drag handle · compare Rigid',
    dos: [
      'Use clip-path instead of changing image width so inner pixels never squash.',
      'Pair pointer drag with a real range slider for keyboard/screen-reader parity.',
      'Use React useId() for SVG <clipPath> IDs so multiple sliders on one page never collide.',
    ],
    donts: [
      'Do not stretch or reflow the clipped layer as the handle moves.',
      'Do not hide which side is Before vs. After.',
    ],
    codeSnippet: `// Follow-through curve: midpoint tracks cursor while top/bottom lag by spring bend
const edgeX = clamp((pct - bend * 0.55) / 100, 0.04, 0.96);
const midX = pct / 100;
const ctrlX = clamp(2 * midX - edgeX, 0, 1);
const d = \`M 0 0 L \${edgeX} 0 Q \${ctrlX} 0.5 \${edgeX} 1 L 0 1 Z\`;
// Apply clipPath: url(#uniqueId) (or inset(0 calc(100% - var(--pos)) 0 0) for rigid / reduced-motion)`,
    tags: ['slider', 'compare', 'clip-path', 'showcase', 'follow-through', 'spring', 'curve'],
  },
  {
    id: 'animated-beam-flow',
    title: 'Animated beam data flow',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'A quiet luminous dash travels along a clean 3-node SVG path to illustrate live pipeline flow.',
    whenToUse: 'Architecture diagrams, AI tool-call pipelines, and integration overviews.',
    prompt: 'Render a subtle 3-node SVG pipeline beam using stroke-dasharray: 12 52 and animated stroke-dashoffset over 1.4s linear infinite, respecting prefers-reduced-motion.',
    timingSpec: '1.4s linear infinite (paused on reduce)',
    interactionHint: 'Observe live flow',
    dos: [
      'Keep node count low (3–5 nodes max) with calm hairline connector tracks.',
      'Use a single restrained accent stroke on top of a muted base line.',
    ],
    donts: [
      'Do not build 15-node glowing spaghetti charts.',
      'Do not strobe beams faster than 1s.',
    ],
    codeSnippet: `.beam { stroke-dasharray: 12 52; animation: beam-flow 1.4s linear infinite; }
@keyframes beam-flow { from { stroke-dashoffset: 64; } to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) {
  .beam { animation: none; stroke-dashoffset: 24; }
}`,
    tags: ['svg', 'diagram', 'ai', 'pipeline', 'flow'],
  },
  {
    id: 'marquee-edge-fade',
    title: 'Infinite ticker with edge fade',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Smooth horizontal loop with soft transparent edge masks that pauses cleanly on hover.',
    whenToUse: 'Partner logo strips, short testimonial quotes, or supported integration bars.',
    prompt: 'Build a seamless CSS marquee: duplicate the track items once, animate translateX(0 -> -50%) linearly, apply horizontal mask-image edge fades, and pause on hover and reduced-motion.',
    timingSpec: '12s linear infinite · pause on hover',
    interactionHint: 'Hover strip to pause',
    dos: [
      'Always pause on hover/focus and stop under prefers-reduced-motion.',
      'Fade both left and right edges with CSS mask-image.',
    ],
    donts: [
      'Do not put critical instructions or long sentences inside a moving ticker.',
      'Do not run high-speed marquees under 8s.',
    ],
    codeSnippet: `.marquee-wrap { mask-image: linear-gradient(to right, transparent, black 14%, black 86%, transparent); }
.marquee-wrap:hover .track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .marquee-wrap .track { animation: none; transform: none; }
}`,
    tags: ['marquee', 'ticker', 'mask', 'landing'],
  },
  {
    id: 'depth-layered-hero-type',
    title: '3-layer depth hero typography',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Sandwiches oversized display lettering (-4% tracking) between a scenic background and a foreground ridge cutout for editorial depth.',
    whenToUse: 'Flagship landing heroes, travel/outdoor showcases, and editorial launches with crisp photography.',
    prompt: 'Build a 3-layer depth hero: Layer 1 scenic backdrop, Layer 2 oversized display wordmark with -0.04em tracking across the upper sky, and Layer 3 sky-removed foreground silhouette overlapping the lower half of the letters.',
    timingSpec: 'Subtle pointer parallax · compositor transform only',
    interactionHint: 'Hover & toggle depth',
    dos: [
      'Eyedropper 1 accent color from the hero photo for the single primary CTA.',
      'Keep headline contrast high against the quiet sky zone behind it.',
    ],
    donts: [
      'Do not hide key body copy behind foreground cutouts.',
      'Do not stack noisy blurred pills over the wordmark.',
    ],
    codeSnippet: `.hero { position: relative; overflow: hidden; }
.hero-wordmark { position: relative; z-index: 10; letter-spacing: -0.04em; }
.hero-foreground { position: absolute; inset: 0; z-index: 20; pointer-events: none; }`,
    tags: ['hero', 'parallax', 'typography', 'depth', 'landing'],
  },
  {
    id: 'css-scroll-timeline-progress',
    title: 'Pure CSS scroll-driven progress (scroll())',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Drives a bidirectional horizontal or vertical progress bar directly on the compositor using animation-timeline: scroll(x) with zero JS listeners.',
    whenToUse: 'Horizontal card rails, reading progress bars, carousels, and galleries.',
    prompt: 'Replace JS scrollLeft/scrollTop progress listeners with CSS animation-timeline: scroll(x) (or scroll(root)) scaling a progress bar via transform: scaleX(). Keep reduced-motion safe.',
    timingSpec: 'Compositor scroll-linked · 0ms JS overhead',
    interactionHint: 'Scroll cards horizontally',
    dos: [
      'Attach animation-timeline to the actual scrollable container axis.',
      'Use transform: scaleX() with transform-origin: left for GPU execution.',
    ],
    donts: [
      'Do not run React setState inside raw scroll events for simple visual bars.',
      'Do not drive pagination logic purely from CSS scroll progress.',
    ],
    codeSnippet: `.progress-bar {
  transform-origin: left;
  animation: grow linear both;
  animation-timeline: scroll(x);
}
@keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }`,
    tags: ['scroll', 'css', 'progress', 'baseline', 'performance'],
  },
  {
    id: 'css-anchor-flip-popover',
    title: 'CSS anchor flip popover (flip-block)',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Automatically flips a menu above or below its trigger near viewport edges using CSS position-try: flip-block instead of manual getBoundingClientRect JS.',
    whenToUse: 'Dropdown menus, row overflow actions, tooltips, and date pickers near screen edges.',
    prompt: 'Use CSS Anchor Positioning (popovertarget + position-try: flip-block) so menus flip above or below their trigger automatically when hitting viewport bounds without clipping.',
    timingSpec: 'Native CSS edge-collision flip',
    interactionHint: 'Move trigger Top vs Bottom',
    dos: [
      'Check ancestor overflow: hidden does not clip non-popover absolute menus.',
      'Keep keyboard Escape dismissal and focus return intact.',
    ],
    donts: [
      'Do not ship downward-only menus that clip off the bottom of short laptops.',
      'Do not write fragile hardcoded pixel offsets for menu flip thresholds.',
    ],
    codeSnippet: `.menu-trigger { anchor-name: --menu-btn; }
.menu[popover] {
  position-anchor: --menu-btn;
  position-area: block-end span-inline-end;
  position-try-fallbacks: flip-block, flip-inline;
  margin-block: 6px;
}
@supports not (position-anchor: --a) {
  .menu[popover] { position: fixed; inset: auto 16px 16px auto; }
}`,
    tags: ['popover', 'css', 'anchor', 'menu', 'navigation'],
  },
  {
    id: 'fluted-glass-refraction',
    title: 'Fluted / reeded glass lens layering',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Places vertical ribbed refraction strips over rich color art while keeping headline typography cleanly above the glass so letters stay razor-sharp.',
    whenToUse: 'Editorial covers, hero visual frames, and restrained showcase banners.',
    prompt: 'Build a fluted/reeded glass visual panel using repeating linear-gradient vertical ribs + backdrop-filter blur behind the text layer, placing headlines cleanly on top so copy remains sharp.',
    timingSpec: 'Static compositor ribs + crisp top type',
    interactionHint: 'Toggle Type above vs below',
    dos: [
      'Always layer text above the fluted glass ribs, never blurred behind them.',
      'Keep ribbed refraction subtle and confined to one focal frame.',
    ],
    donts: [
      'Do not put dense body paragraphs or form controls behind ribbed glass.',
      'Do not blur navigation links underneath translucent lens strips.',
    ],
    codeSnippet: `.fluted-ribs {
  background: repeating-linear-gradient(
    90deg,
    rgba(255,255,255,0.22) 0px,
    rgba(255,255,255,0.03) 6px,
    rgba(0,0,0,0.12) 12px
  );
  backdrop-filter: blur(8px);
}`,
    tags: ['glass', 'optical', 'hero', 'editorial', 'landing'],
  },
  {
    id: 'step-directional-slide',
    title: 'Directional stepper slide',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Slides multi-step content in from the right on Next and from the left on Back so users keep a clear mental map of progress.',
    whenToUse: 'Onboarding wizards, checkout flows, multi-page forms, and setup dialogs.',
    prompt: 'In multi-step flows, track travel direction (+1 forward, -1 back) and slide incoming content from ±18px with opacity fade over 220ms ease-out instead of a flat crossfade.',
    timingSpec: '220ms · cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Click Back/Next · compare',
    dos: [
      'Pair slide direction with clear step progress readout (1 / 3).',
      'Honor prefers-reduced-motion with a simple opacity fade.',
    ],
    donts: [
      'Do not slide every step leftward even when the user clicks Back.',
      'Do not animate massive 400px slides on small modal cards.',
    ],
    codeSnippet: `.step-pane[data-dir="1"]  { --from-x: 18px; }
.step-pane[data-dir="-1"] { --from-x: -18px; }
.step-pane {
  animation: step-slide 220ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes step-slide {
  from { opacity: 0; transform: translateX(var(--from-x, 18px)); }
  to   { opacity: 1; transform: translateX(0); }
}
@media (prefers-reduced-motion: reduce) {
  .step-pane { --from-x: 0px; animation-duration: 120ms; }
}`,
    tags: ['wizard', 'stepper', 'direction', 'forms', 'mobile'],
  },
  {
    id: 'hero-scroll-resistance-snap',
    title: 'Hero scroll-resistance chapter snap',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Holds a full-viewport hero under light damped resistance on the first scroll nudge, springs back if stopped early, and snaps cleanly into the workspace chapter once the threshold is crossed.',
    whenToUse: 'Apple-style product launch pages, portfolio cover screens, or flagship libraries separating an overview hero from dense workspace tabs.',
    prompt: 'Implement a chapter-boundary scroll-resistance snap between the full-viewport hero (100dvh - header) and the main tabs section: accumulate wheel/touch delta up to ~135px (clamping per tick to 75px) to apply damped hero scale/translate resistance and a hairline progress fill. Rebound after ~200ms if released early; once crossed, smoothly scroll to the sticky tab bar. Guard inner scrollable elements, overlays, and prefers-reduced-motion: reduce.',
    timingSpec: '135px threshold · 200ms rebound · smooth chapter snap',
    interactionHint: 'Scroll or drag inside frame',
    dos: [
      'Clamp per-tick wheel delta so one gentle trackpad flick fills resistance smoothly.',
      'Exclude overlays, inputs, and nested scrollable containers from interception.',
      'Add a short momentum guard when scrolling back up from deep inside the workspace.',
      'Skip resistance cleanly for deep links (?tab=...) and prefers-reduced-motion: reduce.',
    ],
    donts: [
      'Do not hijack scrolling globally inside dense lists, docs, or modals.',
      'Do not force fixed height overflow: hidden if mobile cards need room to grow.',
      'Do not trap keyboard users or remove click-to-jump buttons.',
    ],
    codeSnippet: `// Skip resistance under prefers-reduced-motion: reduce
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pull = reduce ? 1 : Math.min(1, accum / 135);
hero.style.transform = \`translateY(\${-pull * 22}px) scale(\${1 - pull * 0.024})\`;
if (pull >= 1) window.scrollTo({ top: tabsTop, behavior: reduce ? 'auto' : 'smooth' });`,
    tags: ['scroll', 'snap', 'hero', 'resistance', 'apple', 'chapter', 'landing'],
  },
  {
    id: 'apple-sticky-scroll-scrub',
    title: 'Apple sticky product scroll scrub',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Pins a visual stage while scroll progress continuously drives 3D tilt settle, scale, and sequential callouts — reversing smoothly when scrolling back up.',
    whenToUse: 'Hardware showcases, flagship product stories, and multi-beat feature explainers.',
    prompt: 'Implement an Apple sticky scroll-scrubbed stage: place a sticky viewport container inside a tall scroll wrapper (e.g. 260vh), compute normalized progress (0..1) via scrollTop/(scrollHeight-clientHeight) (or CSS view-timeline), and map it reversibly to transform: perspective(900px) rotateX((1-p)*22deg) scale(0.86+p*0.14) plus 3 sequential opacity callouts. Clamp to static layout under prefers-reduced-motion: reduce.',
    timingSpec: 'Scroll-linked 0 → 1 · reversible scrub',
    interactionHint: 'Scroll inside preview frame',
    dos: [
      'Animate only GPU compositor properties (transform, opacity).',
      'Make progress strictly reversible when scrolling up or jumping with the scrollbar.',
      'Mark nested demo scrollers isolated and disable scrubbing under prefers-reduced-motion.',
    ],
    donts: [
      'Do not trigger one-shot intersection animations when the design calls for continuous scrubbing.',
      'Do not animate blur or box-shadow every scroll frame on mobile devices.',
    ],
    codeSnippet: `const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const p = reduce ? 1 : Math.min(1, Math.max(0, el.scrollTop / (el.scrollHeight - el.clientHeight)));
stage.style.transform = \`perspective(900px) rotateX(\${(1 - p) * 22}deg) scale(\${0.86 + p * 0.14})\`;`,
    tags: ['apple', 'scroll', 'scrub', 'sticky', 'parallax', '3d', 'landing'],
  },
  {
    id: 'scroll-text-highlight-reveal',
    title: 'Scroll-linked word highlight reveal',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Dims a manifesto sentence at low opacity and illuminates words sequentially from left to right as scroll progresses.',
    whenToUse: 'Editorial product theses, Apple AirPods/iPhone keynote sections, and narrative storytelling blocks.',
    prompt: 'Implement a scroll-linked word highlight reveal: split a concise statement (10–22 words) into spans and drive each word opacity from 0.2 -> 1.0 across its slice of normalized scroll progress (0..1) so scrolling forward lights words up and scrolling back dims them cleanly.',
    timingSpec: 'Scroll-linked 0 → 1 · word-by-word opacity',
    interactionHint: 'Scroll inside preview frame',
    dos: [
      'Keep paragraphs short (1–2 sentences) so users read comfortably while scrolling.',
      'Maintain readable dimmed contrast (>=0.2–0.32 opacity) and full opacity under reduced motion.',
    ],
    donts: [
      'Do not apply word-by-word dimming to dense documentation or body articles.',
      'Do not hijack wheel momentum to force sentence pacing.',
    ],
    codeSnippet: `const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
words.forEach((word, i) => {
  const active = reduce ? 1 : Math.min(1, Math.max(0, (progress - i / words.length) * words.length));
  word.style.opacity = String(0.2 + active * 0.8);
});`,
    tags: ['apple', 'scroll', 'scrub', 'typography', 'highlight', 'reveal', 'editorial'],
  },
  {
    id: 'scroll-card-depth-stack',
    title: 'Scroll-driven card depth stack',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Stacks sticky feature cards so each underlying card scales down and dims softly as the next card glides over it.',
    whenToUse: 'Case studies, step-by-step product tours, and visual chapters on mobile or desktop.',
    prompt: 'Build a scroll-driven card depth stack using position: sticky cards with incremental top offsets; compute each card burial factor (0..1) as the next card scrolls past and apply scale(1 - burial * 0.07) and subtle opacity/brightness drop so depth reads physically.',
    timingSpec: 'Scroll-linked · scale 1 → 0.93 · sticky stack',
    interactionHint: 'Scroll inside preview frame',
    dos: [
      'Give cards solid opaque surfaces so underlying copy never bleeds through.',
      'Keep vertical step padding comfortable on mobile screens.',
    ],
    donts: [
      'Do not stack more than 4–5 cards without an exit link.',
      'Do not use translucent glass on stacked content cards.',
    ],
    codeSnippet: `// Disable burial transform under prefers-reduced-motion: reduce
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
card.style.transform = reduce ? 'none' : \`scale(\${1 - depth * 0.07})\`;
card.style.opacity = String(reduce ? 1 : 1 - depth * 0.16);`,
    tags: ['apple', 'scroll', 'scrub', 'stack', 'cards', 'sticky', 'depth'],
  },
  {
    id: 'scroll-horizontal-parallax',
    title: 'Scroll-driven opposing parallax strip',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Translates two horizontal bands in opposite directions tied smoothly to vertical scroll progress at differential speeds.',
    whenToUse: 'Logo strips, photography filmstrips, UI galleries, and design showcase interstitials.',
    prompt: 'Implement opposing scroll-driven parallax strips: wrap two horizontal tracks in overflow-hidden and translate row 1 by -progress * 42% and row 2 by -(1 - progress) * 42% strictly on GPU transform inside a vertical scroll track.',
    timingSpec: 'Scroll-linked · opposing translateX',
    interactionHint: 'Scroll inside preview frame',
    dos: [
      'Clip the outer wrapper with overflow-hidden so horizontal motion never creates page scrollbars.',
      'Keep travel distance calm (15–35% viewport width) so items remain legible.',
    ],
    donts: [
      'Do not run high-velocity parallax on text blocks users need to read.',
      'Do not animate layout properties like margin-left.',
    ],
    codeSnippet: `const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
rowA.style.transform = reduce ? 'none' : \`translate3d(\${-p * 42}%, 0, 0)\`;
rowB.style.transform = reduce ? 'none' : \`translate3d(\${(p - 1) * 42}%, 0, 0)\`;`,
    tags: ['apple', 'scroll', 'scrub', 'parallax', 'horizontal', 'gallery', 'showcase'],
  },
  {
    id: 'apple-carousel-progress-pill',
    title: 'Apple carousel progress pill',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Pairs a peeking multi-card showcase with a floating frosted pill holding Play/Pause and an active dot that stretches into a filling progress capsule.',
    whenToUse: 'Feature highlights, onboarding galleries, and flagship landing-page carousels.',
    prompt: 'Build an Apple-style carousel control pill: render a frosted bottom capsule containing a Play/Pause toggle and dot indicators where the active dot expands into a 36px rounded track filled left-to-right via scaleX progress over ~3.2s; clicking any dot jumps immediately and restarts cleanly.',
    timingSpec: '3.2s auto-advance · capsule expand 260ms',
    interactionHint: 'Pause, play, or click dots',
    dos: [
      'Always include an accessible Pause/Play control (WCAG 2.2.2).',
      'Pause automatic advance when hovered, focused, or when prefers-reduced-motion is active.',
    ],
    donts: [
      'Do not auto-advance rapidly (<2.5s) or hide the pause button.',
      'Do not animate width heavily without smooth cubic-bezier easing.',
    ],
    codeSnippet: `.dot { width: 8px; transition: width 260ms cubic-bezier(0.22,1,0.36,1); }
.dot[aria-current="true"] { width: 36px; }
.dot-fill { transform-origin: left; transform: scaleX(var(--progress)); }
@media (prefers-reduced-motion: reduce) { .dot { transition-duration: 0.01ms; } }`,
    tags: ['apple', 'carousel', 'pill', 'progress', 'glass', 'landing', 'gallery'],
  },
  {
    id: 'apple-floating-closer-look-bar',
    title: 'Apple floating "Closer look" pill',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Glides a section-scoped frosted action pill into view while the reader is inside a chapter and tucks it away cleanly past the boundary.',
    whenToUse: 'Long product pages, editorial case studies, and deep-dive technical chapters offering optional inspection.',
    prompt: 'Create a section-scoped floating frosted action pill ("+ Take a closer look") anchored to the bottom center of a chapter wrapper: reveal it (translateY 0, opacity 1) strictly while the chapter intersects the viewport, open a compact inline spec sheet on click, and tuck it away once scrolled outside.',
    timingSpec: '240ms cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Scroll chapter & click pill',
    dos: [
      'Scope visibility strictly to its relevant chapter instead of sticking globally forever.',
      'Pair the pill with an explicit Close button inside the expanded sheet.',
    ],
    donts: [
      'Do not stack multiple floating promotional pills over the same bottom area.',
      'Do not leave the pill covering footer links.',
    ],
    codeSnippet: `const visible = scrollTop > 24 && scrollTop < maxScroll - 24;
pill.style.transform = visible ? 'translateY(0)' : 'translateY(140%)';`,
    tags: ['apple', 'pill', 'floating', 'glass', 'chapter', 'scroll', 'landing'],
  },
  {
    id: 'border-tracking-grid',
    title: 'Shared border-tracking bento grid',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Uses one shared pointer coordinate on the parent grid so moving the cursor illuminates the 1px borders of adjacent cards simultaneously.',
    whenToUse: 'Developer-tool bento grids, feature matrices, and Linear/Vercel-style dark sections.',
    prompt: 'Build a shared border-tracking grid: attach one onPointerMove handler to the parent container passing --mx/--my CSS vars into each card wrapper (or relative card offsets); render a 1px radial-gradient ring behind each card fill so one virtual light smoothly bridges adjacent borders.',
    timingSpec: '60fps pointer radial mask · 1px border light',
    interactionHint: 'Move cursor across cards',
    dos: [
      'Keep the radial illumination tight and understated (18–26% alpha).',
      'Compute coordinates once on the grid wrapper rather than attaching N listeners.',
    ],
    donts: [
      'Do not flood the entire card background with bright neon purple gradients.',
      'Do not rely on border hover glow to convey clickable meaning on touchscreens.',
    ],
    codeSnippet: `.card-border {
  padding: 1px;
  background: radial-gradient(220px circle at var(--x) var(--y), rgba(99,102,241,0.55), transparent 65%);
}`,
    tags: ['vercel', 'linear', 'grid', 'bento', 'border', 'hover', 'cursor', 'spotlight'],
  },
  {
    id: 'stripe-animated-mesh-canvas',
    title: 'Stripe organic flowing mesh canvas',
    category: 'spatial-motion',
    renderMode: 'canvas',
    origin: 'curated',
    summary: 'Renders a calm, low-frequency multi-point gradient mesh on a single 2D canvas loop with smooth sinusoidal drift and pause support.',
    whenToUse: 'Hero backdrops, brand launch headers, and atmospheric showcase sections needing living color without DOM bloat.',
    prompt: 'Render a subtle flowing multi-point gradient mesh on a single <canvas> element: animate 4 radial gradients drifting on gentle low-frequency sine/cosine orbits (0.45–0.7 rad/s), keep text contrast >= 4.5:1 on top, expose Play/Pause, cancel requestAnimationFrame on unmount, and freeze to one crisp frame under prefers-reduced-motion: reduce.',
    timingSpec: '60fps canvas · sinusoidal drift · pausable',
    interactionHint: 'Pause / resume fluid mesh',
    dos: [
      'Provide a clean Pause toggle and honor prefers-reduced-motion.',
      'Cancel requestAnimationFrame on unmount and keep canvas resolution modest for battery life.',
    ],
    donts: [
      'Do not stack dozens of blurred CSS divs with filter: blur(120px) on mobile GPUs.',
      'Do not run high-contrast flickering backgrounds behind dense copy.',
    ],
    codeSnippet: `const x = (b.cx + Math.sin(t * b.speed) * b.rx) * w;
const y = (b.cy + Math.cos(t * b.speed * 0.9) * b.ry) * h;
const g = ctx.createRadialGradient(x, y, 0, x, y, r);`,
    tags: ['stripe', 'mesh', 'canvas', 'gradient', 'hero', 'fluid', 'ambient'],
  },
  {
    id: 'image-accordion',
    title: 'Image accordion',
    category: 'spatial-motion',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'A horizontal row of vertical media strips smoothly expands the hovered or focused panel while neighbors compress into narrow preview slices.',
    whenToUse: 'Editorial lookbooks, portfolio showcases, product colorways, and compact feature galleries.',
    prompt: 'Build a horizontal image accordion: render 4–5 vertical <button aria-expanded> panels inside a flex row. Grow the active panel to flex-grow: 3.4 while siblings compress to flex-grow: 0.85, transitioning strictly flex-grow over 360ms cubic-bezier(0.22, 1, 0.36, 1). Support pointer hover, keyboard focus, and click activation; show compact numeric indexes on collapsed strips and reveal captions over an eased bottom dark scrim on the active strip. Disable transitions under prefers-reduced-motion: reduce.',
    timingSpec: '360ms cubic-bezier(0.22, 1, 0.36, 1) · flex-grow',
    interactionHint: 'Hover or tap strip · compare Snap',
    dos: [
      'Use real <button> elements with aria-expanded so keyboard users can step across strips cleanly.',
      'Fade captions in over a smooth dark bottom scrim only on the active expanded strip.',
    ],
    donts: [
      'Do not compress inactive strips so narrow that users lose track of clickable targets.',
      'Do not put critical navigation or dense paragraphs inside collapsing media slices.',
    ],
    codeSnippet: `.accordion-strip {
  flex: 0.85 1 0%; min-width: 28px; overflow: hidden; border-radius: 10px;
  transition: flex-grow 360ms cubic-bezier(0.22, 1, 0.36, 1);
}
.accordion-strip[aria-expanded="true"] { flex-grow: 3.4; }
.accordion-scrim { background: linear-gradient(to top, rgba(0,0,0,0.72), rgba(0,0,0,0.18) 52%, transparent); }
@media (prefers-reduced-motion: reduce) { .accordion-strip { transition: none; } }`,
    tags: ['accordion', 'gallery', 'media', 'flex', 'hover', 'showcase', 'editorial'],
    source: SRC_T10,
  },
];
