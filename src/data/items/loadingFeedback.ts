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

export const LOADING_FEEDBACK_ITEMS: CatalogItem[] = [
  {
    id: 'edge-glow',
    title: 'Edge glow',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'A rotating luminous aura hugs the perimeter of a frame while AI processing or voice capture is active.',
    whenToUse: 'AI generation panes, active dictation, and focused async processing states.',
    prompt: 'Add a subtle rotating edge-glow aura around this container while processing: mask a conic-gradient inside a 2px border with a soft inner fade.',
    timingSpec: '3.6s linear infinite while active',
    interactionHint: 'Toggle active state',
    dos: [
      'Show edge glow only while active work is running, then fade out cleanly.',
      'Keep the inner content surface calm and solid.',
    ],
    donts: [
      'Do not leave glowing frames active on idle cards.',
      'Do not reduce inner text contrast with wide bright bloom.',
    ],
    codeSnippet: `.edge-frame { position: relative; border-radius: 16px; padding: 2px; overflow: hidden; }
.edge-aura {
  position: absolute; inset: -60%;
  background: conic-gradient(from 0deg, transparent 50%, #f59e0b 70%, #2563eb 88%, transparent);
  animation: spin 3.6s linear infinite;
}
@media (prefers-reduced-motion: reduce) {
  .edge-aura { animation: none; opacity: 0.55; }
}`,
    tags: ['ai', 'glow', 'loading', 'status'],
    source: SRC_T1,
  },
  {
    id: 'dot-field-reveal',
    title: 'Dot field reveal',
    category: 'loading-feedback',
    renderMode: 'canvas',
    origin: 'tiktok',
    summary: 'A canvas grid of asynchronously blinking dots acts as a calm placeholder before dissolving into the photo.',
    whenToUse: 'AI image generation slots and high-resolution media previews.',
    prompt: 'Render a canvas dot-field reveal placeholder: twinkle a grid of subtle dots asynchronously using sine waves, then crossfade cleanly into the loaded image.',
    timingSpec: 'rAF dot twinkling · 420ms reveal fade',
    interactionHint: 'Click Reveal / Replay',
    dos: [
      'Give each dot a random phase offset so the field feels organic.',
      'Keep dot contrast restrained (neutral muted tones).',
    ],
    donts: [
      'Do not spawn hundreds of DOM divs instead of one canvas element.',
      'Do not block clicking or scrolling while dots animate.',
    ],
    codeSnippet: `const alpha = 0.14 + 0.7 * (0.5 + 0.5 * Math.sin(t * dot.speed + dot.phase));
ctx.fillStyle = \`rgba(161, 161, 170, \${alpha})\`;`,
    tags: ['canvas', 'dots', 'placeholder', 'media'],
    source: SRC_T2,
  },
  {
    id: 'dot-matrix-loaders',
    title: 'Dot matrix loaders',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'One compact 4x4 grid of dots powers four distinct spinners (wave, pulse, spiral, corners).',
    whenToUse: 'Inline status badges, CLI-style AI widgets, and minimal toolbar spinners.',
    prompt: 'Build a 4x4 dot-matrix loader component that accepts a pattern prop (wave, pulse, spiral, corners) using staggered animation-delay on opacity and scale.',
    timingSpec: '1.1s ease-in-out infinite',
    interactionHint: 'Switch pattern & tempo',
    dos: [
      'Use identical matrix dimensions so loader swaps never shift layout.',
      'Respect prefers-reduced-motion with a static partial opacity state.',
    ],
    donts: [
      'Do not render huge flashing matrices across the whole screen.',
      'Do not omit an accessible aria-label or status text.',
    ],
    codeSnippet: `<div className="grid grid-cols-4 gap-1" role="status" aria-label="Loading">
  {delays.map((d, i) => <span key={i} style={{ animation: \`dot 1.1s \${d}ms infinite\` }} />)}
</div>`,
    tags: ['loader', 'dots', 'spinner', 'compact'],
    source: SRC_T9,
  },
  {
    id: 'reasoning-scroll',
    title: 'Reasoning scroll',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'AI reasoning steps scroll upward two lines at a time inside a softly masked vertical window.',
    whenToUse: 'Agent thinking indicators, build logs, and compact streaming transcripts.',
    prompt: 'Create a reasoning-scroll log: step upward cleanly on each incoming line inside a fixed-height container masked with linear-gradient top/bottom CSS mask-image.',
    timingSpec: '320ms step · CSS mask-image vertical fade',
    interactionHint: 'Click Step / Pause',
    dos: [
      'Keep the viewport fixed-height so messages below never bounce.',
      'Fade both top and bottom edges so clipped text looks intentional.',
    ],
    donts: [
      'Do not force-scroll the outer page to track reasoning steps.',
      'Do not scroll faster than humans can scan (~1s per step).',
    ],
    codeSnippet: `.reasoning-viewport {
  height: 92px; overflow: hidden;
  mask-image: linear-gradient(to bottom, transparent, black 22%, black 78%, transparent);
}`,
    tags: ['ai', 'scroll', 'mask', 'stream'],
    source: SRC_T2,
  },
  {
    id: 'text-morph',
    title: 'Text morph',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Button status text transitions cleanly between states ("Signing in" -> "Signed in") without jarring flicker.',
    whenToUse: 'Auth buttons, save indicators, publish buttons, and inline status badges.',
    prompt: 'Animate label state changes with a text-morph transition: translate the outgoing label slightly up while fading out, and lift the incoming label from +6px below.',
    timingSpec: '220ms · cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Click button',
    dos: [
      'Give the container a min-width or smooth inline width transition.',
      'Keep both strings concise and parallel in length.',
    ],
    donts: [
      'Do not jump-cut button width when switching from short to long labels.',
      'Do not morph multi-sentence paragraphs.',
    ],
    codeSnippet: `.label-enter { opacity: 0; transform: translateY(6px); }
.label-active { opacity: 1; transform: translateY(0); }
.label-exit { opacity: 0; transform: translateY(-6px); }`,
    tags: ['text', 'button', 'morph', 'status'],
    source: SRC_T1,
  },
  {
    id: 'odometer',
    title: 'Odometer',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Numeric digits roll vertically like mechanical reels whenever the displayed value changes.',
    whenToUse: 'Goal sliders, counters, cart totals, and live dashboard KPIs.',
    prompt: 'Build an odometer number display: render a vertical strip of digits 0-9 per column with tabular-nums and translateY(calc(var(--digit) * -1em)) on change.',
    timingSpec: '280ms · cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Drag slider',
    dos: [
      'Combine with font-variant-numeric: tabular-nums so widths stay fixed.',
      'Clip each digit column cleanly to height: 1em with overflow: hidden.',
    ],
    donts: [
      'Do not animate high-frequency millisecond timers with slow rolling reels.',
      'Do not forget aria-label with the plain numeric text.',
    ],
    codeSnippet: `.digit-col { height: 1.1em; line-height: 1.1em; overflow: hidden; display: inline-block; }
.digit-strip {
  display: flex; flex-direction: column;
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}`,
    tags: ['numbers', 'counter', 'slider', 'reel'],
    source: SRC_T1,
  },
  {
    id: 'skeleton-loaders',
    title: 'Skeleton loaders',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Content-shaped shimmer blocks reserve exact layout geometry until real data arrives.',
    whenToUse: 'Profile cards, feeds, tables, and initial dashboard loads.',
    prompt: 'Replace generic spinners with layout-matching skeleton loaders using subtle shimmer bars that crossfade into real content with zero CLS.',
    timingSpec: '1.4s shimmer · 180ms content fade',
    interactionHint: 'Compare Skeleton vs Spinner',
    dos: [
      'Match avatar, heading, and paragraph heights closely to prevent layout shift.',
      'Keep shimmer contrast soft (12-24% neutral alpha).',
    ],
    donts: [
      'Do not show skeletons for cached instant local transitions.',
      'Do not animate high-contrast neon gradients across skeletons.',
    ],
    codeSnippet: `.skeleton {
  background: linear-gradient(90deg, rgba(113,113,122,.12) 25%, rgba(113,113,122,.24) 50%, rgba(113,113,122,.12) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s ease-in-out infinite;
}`,
    tags: ['loading', 'skeleton', 'cls', 'shimmer'],
    source: SRC_T5,
  },
  {
    id: 'blurhash-placeholders',
    title: 'BlurHash placeholders',
    category: 'loading-feedback',
    renderMode: 'canvas',
    origin: 'tiktok',
    summary: 'A tiny color-field canvas paints immediately and crossfades cleanly into the sharp loaded image.',
    whenToUse: 'Photo feeds, hero imagery, and media-heavy cards on slow networks.',
    prompt: 'Render a low-resolution BlurHash color-grid canvas immediately on mount, then crossfade opacity to reveal the sharp image once onLoad fires.',
    timingSpec: '0ms initial field · 380ms sharp crossfade',
    interactionHint: 'Click Reload image',
    dos: [
      'Store the exact aspect ratio alongside the hash string to prevent CLS.',
      'Fade the sharp image over the placeholder rather than swapping instantly.',
    ],
    donts: [
      'Do not leave BlurHash placeholders with mismatched aspect ratios.',
      'Do not decode huge blurs on the main thread inside tight scroll loops.',
    ],
    codeSnippet: `<div className="relative aspect-[16/10] overflow-hidden">
  <canvas ref={blurRef} className="absolute inset-0 w-full h-full" />
  <img onLoad={() => setLoaded(true)} className={loaded ? 'opacity-100' : 'opacity-0'} />
</div>`,
    tags: ['canvas', 'image', 'placeholder', 'perceived-perf'],
    source: SRC_T5,
  },
  {
    id: 'optimistic-updates',
    title: 'Optimistic updates',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'UI updates immediately at 0ms on click while the network request completes in the background.',
    whenToUse: 'Likes, bookmarks, status toggles, quick comments, and todo checks.',
    prompt: 'Implement optimistic UI: update local state immediately on user click, send the async request in parallel, show a subtle sync indicator, and reconcile on response.',
    timingSpec: '0ms UI update · ~600ms background sync',
    interactionHint: 'Toggle mode & click Like',
    dos: [
      'Keep a quiet non-blocking sync indicator if helpful.',
      'Always handle failure rollback gracefully.',
    ],
    donts: [
      'Do not block likes or toggles behind a 600ms server spinner.',
      'Do not use optimistic success for irreversible payments without confirmation.',
    ],
    codeSnippet: `const next = !liked;
setLiked(next);
setSyncing(true);
try { await api.setLike(next); }
catch { setLiked(!next); }
finally { setSyncing(false); }`,
    tags: ['optimistic', 'latency', 'performance', 'state'],
    source: SRC_T5,
  },
  {
    id: 'stale-while-revalidate',
    title: 'Stale-while-revalidate',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Displays cached data instantly at 0ms while refreshing silently in the background.',
    whenToUse: 'Dashboards, account stats, feeds, and recently viewed pages.',
    prompt: 'Follow stale-while-revalidate: render cached data immediately with no blank loading screen, fetch fresh data in the background, and update numbers smoothly on arrival.',
    timingSpec: '0ms cached render · background refresh pill',
    interactionHint: 'Click Refresh',
    dos: [
      'Show a subtle "Updating..." pill without wiping the visible table.',
      'Keep tabular numbers aligned when values refresh.',
    ],
    donts: [
      'Do not flash a full-page skeleton every time a user refocuses the tab.',
      'Do not hide timestamps on critical real-time prices.',
    ],
    codeSnippet: `// Render cache immediately, refresh asynchronously
const [data, setData] = useState(() => readCache(key));
const refresh = async () => { setRefreshing(true); setData(await fetchFresh()); setRefreshing(false); };`,
    tags: ['cache', 'swr', 'performance', 'data'],
    source: SRC_T5,
  },
  {
    id: 'pre-rendering',
    title: 'Pre-rendering / Hover prefetch',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Hovering a route or tab prefetches its payload so clicking switches instantaneously.',
    whenToUse: 'Primary navigation tabs, sidebar links, and pagination controls.',
    prompt: 'Trigger data/route prefetching on onPointerEnter and onFocus so clicking navigates at 0ms instead of waiting for a cold fetch.',
    timingSpec: '0ms cached click vs 450ms cold fetch',
    interactionHint: 'Hover tab before clicking',
    dos: [
      'Prefetch on both hover and keyboard focus.',
      'Deduplicate in-flight requests so repeated hovers cost nothing.',
    ],
    donts: [
      'Do not prefetch heavy destructive endpoints or huge video files.',
      'Do not forget to abort or cache results cleanly.',
    ],
    codeSnippet: `const prefetchCache = new Set<string>();
function prefetchTab(tabId: string) {
  if (prefetchCache.has(tabId)) return;
  if (navigator.connection?.saveData) return;
  prefetchCache.add(tabId);
  void fetch(\`/api/tab/\${encodeURIComponent(tabId)}\`, { priority: 'low' }).catch(() => {
    prefetchCache.delete(tabId);
  });
}
<button
  type="button"
  onPointerEnter={() => prefetchTab(tabId)}
  onFocus={() => prefetchTab(tabId)}
  onClick={() => select(tabId)}
>
  Overview
</button>`,
    tags: ['prefetch', 'performance', 'tabs', 'latency'],
    source: SRC_T5,
  },
  {
    id: 'undo-toasts',
    title: 'Undo toasts',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Low-risk deletes happen immediately and offer a timed Undo toast instead of a nagging dialog.',
    whenToUse: 'Archiving emails, removing list items, clearing notifications, and dismissing rows.',
    prompt: 'Replace confirm() dialogs for reversible deletes with an Undo toast: remove the row immediately, show an Undo button with a 4.5s progress bar, and restore on click.',
    timingSpec: '4.5s linear countdown · 180ms enter',
    interactionHint: 'Click Archive, then Undo',
    dos: [
      'Restore the item to its exact original position on Undo.',
      'Pause the dismiss timer while the user hovers the toast.',
    ],
    donts: [
      'Do not use confirm dialogs for easily reversible archive actions.',
      'Do not auto-dismiss error messages too fast.',
    ],
    codeSnippet: `const archive = (item) => {
  setItems(prev => prev.filter(i => i.id !== item.id));
  setLastDeleted(item);
};
const undo = () => { if (lastDeleted) setItems(prev => [...prev, lastDeleted]); };`,
    tags: ['undo', 'toast', 'delete', 'ux'],
    source: SRC_T5,
  },
  {
    id: 'delayed-spinner-threshold',
    title: 'Delayed spinner threshold',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Wait ~200ms before showing a spinner so fast responses never produce an annoying flash.',
    whenToUse: 'Search filters, form submits, inline saves, and quick API fetches.',
    prompt: 'Delay displaying loading spinners by 200ms using a timeout cleared on finish so responses faster than 200ms stay completely flash-free.',
    timingSpec: '200ms delay threshold',
    interactionHint: 'Compare Fast vs Slow buttons',
    dos: [
      'Keep buttons disabled during flight even before the spinner appears.',
      'Once visible, keep a spinner up briefly (~300ms) so it does not flicker.',
    ],
    donts: [
      'Do not flash a spinner for 40ms on cached local queries.',
      'Do not forget to clearTimeout if the request finishes early.',
    ],
    codeSnippet: `const t = setTimeout(() => setShowSpinner(true), 200);
await runRequest();
clearTimeout(t);
setShowSpinner(false);`,
    tags: ['spinner', 'delay', 'perceived-perf', 'flicker'],
  },
  {
    id: 'actionable-empty-state',
    title: 'Actionable empty state',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'curated',
    summary: 'An empty screen states what belongs there in one clear line and offers a single primary action.',
    whenToUse: 'Empty search results, fresh workspaces, and cleared notification feeds.',
    prompt: 'Design an actionable empty state with a quiet icon, one concise ASD-STE100 sentence explaining the state, and a single primary CTA to fix it.',
    timingSpec: 'Static layout · crisp hierarchy',
    interactionHint: 'Toggle Clear / Populate',
    dos: [
      'Offer a direct fix ("Clear filter" or "Create project").',
      'Keep tone calm, concise, and helpful.',
    ],
    donts: [
      'Do not leave a blank white box with "No data."',
      'Do not add bloated marketing cartoons or fake AI tips.',
    ],
    codeSnippet: `<div className="text-center py-8">
  <p className="font-medium">No saved prompts</p>
  <p className="text-sm text-zinc-500 mt-1">Save a prompt to reuse it across agents.</p>
  <button className="mt-3">Create prompt</button>
</div>`,
    tags: ['empty-state', 'ux', 'copy', 'clarity'],
  },
  {
    id: 'optimistic-error-rollback',
    title: 'Optimistic error rollback',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Applies a toggle immediately, rolls it back smoothly if the server rejects it, and shows inline Retry.',
    whenToUse: 'Every optimistic mutation in production apps.',
    prompt: 'When an optimistic update fails, revert the UI to the previous confirmed value, highlight the failure calmly inline, and provide a one-click Retry action.',
    timingSpec: '0ms optimistic · 550ms fail + rollback',
    interactionHint: 'Click toggle to test failure',
    dos: [
      'Keep rollback contextual right next to the control that failed.',
      'Give a clear human reason ("Save failed").',
    ],
    donts: [
      'Do not silently swallow errors while leaving fake checked state.',
      'Do not wipe the user typed input on network failure.',
    ],
    codeSnippet: `async function toggleWithRollback(next: boolean) {
  const prev = enabled;
  setEnabled(next);
  setError(null);
  try {
    const res = await fetch('/api/pref', { method: 'PATCH', body: JSON.stringify({ enabled: next }) });
    if (!res.ok) throw new Error('Request failed');
  } catch {
    setEnabled(prev);
    setError('Save failed. Retry.');
  }
}`,
    tags: ['optimistic', 'error', 'rollback', 'resilience'],
  },
  {
    id: 'sonner-stacked-toasts',
    title: 'Expandable stacked toasts',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Multiple notifications collapse into a crisp stacked deck at rest and fan out smoothly on hover.',
    whenToUse: 'Apps emitting concurrent background notifications without cluttering the viewport corner.',
    prompt: 'Build Sonner-style expandable stacked toasts: stack items vertically with depth scaling (scale 1 - i*0.05, translateY -i*8px) at rest, then fan out to full gap height cleanly on hover.',
    timingSpec: '240ms · cubic-bezier(0.22, 1, 0.36, 1)',
    interactionHint: 'Hover deck or compare Flat',
    dos: [
      'Limit visible collapsed depth to 3 notifications.',
      'Allow keyboard focus and individual close buttons when expanded.',
    ],
    donts: [
      'Do not auto-hide error messages requiring user action.',
      'Do not cover primary corner controls with tall permanent stacks.',
    ],
    codeSnippet: `transform: expanded
  ? \`translateY(\${-depth * 42}px) scale(1)\`
  : \`translateY(\${-depth * 8}px) scale(\${1 - depth * 0.05})\`;`,
    tags: ['toast', 'sonner', 'stack', 'hover', 'feedback'],
  },
  {
    id: 'ai-starter-prompt-chips',
    title: 'Starter prompt chips',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Pairs a blank AI chat input with 3 concrete starter chips so users recognize good prompts immediately instead of staring at an empty box.',
    whenToUse: 'AI assistants, search consoles, copilots, and fresh workspace empty states.',
    prompt: 'Apply recognition over recall to empty AI inputs: render 2-3 concise domain-specific starter chips directly beside or above the input that populate and focus the field on click.',
    timingSpec: '0ms populate · 140ms focus highlight',
    interactionHint: 'Click a starter chip',
    dos: [
      'Make chips specific to real user jobs ("Audit contrast", not "Ask anything").',
      'Hide chips calmly once the conversation starts.',
    ],
    donts: [
      'Do not flood the input with 12 noisy emoji starter cards.',
      'Do not send the prompt unexpectedly if the user wanted to edit it first.',
    ],
    codeSnippet: `const STARTERS = ['Audit contrast ratios', 'Shorten hero copy', 'Add reduced-motion'];
{messages.length === 0 && (
  <div role="group" aria-label="Starter prompts" className="flex flex-wrap gap-2">
    {STARTERS.map((label) => (
      <button
        key={label}
        type="button"
        onClick={() => { setPrompt(label); inputRef.current?.focus(); }}
        className="px-3 py-1.5 rounded-full text-xs font-medium bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800"
      >
        {label}
      </button>
    ))}
  </div>
)}`,
    tags: ['ai', 'chips', 'empty-state', 'ux', 'input'],
  },
  {
    id: 'origin-aware-citation-popover',
    title: 'Origin-aware citation popover',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Expands inline citation details directly from the clicked [1] or [2] badge instead of flashing a detached centered modal.',
    whenToUse: 'AI answers with inline references, footnotes, glossary hints, and diff markers.',
    prompt: 'Anchor citation popovers directly to the clicked inline badge with transform-origin set to the trigger corner (scale 0.94 -> 1 + opacity fade over 170ms ease-out).',
    timingSpec: '170ms ease-out · origin-anchored',
    interactionHint: 'Click [1] or [2]',
    dos: [
      'Close cleanly on Escape or clicking outside the citation popover.',
      'Highlight the active citation badge while its popover is open.',
    ],
    donts: [
      'Do not hijack the full viewport with a modal just to show one footnote.',
      'Do not scale citation popovers from screen center.',
    ],
    codeSnippet: `.citation-pop {
  transform-origin: top left;
  opacity: 0;
  transform: scale(0.95) translateY(-2px);
  transition: opacity 150ms ease-out, transform 170ms cubic-bezier(0.22, 1, 0.36, 1);
}
.citation-pop[data-open="true"] { opacity: 1; transform: scale(1) translateY(0); }
@media (prefers-reduced-motion: reduce) {
  .citation-pop { transform: none; transition: opacity 120ms ease; }
}`,
    tags: ['ai', 'citation', 'popover', 'origin', 'feedback'],
  },
  {
    id: 'toast-pause-on-hover',
    title: 'Pause-on-hover toast countdown',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Freezes an auto-dismiss toast timer the instant the user hovers or focuses it, then resumes smoothly on leave.',
    whenToUse: 'Toasts containing Undo, Retry, or short messages users need time to read.',
    prompt: 'Pause toast auto-dismiss timers whenever the pointer hovers the toast, keyboard focus sits inside, or document.hidden is true (animation-play-state: paused).',
    timingSpec: '4.5s linear countdown · hover pause',
    interactionHint: 'Hover toast to pause',
    dos: [
      'Display a thin linear progress bar so remaining read time is visible.',
      'Always allow explicit close and action click while paused.',
    ],
    donts: [
      'Do not yank a toast away right as the user moves to click Undo.',
      'Do not auto-dismiss critical errors requiring user intervention.',
    ],
    codeSnippet: `@keyframes toast-progress {
  from { transform: scaleX(1); }
  to   { transform: scaleX(0); }
}
.toast .timer {
  transform-origin: left;
  animation: toast-progress 4.5s linear forwards;
}
.toast:hover .timer,
.toast:focus-within .timer {
  animation-play-state: paused;
}
@media (prefers-reduced-motion: reduce) {
  .toast .timer { animation: none; }
}`,
    tags: ['toast', 'timer', 'ux', 'hover', 'feedback'],
  },
  {
    id: 'smart-chat-auto-scroll',
    title: 'Smart auto-scroll pin (ChatGPT / iMessage)',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Pins a streaming feed to the bottom only while the user is at the bottom — scrolling up disengages pin and reveals a Jump to latest pill.',
    whenToUse: 'AI token streams, live logs, chat threads, and build output viewers.',
    prompt: 'Implement smart auto-scroll pinning: track nearBottom = scrollHeight - scrollTop - clientHeight < 28 on scroll. Only scroll to bottom on new chunks when pinned is true; when false, show a floating "Jump to latest ↓" capsule button that smoothly scrolls down and re-enables pinning.',
    timingSpec: '28px bottom threshold · smooth snap on click',
    interactionHint: 'Scroll up while streaming',
    dos: [
      'Never yank users back to the bottom while they are reading earlier messages.',
      'Re-engage automatic pinning automatically when users scroll back down to bottom.',
    ],
    donts: [
      'Do not run unconditional scrollIntoView on every streamed token.',
      'Do not hide the Jump to latest button when new lines arrive off-screen.',
    ],
    codeSnippet: `const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 28;
setPinned(nearBottom);
if (pinned) el.scrollTop = el.scrollHeight;`,
    tags: ['ai', 'chat', 'stream', 'scroll', 'chatgpt', 'imessage', 'logs'],
  },
  {
    id: 'border-beam',
    title: 'Border beam',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'A tight single-arc luminous comet orbits a 1.5px prompt-card hairline while AI processing is active, keeping waiting states focused without flooding the interior.',
    whenToUse: 'AI prompt boxes, composer inputs, and active reasoning cards where a full-perimeter glow feels too loud.',
    prompt: 'Add a focused single-arc border beam around a dark AI prompt card while processing: mask a narrow conic-gradient comet inside a 1.5px padding border over a solid inner surface with matching inner border-radius (calc(16px - 1.5px)). Rotate strictly via transform: rotate(), fade out cleanly on idle, and freeze to a calm static hairline under prefers-reduced-motion: reduce.',
    timingSpec: '2.6s linear infinite · 1.5px masked arc',
    interactionHint: 'Toggle active · compare Spinner',
    dos: [
      'Keep the luminous arc tight (15–25% of the circle) so the beam reads as a crisp comet rather than a neon box.',
      'Fade the beam smoothly to opacity 0 once processing finishes so idle cards stay quiet.',
    ],
    donts: [
      'Do not leave border beams orbiting idle inputs or marketing cards permanently.',
      'Do not animate border-color gradients with heavy blur that lowers text contrast inside the card.',
    ],
    codeSnippet: `.beam-card { position: relative; border-radius: 16px; padding: 1.5px; overflow: hidden; }
.beam-arc {
  position: absolute; inset: -100%;
  background: conic-gradient(from 0deg, transparent 0deg 275deg, rgba(255,255,255,0.2) 315deg, #60a5fa 345deg, #ffffff 356deg, transparent 360deg);
  animation: border-beam 2.6s linear infinite;
}
.beam-inner { position: relative; z-index: 1; border-radius: calc(16px - 1.5px); background: #09090b; }
@keyframes border-beam { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .beam-arc { animation: none; opacity: 0.35; } }`,
    tags: ['ai', 'border', 'beam', 'loading', 'prompt', 'processing'],
    source: SRC_T10,
  },
  {
    id: 'thinking-orbs',
    title: 'Thinking orbs',
    category: 'loading-feedback',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'A compact dark AI status pill whose dot cluster switches motion choreography by agent phase (Listening, Working, Searching) so users read state at a glance.',
    whenToUse: 'Voice assistants, coding agent status pills, streaming composers, and multi-stage tool-call indicators.',
    prompt: 'Build a compact dark status pill containing 5 thinking orb dots and a concise phase label (Listening, Working, Searching). Assign distinct staggered CSS transform/opacity keyframes per phase (symmetric vertical wave for Listening, breathing pulse cascade for Working, left-to-right scan sweep for Searching). Expose role="status" and aria-live="polite", and stop dot animations under prefers-reduced-motion: reduce.',
    timingSpec: '0.85s–1.15s staggered per phase',
    interactionHint: 'Switch Listening / Working / Searching',
    dos: [
      'Pair distinct dot choreography with a plain-text status label so color is never the sole cue.',
      'Keep dot size and capsule width steady so switching phases avoids layout jump.',
    ],
    donts: [
      'Do not reuse the exact same generic spinner across listening, working, and searching states.',
      'Do not strobe dots rapidly or omit aria-live="polite" status announcements.',
    ],
    codeSnippet: `<div role="status" aria-live="polite" className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-3.5 py-2">
  <span className="flex items-center gap-1" aria-hidden="true">
    {[0, 1, 2, 3, 4].map((i) => (
      <span key={i} className={\`h-1.5 w-1.5 rounded-full \${orbClass}\`} style={{ animationDelay: \`\${i * delayMs}ms\` }} />
    ))}
  </span>
  <span className="text-xs font-medium text-zinc-100">{label}</span>
</div>
@media (prefers-reduced-motion: reduce) { .orb { animation: none; opacity: 0.7; } }`,
    tags: ['ai', 'orbs', 'thinking', 'status', 'loader', 'dots', 'pill'],
    source: SRC_T10,
  },
];
