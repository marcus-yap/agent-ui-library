import type { LayoutBlueprint, StyleKit } from '../types/catalog';

export const OKLCH_HUE_PRESETS = [
  { id: 'apple-blue', label: 'Apple Blue', hue: 252, chroma: 0.19 },
  { id: 'stripe-indigo', label: 'Stripe Indigo', hue: 274, chroma: 0.2 },
  { id: 'safety-orange', label: 'Safety Orange', hue: 40, chroma: 0.22 },
  { id: 'editorial-forest', label: 'Forest Green', hue: 156, chroma: 0.14 },
  { id: 'warm-stone', label: 'Warm Stone', hue: 75, chroma: 0.03 },
  { id: 'crimson', label: 'Crimson Signal', hue: 25, chroma: 0.21 },
];

export const CONTRAST_PRESET_PAIRS = [
  { label: 'Apple Light', fg: '#1D1D1F', bg: '#FFFFFF' },
  { label: 'Apple Blue Link', fg: '#0066CC', bg: '#FFFFFF' },
  { label: 'Muted Light', fg: '#6E6E73', bg: '#FFFFFF' },
  { label: 'Dark Primary', fg: '#E4E4E7', bg: '#161617' },
  { label: 'Dark Muted', fg: '#A1A1A6', bg: '#1D1D1F' },
  { label: 'Fail Sample', fg: '#9CA3AF', bg: '#FFFFFF' },
];

export const STYLE_KITS: StyleKit[] = [
  {
    id: 'apple-hig-clean',
    name: 'Apple HIG Clean',
    vibe: 'Calm · Optical · Native',
    summary: 'Pure system sans typography, white/cool-gray surfaces, translucent floating chrome, and one disciplined blue accent.',
    fontPair: 'SF Pro Display / SF Pro Text + SF Mono',
    radiusSpec: '8px controls · 16–18px cards · 9999px pills',
    motionSpec: '220ms cubic-bezier(0.22, 1, 0.36, 1)',
    light: { bg: '#FFFFFF', surface: '#F5F5F7', accent: '#0071E3', ink: '#1D1D1F', muted: '#6E6E73', border: 'rgba(0,0,0,0.08)' },
    dark: { bg: '#161617', surface: '#1D1D1F', accent: '#2997FF', ink: '#F5F5F7', muted: '#A1A1A6', border: 'rgba(255,255,255,0.1)' },
    designMdPrompt: `Adopt an Apple HIG Clean aesthetic:
- Typography: Pure system sans (-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", sans-serif) with -0.03em display tracking, 1.47 body leading, tabular-nums on numbers.
- Colors: Light #FFFFFF canvas / #F5F5F7 subtle surface / #1D1D1F ink / #0071E3 accent; Dark #161617 canvas / #1D1D1F surface / #F5F5F7 ink / #2997FF accent.
- Surfaces: Unboxed reading layouts; apply blur(20px) saturate(180%) strictly to floating navigation chrome with solid prefers-reduced-transparency fallbacks.
- Radii & Motion: 8px inputs, 16-18px stages, capsule pills; 220ms ease-out transitions.`,
    cssTokens: `:root { --bg:#ffffff; --surface:#f5f5f7; --ink:#1d1d1f; --muted:#6e6e73; --accent:#0071e3; --border:rgba(0,0,0,0.08); --radius:16px; }
.dark { --bg:#161617; --surface:#1d1d1f; --ink:#f5f5f7; --muted:#a1a1a6; --accent:#2997ff; --border:rgba(255,255,255,0.1); }`,
    tags: ['apple', 'hig', 'clean', 'native', 'light', 'dark', 'sf-pro'],
  },
  {
    id: 'linear-obsidian',
    name: 'Linear Obsidian',
    vibe: 'Sharp · Keyboard-First · Dark',
    summary: 'Disciplined dark luminance ladder framed by translucent white hairlines and quiet cool-indigo focus states.',
    fontPair: 'Inter + JetBrains Mono (IDs only)',
    radiusSpec: '6px controls · 10px panels · 1px hairlines',
    motionSpec: '140ms ease-out · 0ms on row selection',
    defaultDark: true,
    light: { bg: '#0B0C0E', surface: '#141518', accent: '#5E6AD2', ink: '#F7F8F8', muted: '#94969E', border: 'rgba(255,255,255,0.09)' },
    designMdPrompt: `Adopt a Linear Obsidian developer-tool aesthetic:
- Colors: Step surface luminance upward (#0B0C0E canvas -> #141518 panel -> #1E1F24 hover). Soft #F7F8F8 primary ink, #94969E metadata, single #5E6AD2 accent.
- Borders: Translucent 9% white hairlines instead of opaque gray strokes.
- Density & Ergonomics: Compact 13px UI rows, tabular-nums on IDs/dates, visible shortcut keycaps, ⌘K command menu, and instant 0ms row highlighting.
- Avoid neon cyan/purple glows or heavy drop shadows.`,
    cssTokens: `:root { --bg:#0b0c0e; --surface:#141518; --elev:#1e1f24; --ink:#f7f8f8; --muted:#94969e; --accent:#5e6ad2; --border:rgba(255,255,255,0.09); --radius:10px; }`,
    tags: ['linear', 'dark', 'obsidian', 'saas', 'devtool', 'keyboard'],
  },
  {
    id: 'swiss-braun',
    name: 'Swiss / Braun Utilitarian',
    vibe: 'Matte · Exact · Signal Accent',
    summary: 'Industrial matte gray framing stark flat white cards, exact 4px alignment, and one unmistakable safety-orange signal.',
    fontPair: 'Inter / Helvetica Neue + IBM Plex Mono (specs)',
    radiusSpec: '2px tags · 6px controls · 0 shadows',
    motionSpec: '120ms mechanical ease-out',
    light: { bg: '#EBEBEB', surface: '#FFFFFF', accent: '#FF5500', ink: '#111111', muted: '#595959', border: 'rgba(0,0,0,0.14)' },
    designMdPrompt: `Adopt a Swiss / Braun Utilitarian aesthetic:
- Colors: Matte #EBEBEB canvas, flat stark #FFFFFF frames, #111111 ink, #595959 muted copy, single #FF5500 safety-orange accent strictly for primary triggers/active states.
- Structure: Exact 4px grid alignment, crisp 1px hairline rules, zero drop shadows, zero gradients, zero glass blur.
- Typography: Tight neutral sans headings paired with tabular-nums mono strictly for technical specs and measurements.`,
    cssTokens: `:root { --bg:#ebebeb; --surface:#ffffff; --ink:#111111; --muted:#595959; --accent:#ff5500; --border:rgba(0,0,0,0.14); --radius:4px; }`,
    tags: ['swiss', 'braun', 'industrial', 'utilitarian', 'orange', 'grid'],
  },
  {
    id: 'stripe-editorial',
    name: 'Stripe Editorial Press',
    vibe: 'Warm Paper · Literary · Crisp',
    summary: 'Bookish pale parchment surfaces, heritage navy ink, classical serif display titles, and unhurried whitespace.',
    fontPair: 'Newsreader / Georgia + Inter',
    radiusSpec: '4px rules · 8px frames · hairline dividers',
    motionSpec: '260ms cubic-bezier(0.22, 1, 0.36, 1)',
    light: { bg: '#F4F1EA', surface: '#FAF8F4', accent: '#1E3A5F', ink: '#1D1C1A', muted: '#5E5B55', border: 'rgba(29,28,26,0.12)' },
    designMdPrompt: `Adopt a Stripe Editorial Press aesthetic:
- Colors: Warm parchment #F4F1EA canvas, #FAF8F4 elevated paper, #1D1C1A charcoal ink, #5E5B55 secondary copy, single deep heritage navy #1E3A5F accent.
- Typography: Classical serif display titles with gentle tight tracking; crisp readable sans body capped at 62ch measure with 1.6 leading.
- Avoid SaaS clichés: zero glow, zero eyebrow pills, zero 3-column icon boxes. Use hairline rules and vertical rhythm.`,
    cssTokens: `:root { --bg:#f4f1ea; --surface:#faf8f4; --ink:#1d1c1a; --muted:#5e5b55; --accent:#1e3a5f; --border:rgba(29,28,26,0.12); --radius:6px; }`,
    tags: ['editorial', 'press', 'serif', 'warm', 'paper', 'navy'],
  },
  {
    id: 'japandi-warm',
    name: 'Japandi Warm Stone',
    vibe: 'Serene · Natural · Spacious',
    summary: 'Soft stone off-whites, muted earthy moss accent, generous margins, and quiet low-contrast calm.',
    fontPair: 'Cormorant Garamond / Instrument Sans (clean weight)',
    radiusSpec: '10px buttons · 18px soft frames',
    motionSpec: '320ms gentle ease-out · zero bounce',
    light: { bg: '#F7F5F0', surface: '#FFFFFF', accent: '#3F5E4D', ink: '#252422', muted: '#69655E', border: 'rgba(37,36,34,0.09)' },
    designMdPrompt: `Adopt a Japandi Warm Stone aesthetic:
- Colors: Soft stone #F7F5F0 canvas, #FFFFFF quiet cards, #252422 ink, #69655E warm gray metadata, restrained forest-moss #3F5E4D accent.
- Layout: Double the whitespace you think you need; keep each section to one focal subject and short sentence-case headings.
- Motion: Slow, grounded 280-340ms ease-out fades and shifts with zero overshoot or bounce.`,
    cssTokens: `:root { --bg:#f7f5f0; --surface:#ffffff; --ink:#252422; --muted:#69655e; --accent:#3f5e4d; --border:rgba(37,36,34,0.09); --radius:16px; }`,
    tags: ['japandi', 'calm', 'stone', 'forest', 'minimal', 'warm'],
  },
  {
    id: 'industrial-signal',
    name: 'Archival Manual',
    vibe: 'Technical · Crisp · Vermilion',
    summary: 'High-contrast stone drafting sheet with crisp ledger dividers, tabular columns, and one vermilion stamp accent.',
    fontPair: 'Inter + IBM Plex Mono (tabular ledgers)',
    radiusSpec: '0–4px corners · strict horizontal rules',
    motionSpec: '140ms crisp linear/ease-out',
    light: { bg: '#F2F2EF', surface: '#FFFFFF', accent: '#D9381E', ink: '#121212', muted: '#525252', border: 'rgba(18,18,18,0.16)' },
    designMdPrompt: `Adopt an Archival Technical Manual aesthetic:
- Colors: Pale drafting stone #F2F2EF, flat #FFFFFF ledger cells, #121212 ink, single vermilion #D9381E stamp accent.
- Structure: Horizontal hairline rules organizing data into aligned tabular columns; zero drop shadows, zero rounded pills on structural panels.
- Tone: Direct ASD-STE100 plain technical language throughout.`,
    cssTokens: `:root { --bg:#f2f2ef; --surface:#ffffff; --ink:#121212; --muted:#525252; --accent:#d9381e; --border:rgba(18,18,18,0.16); --radius:2px; }`,
    tags: ['archival', 'manual', 'vermilion', 'technical', 'tabular', 'red'],
  },
  {
    id: 'architectural-mono',
    name: 'Architectural Monochrome',
    vibe: 'Stark · Crisp · Zero-Noise',
    summary: 'Pure black-and-white contrast hierarchy where color appears only to encode semantic status or focus.',
    fontPair: 'Geist / Inter + Geist Mono',
    radiusSpec: '6px controls · 12px cards · sharp hairlines',
    motionSpec: '160ms ease-out',
    light: { bg: '#FFFFFF', surface: '#FAFAFA', accent: '#000000', ink: '#111111', muted: '#666666', border: 'rgba(0,0,0,0.09)' },
    dark: { bg: '#0A0A0A', surface: '#141414', accent: '#FFFFFF', ink: '#EDEDED', muted: '#888888', border: 'rgba(255,255,255,0.1)' },
    designMdPrompt: `Adopt an Architectural Monochrome aesthetic:
- Colors: Pure #FFFFFF / #FAFAFA light (or #0A0A0A / #141414 dark). Primary CTA uses inverted high-contrast monochrome ink. Reserve chromatic hue strictly for semantic status (success, error, warning, info).
- Layout: Crisp exposed structural hairlines, generous padding, zero decorative gradients or ambient blobs.
- Controls: Width-locked loading buttons and razor-sharp focus-visible rings.`,
    cssTokens: `:root { --bg:#ffffff; --surface:#fafafa; --ink:#111111; --muted:#666666; --accent:#000000; --border:rgba(0,0,0,0.09); --radius:10px; }
.dark { --bg:#0a0a0a; --surface:#141414; --ink:#ededed; --muted:#888888; --accent:#ffffff; --border:rgba(255,255,255,0.1); }`,
    tags: ['monochrome', 'vercel', 'minimal', 'stark', 'black-white'],
  },
  {
    id: 'expressive-consumer',
    name: 'Expressive Cobalt',
    vibe: 'Friendly · Tactile · Bright',
    summary: 'Airy cream-white canvas anchored by one confident cobalt accent and joyful rounded pill ergonomics.',
    fontPair: 'Plus Jakarta Sans / SF Pro Rounded + Inter',
    radiusSpec: '14px cards · 9999px primary actions',
    motionSpec: '280ms spring / cubic-bezier(0.34, 1.4, 0.64, 1)',
    light: { bg: '#FAF9F6', surface: '#FFFFFF', accent: '#2E4BFF', ink: '#14151A', muted: '#60636F', border: 'rgba(20,21,26,0.08)' },
    designMdPrompt: `Adopt an Expressive Cobalt consumer-app aesthetic:
- Colors: Clean off-white #FAF9F6 canvas, crisp #FFFFFF sheets, #14151A ink, bold cobalt #2E4BFF primary buttons.
- Controls: Generous 48px tap targets, rounded-full CTAs, soft layered elevation on sheets and floating docks.
- Motion: Tactile spring overshoot strictly on switches, pops, and tray reveals (<320ms).`,
    cssTokens: `:root { --bg:#faf9f6; --surface:#ffffff; --ink:#14151a; --muted:#60636f; --accent:#2e4bff; --border:rgba(20,21,26,0.08); --radius:18px; }`,
    tags: ['consumer', 'mobile', 'cobalt', 'friendly', 'spring', 'arc'],
  },
  {
    id: 'high-density-terminal',
    name: 'Telemetry Night',
    vibe: 'Glanceable · Crisp · Cabin-Dark',
    summary: 'High-contrast dark telemetry surfaces with oversized tabular readouts and semantic emerald live indicators.',
    fontPair: 'SF Pro Display + SF Mono (telemetry)',
    radiusSpec: '12px cards · 9999px live badges',
    motionSpec: '180ms ease-out · instant data swaps',
    defaultDark: true,
    light: { bg: '#0A0B0E', surface: '#151821', accent: '#34C759', ink: '#F5F5F7', muted: '#989CA8', border: 'rgba(255,255,255,0.09)' },
    designMdPrompt: `Adopt a Telemetry Night real-time dashboard aesthetic:
- Colors: Deep #0A0B0E canvas, #151821 elevated metric cards, #F5F5F7 high-contrast readouts, semantic #34C759 live/on-time green (amber for warnings, red for urgent).
- Typography: Large bold tabular-nums for live clocks, counters, and codes; crisp uppercase micro-labels only for tiny 10-11px field codes.
- Zero decorative clutter; every card answers one live status question at arm's length.`,
    cssTokens: `:root { --bg:#0a0b0e; --surface:#151821; --ink:#f5f5f7; --muted:#989ca8; --accent:#34c759; --border:rgba(255,255,255,0.09); --radius:14px; }`,
    tags: ['telemetry', 'dark', 'dashboard', 'live', 'emerald', 'flighty'],
  },
  {
    id: 'calm-document-paper',
    name: 'Fintech Slate',
    vibe: 'Trustworthy · Crisp · Structured',
    summary: 'Cool slate-white trust palette paired with deep navy ink, crisp indigo actions, and hairline proof cards.',
    fontPair: 'Inter + SF Mono (API snippets)',
    radiusSpec: '8px inputs · 12px proof cards',
    motionSpec: '200ms cubic-bezier(0.16, 1, 0.3, 1)',
    light: { bg: '#F6F9FC', surface: '#FFFFFF', accent: '#635BFF', ink: '#0A2540', muted: '#425466', border: 'rgba(10,37,64,0.09)' },
    designMdPrompt: `Adopt a Fintech Slate trust-focused SaaS aesthetic:
- Colors: Soft cool-slate #F6F9FC canvas, pure #FFFFFF proof cards, authoritative deep navy #0A2540 ink, #425466 body copy, restrained #635BFF primary accent.
- Components: Compact realistic UI/code specimens instead of abstract illustrations; tabular-nums across all prices and totals; blur-time form validation and locked button widths during async states.`,
    cssTokens: `:root { --bg:#f6f9fc; --surface:#ffffff; --ink:#0a2540; --muted:#425466; --accent:#635bff; --border:rgba(10,37,64,0.09); --radius:12px; }`,
    tags: ['fintech', 'stripe', 'slate', 'indigo', 'navy', 'trust'],
  },
];

export const LAYOUT_BLUEPRINTS: LayoutBlueprint[] = [
  {
    id: 'source-list-workspace',
    name: 'Source-List Workspace',
    bestFor: 'Libraries, docs, notes, macOS-style web apps',
    summary: 'Sticky 224px left navigation rail with recessed search paired against a generous unboxed reading/specimen canvas.',
    gridSpec: 'lg:grid-cols-[224px_minmax(0,1fr)] gap-10',
    kind: 'source-list',
    prompt: `Build a macOS-inspired Source-List Workspace layout:
- Left sidebar (224px, sticky, scrollable independently) with a recessed search input and contiguous zero-gap filter rows.
- Right main area with a crisp bottom-hairline header row and spacious 2-column unboxed specimen grid.
- On mobile (<1024px), collapse sidebar filters into a compact disclosure + single horizontal capsule strip.`,
    tailwindSnippet: `<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:grid lg:grid-cols-[224px_minmax(0,1fr)] lg:gap-10 items-start">
  <aside className="hidden lg:block sticky top-20 max-h-[calc(100vh-96px)] overflow-y-auto space-y-6">...</aside>
  <main className="min-w-0 space-y-6">...</main>
</div>`,
    tags: ['sidebar', 'source-list', 'macos', 'workspace', 'docs'],
  },
  {
    id: 'full-viewport-bento-hero',
    name: 'Full-Viewport Bento Hero',
    bestFor: 'Product hubs, studios, flagship showcases',
    summary: 'Centered optical headline filling 100dvh with a compact 3×2 desktop / 2×3 mobile grid of visual section portals and scroll cue.',
    gridSpec: 'min-h-[100dvh] · grid-cols-2 lg:grid-cols-3',
    kind: 'bento-hero',
    prompt: `Build a Full-Viewport Bento Hero shell:
- Use min-h-[100dvh] flex flex-col justify-between so content breathes cleanly without clipping on short laptops or phones.
- Keep top chrome borderless (wordmark left, circular controls right).
- Present 4-6 concise visual portal cards in grid-cols-2 lg:grid-cols-3 with live miniature previews inside each tile.
- Pair with a gentle scroll-cue button and optional chapter-boundary scroll resistance.`,
    tailwindSnippet: `<section className="min-h-[100dvh] flex flex-col justify-between py-10 px-4">
  <div className="flex-1 flex flex-col justify-center">
    <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-center">...</h1>
    <div className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl mx-auto w-full">...</div>
  </div>
  <button className="mx-auto text-xs text-neutral-500">Scroll to explore ↓</button>
</section>`,
    tags: ['hero', 'bento', 'viewport', 'landing', 'portal'],
  },
  {
    id: 'split-pane-ide',
    name: 'Three-Pane Inspector IDE',
    bestFor: 'Design tools, editors, email clients, dashboards',
    summary: 'Slim file/nav rail, fluid central canvas or feed, and crisp right-hand property inspector with quiet footer status bar.',
    gridSpec: 'grid-cols-[200px_1fr_280px] + 28px footer bar',
    kind: 'split-ide',
    prompt: `Build a Three-Pane Desktop Workspace shell:
- Left rail (200px): collapsible navigation tree.
- Center stage (1fr, overflow-y-auto): primary content or canvas.
- Right inspector (280px): tabular key-value properties and numeric scrubbers.
- Bottom status bar (28px): quiet background sync status. Add resizable dividers with wide 8px hit rails.`,
    tailwindSnippet: `<div className="h-[100dvh] grid grid-rows-[48px_1fr_28px]">
  <header className="border-b px-4 flex items-center justify-between">...</header>
  <div className="grid md:grid-cols-[200px_minmax(0,1fr)_280px] min-h-0">
    <aside className="hidden md:block border-r overflow-y-auto">...</aside>
    <main className="min-w-0 overflow-y-auto">...</main>
    <aside className="hidden lg:block border-l overflow-y-auto">...</aside>
  </div>
  <footer className="border-t px-3 flex items-center text-[11px]">Synced</footer>
</div>`,
    tags: ['ide', 'split-pane', 'desktop', 'inspector', 'dashboard'],
  },
  {
    id: 'settings-sheet',
    name: 'Grouped Settings Sheet',
    bestFor: 'Preferences, account controls, billing forms',
    summary: 'Single narrow column grouping related rows inside soft elevated surfaces with hairline inner dividers and aligned right controls.',
    gridSpec: 'max-w-2xl · divide-y hairline rows',
    kind: 'settings-sheet',
    prompt: `Build a calm Grouped Settings Sheet layout:
- Cap column width at max-w-2xl centered with generous breathing room.
- Group related controls inside rounded-[14px] subtle surface containers with internal divide-y hairline separators (no box around every row!).
- Keep label + short helper on left, switch/select/button aligned cleanly on right; commit button labels use specific verb+noun text.`,
    tailwindSnippet: `<div className="max-w-2xl mx-auto px-4 space-y-6">
  <section className="rounded-2xl bg-[var(--surface-subtle)] divide-y divide-[var(--ring)]">
    <div className="px-4 py-3.5 flex items-center justify-between gap-4">...</div>
    <div className="px-4 py-3.5 flex items-center justify-between gap-4">...</div>
  </section>
</div>`,
    tags: ['settings', 'forms', 'ios', 'preferences', 'sheet'],
  },
  {
    id: 'editorial-reader',
    name: 'Editorial Reading Column',
    bestFor: 'Articles, release notes, essays, documentation',
    summary: 'Optimal 62–68ch reading width with generous vertical cadence, floating side outline on wide screens, and crisp footnotes.',
    gridSpec: 'max-w-[65ch] · leading-[1.6]',
    kind: 'editorial-reader',
    prompt: `Build an Editorial Reading Column shell:
- Restrict prose width strictly to 62-68 characters (max-w-[65ch]) with 15-17px body text and 1.55-1.65 line height.
- Give H2 headings generous top spacing (mt-12) and subtle hairline breaks; keep interactive figures/demos wider than text when helpful.
- Avoid noisy sidebars or sticky promotional banners.`,
    tailwindSnippet: `<article className="max-w-[65ch] mx-auto px-5 py-12 space-y-6 text-[16px] leading-[1.6]">
  <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">...</h1>
  <p className="text-[var(--ink-muted)]">...</p>
</article>`,
    tags: ['editorial', 'reading', 'article', 'prose', 'typography'],
  },
  {
    id: 'mobile-bottom-dock',
    name: 'Adaptive Glass Island + Mobile Dock',
    bestFor: 'Cross-platform web apps, consumer tools, studios',
    summary: 'Top centered floating glass pill on desktop (≥768px) switching smoothly into a thumb-zone bottom frosted dock + detached search orb on phones.',
    gridSpec: 'Desktop: fixed top-3 · Mobile: fixed bottom-3',
    kind: 'mobile-dock',
    prompt: `Build an Adaptive Glass Island + Mobile Bottom Dock navigation shell:
- Desktop (>=768px): one centered floating frosted-glass pill at top-3 containing home mark, section tabs with sliding active indicator, search trigger, and theme toggle.
- Mobile (<768px): open top canvas + floating bottom frosted dock (icon + short label tabs) paired with a detached 44x44px circular Search orb right beside it, honoring env(safe-area-inset-bottom).
- Stack floating action/pack bars above the dock on mobile.`,
    tailwindSnippet: `{/* Desktop Glass Island */}
<nav className="hidden md:flex fixed top-3 left-1/2 -translate-x-1/2 z-30 rounded-full backdrop-blur-2xl px-2 py-1">...</nav>
{/* Mobile Bottom Dock + Detached Search Orb */}
<div className="md:hidden fixed bottom-[max(12px,env(safe-area-inset-bottom))] inset-x-3 z-30 flex justify-center gap-2">
  <nav className="rounded-full backdrop-blur-2xl px-1.5 py-1 flex items-center gap-0.5">...</nav>
  <button className="w-11 h-11 rounded-full backdrop-blur-2xl shrink-0">🔍</button>
</div>`,
    tags: ['dock', 'glass', 'adaptive', 'mobile', 'ios', 'thumb-zone'],
  },
];
