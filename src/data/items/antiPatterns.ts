import type { CatalogItem } from '../../types/catalog';

const SRC_T3 = {
  creator: '@charles.unemployed',
  label: '20 AI Design Slop Indicators',
  url: 'https://www.tiktok.com/@charles.unemployed/video/7703999846109318408',
};
const SRC_T10 = {
  creator: '@softgirlnocode',
  label: 'ASD-STE100 AI Writing',
  url: 'https://www.tiktok.com/@softgirlnocode/video/7724854510987873544',
};

export const ANTI_PATTERN_ITEMS: CatalogItem[] = [
  {
    id: 'slop-tags-and-pills',
    title: 'Tags & pills overuse',
    category: 'anti-patterns',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'AI covers cards in 5-8 bright pill badges that compete for attention and obscure the real data.',
    whenToUse: 'Avoid pill soup. Keep 0-1 real status badge and render metadata as quiet text.',
    prompt: 'Remove redundant colored tags and pills. Show at most one status pill per card and display secondary metadata as plain muted text separated by middle dots.',
    timingSpec: 'Anti-pattern · toggle Slop / Crafted',
    interactionHint: 'Toggle Slop vs Crafted',
    dos: ['Use a pill only when it signals actionable filter state or urgent status.'],
    donts: ['Do not wrap every category, date, version, and keyword in a bordered pill.'],
    codeSnippet: `<article className="p-4 rounded-xl bg-white dark:bg-zinc-900 space-y-1">
  <h3 className="text-sm font-semibold">Deploy workflow</h3>
  <p className="text-xs text-zinc-500">Actions · Updated 2d ago · v2.1</p>
</article>`,
    tags: ['anti-pattern', 'slop', 'badges', 'noise'],
    source: SRC_T3,
  },
  {
    id: 'slop-excessive-italics',
    title: 'Typography noise (italics, caps & kerning)',
    category: 'anti-patterns',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Mixing forced italics, wide-tracked ALL CAPS subtitles, and crushed negative kerning (-0.08em) breaks reading rhythm.',
    whenToUse: 'Use sentence case, upright headings, and gentle tracking (-0.02em max on display titles).',
    prompt: 'Remove decorative italics from headings, convert ALL CAPS wide-tracked subtitles to sentence case, set body tracking to 0em, and cap display headline tracking at -0.02em.',
    timingSpec: 'Anti-pattern · toggle Slop / Crafted',
    interactionHint: 'Toggle Slop vs Crafted',
    dos: ['Use font-weight (500-600), size, and sentence case for crisp hierarchy.'],
    donts: ['Do not alternate upright/italic words, track uppercase subtitles wide, or crush kerning below -0.03em.'],
    codeSnippet: `/* Crafted typography defaults */
.headline { font-style: normal; letter-spacing: -0.02em; }
.subtitle { text-transform: none; letter-spacing: 0; }`,
    tags: ['anti-pattern', 'slop', 'typography', 'italics', 'uppercase', 'tracking'],
    source: SRC_T3,
  },
  {
    id: 'slop-instrument-serif',
    title: 'Instrument Serif cliché',
    category: 'anti-patterns',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Dropping generic editorial display serifs onto utilitarian SaaS tools has become an instant AI-template tell.',
    whenToUse: 'Choose typography deliberately from your brand and reference sites.',
    prompt: 'Do not default to Instrument Serif for generic SaaS headings. Use a coherent grotesque/sans hierarchy (or pick fonts directly with the user).',
    timingSpec: 'Anti-pattern · toggle Slop / Crafted',
    interactionHint: 'Toggle Slop vs Crafted',
    dos: ['Match font personality to the actual product domain.'],
    donts: ['Do not inject italic editorial serif words inside technical dashboards by default.'],
    codeSnippet: `:root {
  --font-display: 'Plus Jakarta Sans', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
}
h1, h2 { font-family: var(--font-display); font-weight: 600; letter-spacing: -0.025em; }`,
    tags: ['anti-pattern', 'slop', 'fonts', 'serif'],
    source: SRC_T3,
  },
  {
    id: 'slop-overusing-dividers',
    title: 'Overusing dividers',
    category: 'anti-patterns',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Drawing solid horizontal rules between every single item fragments layouts into noisy cages.',
    whenToUse: 'Use whitespace, alignment, and subtle background tints first.',
    prompt: 'Remove unnecessary horizontal rules and borders between rows. Separate items using consistent vertical spacing (gap-3) and subtle hierarchy.',
    timingSpec: 'Anti-pattern · toggle Slop / Crafted',
    interactionHint: 'Toggle Slop vs Crafted',
    dos: ['Reserve hairlines strictly for distinct major sections or dense data tables.'],
    donts: ['Do not wrap every line of a card with a 1px solid border-b.'],
    codeSnippet: `<ul className="flex flex-col gap-3" role="list">
  {items.map((item) => (
    <li key={item.id} className="py-1 text-sm text-zinc-800 dark:text-zinc-200">{item.label}</li>
  ))}
</ul>`,
    tags: ['anti-pattern', 'slop', 'dividers', 'spacing'],
    source: SRC_T3,
  },
  {
    id: 'slop-color-shades-opacities',
    title: 'Muddy color shades & opacities',
    category: 'anti-patterns',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Mixing five competing translucent accent tints creates low contrast and amateur color harmony.',
    whenToUse: 'Stick to one disciplined neutral ramp and a single intentional accent.',
    prompt: 'Simplify the palette to one clean neutral scale plus one primary accent color. Remove random pastel alpha tints on cards and icons.',
    timingSpec: 'Anti-pattern · toggle Slop / Crafted',
    interactionHint: 'Toggle Slop vs Crafted',
    dos: ['Check text contrast ratios >= 4.5:1 for normal copy.'],
    donts: ['Do not assign blue, teal, amber, pink, and purple to sibling feature items.'],
    codeSnippet: `:root {
  --bg: #f7f7f9;
  --surface: #ffffff;
  --ink: #1d1d1f;
  --ink-muted: #63636c;
  --accent: #0071e3; /* 1 focused accent */
}`,
    tags: ['anti-pattern', 'slop', 'color', 'contrast'],
    source: SRC_T3,
  },
  {
    id: 'slop-containers-with-borders',
    title: 'Bordered card soup & visual clutter',
    category: 'anti-patterns',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Nesting bordered boxes inside bordered boxes, fake telemetry widgets, and unreadable 9-box diagrams fatigues users.',
    whenToUse: 'Keep surface nesting to 1-2 levels, 1 core fact per card, and 3-5 clear nodes per diagram.',
    prompt: 'Flatten nested bordered boxes, strip fake CPU/latency gauges, and simplify box-and-arrow diagrams to 3-5 scannable nodes using whitespace and subtle surface shifts.',
    timingSpec: 'Anti-pattern · toggle Slop / Crafted',
    interactionHint: 'Toggle Slop vs Crafted',
    dos: ['Use open layouts with subtle hairline rings only on top-level cards.'],
    donts: ['Do not put borders on every heading/stat, fake telemetry chrome, or 8px spaghetti diagrams.'],
    codeSnippet: `/* Flatten inner wrappers and show one real metric */
<article className="card-shell p-4 space-y-1">
  <div className="text-xs text-zinc-500">Active users</div>
  <div className="text-2xl font-semibold tabular-nums">1,482</div>
</article>`,
    tags: ['anti-pattern', 'slop', 'borders', 'nesting', 'clutter', 'diagrams'],
    source: SRC_T3,
  },
  {
    id: 'slop-code-breadcrumbs',
    title: 'Decorative code breadcrumbs',
    category: 'anti-patterns',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Pasting fake file paths like "src / core / engine.ts" on non-code cards mimics AI dev templates.',
    whenToUse: 'Show file paths only inside real editors, code diffs, or file explorers.',
    prompt: 'Remove decorative fake file-path breadcrumbs (such as "src / core / auth.ts") from marketing cards and non-code UI. Show real human headings and navigation breadcrumbs only where route hierarchy matters.',
    timingSpec: 'Anti-pattern · toggle Slop / Crafted',
    interactionHint: 'Toggle Slop vs Crafted',
    dos: ['Use real human titles and navigation breadcrumbs when hierarchy matters.'],
    donts: ['Do not add mock "~/app/workflow.yaml" headers to ordinary feature boxes.'],
    codeSnippet: `/* Use a real section title instead of fake path chrome */
<h3 className="text-sm font-semibold">Team sync</h3>`,
    tags: ['anti-pattern', 'slop', 'chrome', 'breadcrumbs'],
    source: SRC_T3,
  },
  {
    id: 'slop-eyebrows',
    title: 'Eyebrow & section-number spam',
    category: 'anti-patterns',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Sparkled uppercase eyebrow pills and arbitrary "01 /", "02 /" prefixes on unordered sections add synthetic noise.',
    whenToUse: 'Start sections straight with a direct heading; reserve numbers for sequential steps.',
    prompt: 'Delete decorative sparkle eyebrow labels and arbitrary "01 /", "02 /" prefixes from unordered sections and cards.',
    timingSpec: 'Anti-pattern · toggle Slop / Crafted',
    interactionHint: 'Toggle Slop vs Crafted',
    dos: ['Use clear scannable headings; reserve numbers for ordered instructions.'],
    donts: ['Do not put "✦ NEXT-GEN" eyebrows or "01 · Features" on unordered blocks.'],
    codeSnippet: `<section className="space-y-1.5">
  <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Keyboard shortcuts</h2>
  <p className="text-sm text-zinc-600 dark:text-zinc-400">Press Command+K anywhere to jump.</p>
</section>`,
    tags: ['anti-pattern', 'slop', 'eyebrow', 'numbers', 'headings'],
    source: SRC_T3,
  },
  {
    id: 'slop-dithering',
    title: 'Gratuitous dithering',
    category: 'anti-patterns',
    renderMode: 'canvas',
    origin: 'tiktok',
    summary: 'Slapping harsh Bayer pixel dithering behind text kills sharpness and looks like visual static.',
    whenToUse: 'Use clean tonal gradients or solid surfaces; reserve dithering for intentional retro art.',
    prompt: 'Remove noisy dithering overlays behind UI text and controls. Use crisp solid neutral surfaces or very subtle tonal depth.',
    timingSpec: 'Canvas Bayer pattern vs clean surface',
    interactionHint: 'Toggle Slop vs Crafted',
    dos: ['Keep text backgrounds smooth and high-contrast.'],
    donts: ['Do not overlay pixel-noise dithering across entire dashboards.'],
    codeSnippet: `.surface-clean {
  background-color: var(--surface, #ffffff);
  color: var(--ink, #1d1d1f);
  box-shadow: 0 0 0 1px rgba(17, 17, 19, 0.08);
}`,
    tags: ['anti-pattern', 'slop', 'canvas', 'texture'],
    source: SRC_T3,
  },
  {
    id: 'slop-ascii-images',
    title: 'Gratuitous ASCII images',
    category: 'anti-patterns',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Filler ASCII art blocks take up prime hero real estate while communicating nothing useful.',
    whenToUse: 'Show real product previews, interactive demos, or crisp typography.',
    prompt: 'Replace decorative ASCII art filler blocks with an authentic interactive UI preview, a crisp 3-node architecture diagram, or calm negative space that communicates real product state.',
    timingSpec: 'Anti-pattern · toggle Slop / Crafted',
    interactionHint: 'Toggle Slop vs Crafted',
    dos: ['Use ASCII art only in genuine CLI README banners or retro games.'],
    donts: ['Do not dump unreadable ASCII boxes on marketing landing cards.'],
    codeSnippet: `<div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 flex items-center justify-between text-xs">
  <span className="font-medium">Build status</span>
  <span className="font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">100% passing</span>
</div>`,
    tags: ['anti-pattern', 'slop', 'ascii', 'filler'],
    source: SRC_T3,
  },
  {
    id: 'slop-squircles',
    title: 'Overused squircles',
    category: 'anti-patterns',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Wrapping every tiny icon, stat, and badge in chunky oversized rounded squares creates repetitive clutter.',
    whenToUse: 'Use clean unboxed icons in text rows and reserve rounded frames for main controls.',
    prompt: 'Remove redundant chunky squircle containers wrapped around small icons. Render icons cleanly alongside their label.',
    timingSpec: 'Anti-pattern · toggle Slop / Crafted',
    interactionHint: 'Toggle Slop vs Crafted',
    dos: ['Keep border-radius proportional to element size.'],
    donts: ['Do not box every 14px Lucide icon inside a 44px tinted squircle.'],
    codeSnippet: `/* Clean inline icon + label */
<div className="flex items-center gap-2"><Zap className="w-4 h-4" /><span>Fast sync</span></div>`,
    tags: ['anti-pattern', 'slop', 'icons', 'radius'],
    source: SRC_T3,
  },
  {
    id: 'slop-excessive-mono-fonts',
    title: 'Excessive mono fonts',
    category: 'anti-patterns',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Setting labels, navigation, and paragraphs in monospace hurts readability and mimics generic dev-tool templates.',
    whenToUse: 'Reserve monospace strictly for code snippets, shortcuts, hashes, and CLI flags.',
    prompt: 'Switch body copy, headings, and UI labels back to the sans-serif UI font. Keep monospace strictly for code, shortcuts, and tokens.',
    timingSpec: 'Anti-pattern · toggle Slop / Crafted',
    interactionHint: 'Toggle Slop vs Crafted',
    dos: ['Use tabular-nums on sans-serif figures instead of switching to mono.'],
    donts: ['Do not render entire marketing pages in JetBrains Mono.'],
    codeSnippet: `body { font-family: 'Inter', system-ui, sans-serif; }
code, pre, kbd { font-family: 'JetBrains Mono', monospace; }`,
    tags: ['anti-pattern', 'slop', 'typography', 'monospace'],
    source: SRC_T3,
  },
  {
    id: 'slop-purple-cyan-glow',
    title: 'Neon SaaS glow, ambient orbs & fake hype',
    category: 'anti-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Purple-to-cyan gradients, drifting ambient orbs, pastel wash backgrounds, glowing pricing tiers, and invented testimonials scream AI template.',
    whenToUse: 'Anchor UI on solid neutral surfaces, one honest accent, equal-height pricing tiers, and real grounded metrics.',
    prompt: 'Remove purple-cyan gradients, washed pastel backgrounds, drifting blurred orbs, glowing "MOST POPULAR" cards, and placeholder testimonials ("Sarah, Head of Growth"). Use crisp solid surfaces, one solid accent button, and real attributed stats.',
    timingSpec: 'Anti-pattern · toggle Slop / Crafted',
    interactionHint: 'Toggle Slop vs Crafted',
    dos: ['Highlight recommended plans quietly with one crisp border ring and show real units/sources.'],
    donts: ['Do not generate dark indigo neon glow themes, fake metrics, or invented quotes unprompted.'],
    codeSnippet: `/* Crafted: crisp neutral base + solid button */
.surface { background: var(--bg); }
.btn-primary { background: #111113; color: #fff; }`,
    tags: ['anti-pattern', 'slop', 'neon', 'gradients', 'orbs', 'pricing', 'testimonials', 'color'],
  },
  {
    id: 'slop-three-column-icon-grid',
    title: '3-column icon-box feature grid',
    category: 'anti-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Three identical tinted icon squares above generic two-line blurbs create forgettable sameness.',
    whenToUse: 'Show actual product value using crisp asymmetric rows or focused previews.',
    prompt: 'Avoid boilerplate 3-column icon-square feature grids. Present capabilities with concise inline lists, clear metrics, or interactive previews.',
    timingSpec: 'Anti-pattern · toggle Slop / Crafted',
    interactionHint: 'Toggle Slop vs Crafted',
    dos: ['Vary layout rhythm based on the real importance of each feature.'],
    donts: ['Do not give every feature an identical colored icon square + buzzword blurb.'],
    codeSnippet: `<div className="p-4 rounded-xl bg-white dark:bg-zinc-900 flex items-center justify-between">
  <div>
    <h3 className="text-sm font-semibold">Search latency</h3>
    <p className="text-xs text-zinc-500">Median query response</p>
  </div>
  <span className="text-lg font-semibold tabular-nums">14 ms</span>
</div>`,
    tags: ['anti-pattern', 'slop', 'layout', 'grid'],
  },
  {
    id: 'slop-low-contrast-glassmorphism',
    title: 'Low-contrast glassmorphism everywhere',
    category: 'anti-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Translucent frosted panels over busy saturated art drop contrast below readable thresholds.',
    whenToUse: 'Reserve backdrop-filter blur strictly for sticky navs and floating bars.',
    prompt: 'Replace low-contrast glassmorphic cards with crisp opaque surfaces maintaining >= 4.5:1 body contrast and >= 3:1 UI borders. Reserve backdrop-filter blur strictly for floating navigation chrome with a Reduce Transparency fallback.',
    timingSpec: 'Anti-pattern · toggle Slop / Crafted',
    interactionHint: 'Toggle Slop vs Crafted',
    dos: ['Limit backdrop blur to navigation overlays above scrolled text.'],
    donts: ['Do not stack translucent white cards over loud diagonal photos.'],
    codeSnippet: `.surface-card {
  background: var(--surface, #ffffff);
  color: var(--ink, #1d1d1f);
  box-shadow: 0 0 0 1px rgba(17, 17, 19, 0.08), 0 4px 14px -8px rgba(0, 0, 0, 0.14);
}`,
    tags: ['anti-pattern', 'slop', 'glassmorphism', 'contrast'],
  },
  {
    id: 'slop-generic-ai-buzzwords',
    title: 'Buzzwords, filler & choppy titles',
    category: 'anti-patterns',
    renderMode: 'css',
    origin: 'tiktok',
    summary: 'Hollow slogans ("Supercharge your workflow"), redundant subtitles, and punch-period titles ("Fast. Smart. Easy.") say zero concrete facts.',
    whenToUse: 'Apply ASD-STE100 Simplified Technical English: one direct sentence adding one concrete fact.',
    prompt: 'Rewrite hollow buzzwords ("supercharge", "unlock", "effortless"), redundant filler subtitles, em-dash slogan chains, and choppy period titles into plain ASD-STE100 English naming the exact input, action, and output.',
    timingSpec: 'Anti-pattern · toggle Slop / Crafted',
    interactionHint: 'Toggle Slop vs Crafted',
    dos: ['Name the exact input, action, and output in 15 words or fewer.'],
    donts: ['Do not write "Easily export CSV", "Fast. Smart. Effortless.", or "Less work, more control."'],
    codeSnippet: `/* Slop:    "Less work, more control. Supercharge your inbox." */
/* Crafted: "Sort emails into receipts, failed payments, and drafts." */`,
    tags: ['anti-pattern', 'slop', 'copy', 'brevity', 'headings', 'ste100'],
    source: SRC_T10,
  },
  {
    id: 'slop-claude-terracotta-template',
    title: 'Claude slop (cream + terracotta + fake chart)',
    category: 'anti-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Replacing purple AI slop often lands in recognizable cream-and-terracotta templates with one italic serif word and fake +12.4% charts.',
    whenToUse: 'Sample a fresh 3-color palette directly from real subject photography and keep one disciplined font family.',
    prompt: 'Avoid the cream/terracotta "Claude slop" default (#FAF6F0 + #C96442 button + headline with 1 italic serif word + fake 1,284 +12.4% chart). Sample a 3-color palette from real photography and tighten display tracking (-4% at >=100px).',
    timingSpec: 'Anti-pattern · toggle Slop / Crafted',
    interactionHint: 'Toggle Slop vs Crafted',
    dos: ['Use real photography or concrete domain metrics instead of mock KPI dashboards.'],
    donts: ['Do not put one italic serif word inside every sans-serif hero headline.'],
    codeSnippet: `:root {
  --bg: #1c2620;      /* sampled from pine shadow */
  --ink: #f4f1e9;     /* crisp warm off-white */
  --muted: #c6c4bc;   /* >= 7:1 contrast on dark moss */
  --accent: #e5b869;  /* sampled sunlight highlight */
}`,
    tags: ['anti-pattern', 'slop', 'palette', 'typography', 'dashboard'],
  },
  {
    id: 'slop-autonomous-bouncing-ui',
    title: 'Autonomous pulsing & bouncing UI',
    category: 'anti-patterns',
    renderMode: 'css',
    origin: 'curated',
    summary: 'Badges pulsing, CTAs bobbing, and ambient blobs drifting on their own distract readers; reserve motion strictly for user interaction.',
    whenToUse: 'Keep resting interfaces calm and trigger crisp 120-180ms cubic-bezier(0.22, 1, 0.36, 1) motion only on interaction.',
    prompt: 'Remove autonomous pulsing badges, bouncing CTA buttons, and drifting blobs. Trigger UI motion strictly on user interaction (120-180ms hover/press, 300-500ms entrances) using cubic-bezier(0.22, 1, 0.36, 1).',
    timingSpec: 'Anti-pattern · toggle Slop / Crafted',
    interactionHint: 'Toggle Slop vs Crafted',
    dos: ['Reserve expressive animation for 1-2 intentional user-driven moments.'],
    donts: ['Do not attach animate-bounce or animate-pulse to static landing buttons.'],
    codeSnippet: `.cta-button {
  transition: transform 140ms cubic-bezier(0.22, 1, 0.36, 1), background-color 140ms ease;
}
.cta-button:active { transform: scale(0.97); }
@media (prefers-reduced-motion: reduce) {
  .cta-button { transition: none; }
  .cta-button:active { transform: none; }
}`,
    tags: ['anti-pattern', 'slop', 'motion', 'distraction', 'pulse'],
  },
];
