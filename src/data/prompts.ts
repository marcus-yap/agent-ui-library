import type { PromptEntry } from '../types/catalog';

export const PROMPT_LIBRARY: PromptEntry[] = [
  // --- Writing & UI Copy ---
  {
    id: 'asd-ste100-plain-technical-english',
    title: 'ASD-STE100 Simplified Technical English',
    category: 'writing-copy',
    origin: 'tiktok',
    summary: 'Eliminates vague AI marketing fluff and enforces short, direct, active-voice instructions.',
    whenToUse: 'Custom AI instructions, SOPs, onboarding guides, empty states, error copy, and technical docs.',
    prompt: `Follow ASD-STE100 Simplified Technical English principles when writing instructions, explanations, and documentation.

Rules:
- Use active voice and short, direct sentences (under ~20 words for steps).
- Use one consistent word per concept; avoid decorative synonyms.
- Replace nominalizations with direct verbs (e.g., "Before you accept the unit", not "Before acceptance of unit").
- Remove hollow marketing slogans ("supercharge", "seamless", "unlock", "less work, more control").
- State exact inputs, actions, and expected results.`,
    whyItWorks:
      'ASD-STE100 was created for aircraft maintenance manuals so technicians worldwide — including non-native speakers — can follow steps unambiguously. Giving this named standard to an LLM immediately cuts word bloat and filler.',
    caseStudy:
      'Example before -> after: "Prior to the seamless acceptance of the unit, verification of all connections is recommended." -> "Before you accept the unit, check all cable connections."',
    pitfalls: [
      'Avoid forcing robotic STE100 onto expressive brand stories where warmth or voice matters.',
      'Do not omit necessary context just to make sentences artificially tiny.',
    ],
    tags: ['copywriting', 'ste100', 'docs', 'system-prompt', 'clarity'],
    source: {
      creator: '@softgirlnocode',
      label: 'ASD-STE100 AI Trick',
      url: 'https://www.tiktok.com/@softgirlnocode/video/7724854510987873544',
    },
  },
  {
    id: 'ui-microcopy-clarity-pass',
    title: 'UI microcopy & label clarity pass',
    category: 'writing-copy',
    origin: 'curated',
    summary: 'Rewrites every button, tooltip, empty state, and error message to say exactly what happens next.',
    whenToUse: 'Final polish pass before launching forms, settings screens, dashboards, or onboarding.',
    prompt: `Audit all user-facing strings in this view (headings, buttons, tooltips, empty states, and errors).
1. Replace generic buttons ("Submit", "OK", "Click here") with specific verb+noun labels ("Save key", "Archive project").
2. Keep every helper subtitle under 14 words in sentence case.
3. For every error message, explain what happened and the single action to fix it.
4. Remove redundant descriptions that only repeat the heading.
Show a concise before -> after table before editing.`,
    whyItWorks:
      'Clear microcopy saves more support tickets and failed clicks than any visual flourish. Reviewing strings in a table exposes repetitive boilerplate immediately.',
    pitfalls: [
      'Do not silently rewrite legally approved terms, privacy notices, or localized keys without approval.',
    ],
    tags: ['copywriting', 'ux', 'buttons', 'errors', 'audit'],
  },
  {
    id: 'iso-24495-plain-language',
    title: 'ISO 24495-1:2023 Plain Language Rule',
    category: 'writing-copy',
    origin: 'curated',
    summary: 'One concise AGENTS.md instruction that produces shorter, clearer replies without stripping essential technical detail.',
    whenToUse: 'System instructions, UI microcopy, PR summaries, and technical explanations.',
    prompt: `Respond in ISO 24495-1:2023 plain language.

- Put the answer or action first.
- Use familiar words and short direct sentences.
- Keep technical terms accurate; define unfamiliar ones briefly.
- Remove filler transitions, hype words, and repeated caveats.`,
    whyItWorks:
      'ISO 24495-1:2023 is the international plain-language standard that modern models already understand natively, cutting bloat with one named rule.',
    pitfalls: [
      'Avoid over-simplifying exact API names, CLI flags, or error codes.',
    ],
    tags: ['copywriting', 'iso-24495', 'plain-language', 'agents-md', 'concise'],
  },

  // --- Code Craft & Performance ---
  {
    id: 'root-bug-first-vs-100x-prove-it',
    title: '"100x, Prove It" vs. Root Bug First',
    category: 'code-craft',
    origin: 'tiktok',
    summary: 'Pairs ambitious performance benchmarking with a mandatory root-cause check before keeping hundreds of new lines.',
    whenToUse: 'Slow searches, sluggish renders, high memory/CPU paths, or before approving big AI optimization PRs.',
    prompt: `Before writing optimizations, diagnose the root bottleneck first:
1. Measure a clean baseline on realistic inputs and record the exact timing.
2. Trace the hottest path (query splitting, re-render loops, N+1 calls, bad index) to see if a 2-5 line root-cause fix solves most of the delay.
3. Show me the root cause and the minimal fix benchmark FIRST.
4. Only if we still need higher speed after the root fix, target an aggressive measured goal ("10x/100x, prove it") and report: Before time, After time, lines added, and identical-output verification.`,
    whyItWorks:
      'Ambitious targets push agents to measure instead of guessing, but skipping diagnosis causes bloated 300-line rewrites that mask a trivial 2-line bug.',
    caseStudy:
      'Cristian Cruz benchmarked Lauren Tan (@poteto)\'s Nov 28 viral post (4.5M+ views) and DannyMac180/skills /be-delusional across 30 test searches (5 rounds each): Baseline 10.97s -> Plain "make it faster": 0.44s (25×, 6.6 min, 64 lines) -> Delusional "100x, prove it": 0.14s (78×, 29.2 min, 318 lines). Yet the real bug was an apostrophe splitting "claude\'s memory rules" into a lone "s" causing 191,457 file checks — a 2-line fix alone cut 10.91s to 0.83s (13× faster)!',
    pitfalls: [
      'Never keep 300+ lines of clever caching/indexing before verifying whether a 2-line bug caused the slowdown.',
      'Always verify outputs are 100% identical after optimization.',
    ],
    tags: ['performance', 'debugging', 'benchmark', 'lauren-tan', 'root-cause'],
    source: {
      creator: '@thecristiancruz',
      label: '"100x, prove it" vs 2-line fix',
      url: 'https://www.tiktok.com/@thecristiancruz/video/7717459258211601677',
    },
  },
  {
    id: 'boris-cherny-scrap-and-rewrite',
    title: 'Boris Cherny "Scrap & Rewrite" Prompt',
    category: 'code-craft',
    origin: 'tiktok',
    summary: 'Treats the messy first working pass as a throwaway prototype and asks for the clean final architecture.',
    whenToUse: 'After a coding agent piles on patches, flags, and edge-case hacks to get a feature passing.',
    prompt: `Knowing everything you know now, scrap this and implement the elegant solution`,
    whyItWorks:
      'Early in a task, agents do not yet know every constraint or edge case, so they patch incrementally. Once the messy pass works, the agent holds the full mental model in context — making a clean single-pass rewrite smaller, clearer, and easier to maintain.',
    caseStudy:
      'Shared by Scott Tolinski quoting Boris Cherny (creator of Claude Code). Works identically in Claude Code, Cursor, Codex, and Antigravity. Best practice: commit or stash the working prototype first so you can diff and verify behavior did not regress.',
    pitfalls: [
      'Save/commit the working pass before asking for a rewrite so you never lose verified behavior.',
      'Do not run this on huge unrelated modules at once; scope it to the feature/branch you just built.',
    ],
    tags: ['refactor', 'architecture', 'boris-cherny', 'claude-code', 'cleanup'],
    source: {
      creator: '@stolinski',
      label: 'Boris Cherny Prompt',
      url: 'https://www.tiktok.com/@stolinski/video/7722572501636664589',
    },
  },
  {
    id: 'legacy-ai-code-cleanup-audit',
    title: 'Read-only legacy AI code cleanup audit',
    category: 'code-craft',
    origin: 'tiktok',
    summary: 'Asks your coding agent to inspect old AI-generated code without editing anything and pitch one safe cleanup.',
    whenToUse: 'Cleaning up debt left behind by older models without risking surprise refactors.',
    prompt: `Look through this project without changing anything. Find one thing worth cleaning up. Maybe it’s an old rule we’ve outgrown, code we keep copying, or a test that passes when the feature breaks.

Check the code and any decisions you can already see. Try to prove we still need it. Low usage alone doesn’t mean it’s safe to remove.

In 100 words or fewer, show me the file, what you’d change and why, what could go wrong, and how you’d check. If nothing looks safe, tell me what’s missing. Wait for my decision.`,
    whyItWorks:
      'Capping the pitch to 100 words and forcing a read-only pass stops agents from performing sweeping speculative deletions. Requiring proof that code is still needed flips confirmation bias around.',
    recommendedSkills: [
      'No Comments (Lauren Tan / pstack) — audit obsolete workarounds (save first, can edit)',
      'Improve Codebase Architecture (Matt Pocock / github.com/mattpocock/skills) — find co-changing files + before/after diagrams',
      'Test Behavior, Not Implementation (Lauren Tan / pstack) — catch tautological tests',
    ],
    pitfalls: [
      'Do not delete low-usage code until you prove no cron job, edge case, or external webhook hits it.',
    ],
    tags: ['refactor', 'audit', 'cleanup', 'pstack', 'matt-pocock'],
    source: {
      creator: '@thehypekevin',
      label: 'Legacy AI Code Cleanup',
      url: 'https://www.tiktok.com/@thehypekevin/video/7724580369609133320',
    },
  },
  {
    id: 'component-state-decoupling',
    title: 'State & reducer decoupling prompt',
    category: 'code-craft',
    origin: 'curated',
    summary: 'Separates complex UI interaction state into a pure reducer/hook so layout markup stays clean and agent-editable.',
    whenToUse: 'Multi-step wizards, complex dropdowns, drag-and-drop editors, and filterable dashboards.',
    prompt: `Before adding more conditionals to this component, extract its state transitions into a pure typed reducer (or custom hook) with explicit action names and zero DOM logic inside the reducer. Keep the React component strictly responsible for rendering and forwarding events.`,
    whyItWorks:
      'Frontend bugs under AI agents spike when layout JSX, timers, and state transitions tangle in one 500-line file. Pure reducers are trivial to inspect, test, and update safely.',
    pitfalls: [
      'Do not over-abstract simple 1-boolean toggles into boilerplate reducers.',
    ],
    tags: ['react', 'architecture', 'state', 'reducer'],
  },
  {
    id: 'implicit-state-machines-audit',
    title: 'Find Implicit State Machines (Impossible States)',
    category: 'code-craft',
    origin: 'curated',
    summary: 'Finds overlapping booleans (isLoading + isError + isSuccess) that allow impossible UI states and replaces them with discriminated unions.',
    whenToUse: 'Forms, uploads, auth sheets, streaming chats, and complex multi-flag React components.',
    prompt: `Find all of the implicit state machines in this app.
Look for components juggling separate booleans (e.g., isLoading, isError, isSaved, hasData) that can represent impossible states at the same time (like succeeding and failing simultaneously).
For each hit, show:
1. File and state variables involved.
2. One impossible combination reachable today.
3. The minimal discriminated-union state (e.g., type Status = 'idle' | 'loading' | 'success' | 'error') to make it impossible.
Wait for my approval before refactoring.`,
    whyItWorks:
      'Replacing N loose booleans (2^N combinations) with explicit union states eliminates whole classes of stuck spinners and conflicting banners.',
    pitfalls: [
      'Do not over-engineer a single simple boolean toggle into a heavy state library.',
    ],
    tags: ['state-machine', 'react', 'bugs', 'typescript', 'architecture'],
  },
  {
    id: 'delusional-verifiable-challenges',
    title: 'High-Bar Verifiable Agent Challenges',
    category: 'code-craft',
    origin: 'curated',
    summary: 'Pairs ambitious engineering prompts with mandatory runnable proof so agents push beyond timid patches without hallucinating wins.',
    whenToUse: 'Hard performance work, bloated codebases, recurring regressions, and critical invariants.',
    prompt: `Pick the exact challenge and ALWAYS attach a runnable check:
1. Speed: "Make this 100x faster" -> Check: baseline timing vs new timing + identical output proof.
2. Simplicity: "Delete half the codebase without breaking anything" -> Check: build + click through core flows.
3. Regressions: "Turn every bug we have ever fixed into a property test" -> Check: test fails on old commit, passes now.
4. Correctness: "Find all implicit invariants; formally prove them or produce a counterexample" -> Check: reproducible failing case.

Do not declare victory without executing the paired check.`,
    whyItWorks:
      'Ambitious framing raises search depth, while the paired executable check grounds output in reality instead of confident hand-waving.',
    pitfalls: [
      'Always diagnose a simple 2-line root bug before keeping huge rewrites.',
    ],
    tags: ['benchmark', 'testing', 'performance', 'invariants', 'property-test'],
  },

  // --- Design & Anti-Slop ---
  {
    id: 'design-md-brief-gate',
    title: 'DESIGN.md design-brief-first gate',
    category: 'design-anti-slop',
    origin: 'curated',
    summary: 'Forces the agent to propose palette, fonts, layout concept, and banned clichés BEFORE writing any UI code.',
    whenToUse: 'Starting any new landing page, web app, mobile screen, or major redesign.',
    prompt: `If DESIGN.md exists, read it first; otherwise draft a concise design brief before touching any UI.

Before writing code, write a short Design Brief and wait for my approval:
1. Reference & 3-word tone (e.g., "1970s Braun manual — calm, sharp, honest").
2. Palette tokens (1 neutral ramp + 1 primary accent hex + contrast check).
3. Typography pair (2 intentional fonts max + weights + why they fit the domain).
4. Layout concept in 2 sentences (avoid canonical centered hero + 3-column icon cards).
5. One signature motion idea (<400ms ease-out).
6. Banned list check: no purple/cyan glow, no fake testimonials, no eyebrow spam, no nested card borders, no generic buzzwords.`,
    whyItWorks:
      'Without negative refusals and a pre-code gate, LLMs immediately sample the average SaaS template. Approving a 10-line brief first prevents expensive throwaway layouts.',
    pitfalls: [
      'Keep the brief under 20 lines so reviewing it takes 20 seconds.',
    ],
    tags: ['design-system', 'design-md', 'anti-slop', 'brief', 'workflow'],
    source: {
      creator: 'murphmaxxing.com',
      label: '10/10 Signs Website Is AI Slop',
      url: 'https://www.murphmaxxing.com/vault',
    },
  },
  {
    id: 'three-step-unslop-workflow',
    title: '3-step unslop redesign prompt',
    category: 'design-anti-slop',
    origin: 'tiktok',
    summary: 'Replaces generic AI styling using a reference screenshot, an explicit anti-slop audit, and human-picked tokens.',
    whenToUse: 'Fixing an existing vibecoded site that feels unmistakably AI-generated.',
    prompt: `Let's unslop this interface in 3 steps:
1. Match the structure, density, spacing rhythm, and restraint of the reference screenshot(s) I provide — do not copy their brand or text.
2. Audit our current UI against this self-contained AI-slop checklist and list every tell you find:
   - Visual clichés: purple/cyan neon glow, ambient floating orbs, generic gradient backdrops, excessive glass blur with low contrast, cream/terracotta italic-serif templates.
   - Layout clichés: 3-column icon-box grids, bento overload, nested containers with redundant borders, overuse of divider lines, eyebrow pill spam above every heading.
   - Type & copy clichés: fake testimonials, generic buzzwords ("seamless", "supercharge", "unlock"), em-dash overload, ALL-CAPS tracked subtitles everywhere, periods in titles, excessive monospace or negative kerning, section numbering spam (01 / 02 / 03).
   - Surface & motion clichés: over-detailed decorative diagrams, unrequested ASCII/dither effects, autonomous bouncing/pulsing UI, gratuitous squircles, code breadcrumbs, verbose redundant helper text.
3. Propose 3 calm font + neutral/accent token combinations (as CSS custom properties) so I can pick and lock our design system before you restyle every page.`,
    whyItWorks:
      'Showing concrete visual references collapses vague taste words like "modern" or "clean" into measurable spacing, contrast, and typography decisions.',
    pitfalls: [
      'Do not ask AI to "make it look nicer" with zero reference or banned list.',
    ],
    tags: ['unslop', 'redesign', 'tokens', 'anti-slop', 'reference'],
    source: {
      creator: '@charles.unemployed',
      label: '20 AI Design Slop Indicators',
      url: 'https://www.tiktok.com/@charles.unemployed/video/7703999846109318408',
    },
  },
  {
    id: 'anthropic-frontend-aesthetics-block',
    title: 'Frontend aesthetics anti-slop block',
    category: 'design-anti-slop',
    origin: 'curated',
    summary: 'Drop-in `<frontend_aesthetics>` system instruction block to steer agents away from generic safe defaults.',
    whenToUse: 'Global `CLAUDE.md`, `AGENTS.md`, or Cursor rules for creative frontend projects.',
    prompt: `<frontend_aesthetics>
You tend to converge toward generic, "on distribution" outputs ("AI slop"). Avoid this by making intentional, distinctive frontends tailored to the domain:
- Typography: Choose characterful typefaces suited to the product; pair one expressive display weight with a crisp body face. Avoid ALL-CAPS tracked subtitles everywhere.
- Color & Theme: Lock CSS variables upfront. Commit to one calm neutral scale and one sharp accent color rather than timid pastel washes or cliché purple-cyan glows.
- Layout & Structure: Build purposeful layouts anchored to real content; avoid cookie-cutter 3-column icon-box grids, fake dashboards, and nested card soup.
- Motion & Interaction: Animate transform/opacity only with crisp ease-out entrances and faster ease-in exits; honor prefers-reduced-motion.
</frontend_aesthetics>`,
    whyItWorks:
      'Explicitly naming the model’s default distribution bias ("you tend to converge toward...") measurably shifts sampling toward more intentional layout and typography decisions.',
    pitfalls: [
      'Do not leave conflicting font/color instructions elsewhere in the same prompt.',
    ],
    tags: ['system-prompt', 'anti-slop', 'claude', 'typography', 'color'],
  },
  {
    id: 'named-style-and-font-pairing',
    title: 'Named design style & font pairing prompt',
    category: 'design-anti-slop',
    origin: 'tiktok',
    summary: 'Steers agents toward coherent visual worlds (Bauhaus, Japandi, Utilitarian, Swiss) with matched free Google Fonts.',
    whenToUse: 'Starting brand-heavy landing pages, portfolios, or niche consumer apps.',
    prompt: `Design this interface using a specific, cohesive aesthetic direction — pick one and commit fully:
- Quiet luxury: Cormorant Garamond + Inter (generous whitespace, warm stone neutrals)
- Skincare / editorial: Archivo + crisp neutral grid (clean tight scale, flat photography)
- Utilitarian / technical: IBM Plex Mono strictly for data/labels + Inter + sharp hairline grid + 1 loud signal accent (e.g., safety orange)
- Japandi / calm: warm off-white surfaces, natural muted ink, wide breathing room, quiet motion
Do NOT blend 3 competing styles on one page.`,
    whyItWorks:
      'Inspired by @charles.unemployed’s style taxonomy & free font pairing notes: naming an established design tradition activates much stronger visual coherence than saying "sleek and modern."',
    pitfalls: [
      'Keep accessibility and contrast >= 4.5:1 even when exploring retro or editorial styles.',
    ],
    tags: ['style', 'fonts', 'pairing', 'branding', 'creative'],
    source: {
      creator: '@charles.unemployed',
      label: 'Brand Font Pairings & Named Styles',
      url: 'https://www.tiktok.com/@charles.unemployed/video/7724048248469523713',
    },
  },
  {
    id: 'twenty-point-ux-audit',
    title: '20-point production UX audit prompt',
    category: 'design-anti-slop',
    origin: 'curated',
    summary: 'Systematically audits your app against 20 real-world production polish details one step at a time.',
    whenToUse: 'Hardening an MVP or SaaS app before shipping to real users.',
    prompt: `Audit this codebase against 20 high-impact production UX details:
skeleton loaders, optimistic updates, command menu (⌘K), shortcut hints, undo toasts, stale-while-revalidate, hover prefetch, BlurHash placeholders, view transitions, swipe-to-dismiss sheets, interruptible animations, predictive back, hit slop (>=44px), safe-area insets, OTP autofill, tabular-nums, balanced headlines, continuous corners, idempotency keys, and safe triangle submenus.

Rules:
- Reuse our existing libraries and code conventions.
- Respect prefers-reduced-motion.
- Implement one relevant improvement at a time, checking types/build after each.
- Finish with a concise table: Built / Already done / Skipped (with reason).`,
    whyItWorks:
      'Breaking polish into an explicit checklist with a `Built / Already done / Skipped` report prevents silent omissions and ensures agents do not bloat the app with unnecessary dependencies.',
    pitfalls: [
      'Do not add every single detail if it does not fit the product (e.g., skip OTP autofill on a static blog).',
    ],
    tags: ['audit', 'ux', 'polish', 'checklist', 'production'],
    source: {
      creator: 'murphmaxxing.com',
      label: '20 UX Details Prompt',
      url: 'https://www.murphmaxxing.com/vault',
    },
  },
  {
    id: 'wcag-22-and-dark-mode-audit',
    title: 'WCAG 2.2 AA & dark mode elevation audit',
    category: 'design-anti-slop',
    origin: 'curated',
    summary: 'Checks contrast math, 320px reflow, text-spacing tolerance, unobscured focus, and dark-mode luminance layering.',
    whenToUse: 'Before launching any dark theme, design system, or public-facing application.',
    prompt: `Audit light and dark themes against WCAG 2.2 AA and dark-mode elevation physics:
1. Contrast: >= 4.5:1 normal text (<24px), >= 3:1 large text (>=24px or >=18.66px bold), >= 3:1 non-text UI borders/icons/focus rings.
2. Dark elevation: higher surfaces are lighter (#121212 -> #1E1E1E -> #2D2D2D -> #383838); avoid pure #000000 canvas and pure #FFFFFF body copy (target #E4E4E7 body, #A1A1AA muted); hover lightens in dark mode; translucent white hairline borders (8–12%).
3. Layout tolerance: zero horizontal scroll at 320 CSS px; use min-height on text containers so WCAG 1.4.12 spacing overrides never clip; add scroll-padding-top for Focus Not Obscured (2.4.11).
4. Zoom & Targets: target size >= 24×24px (44px touch); NEVER set user-scalable=no or maximum-scale=1.
List every failing token or element with exact hex replacements.`,
    whyItWorks:
      'Pure black dark themes and faint gray borders pass casual visual glances yet fail real readers in daylight and under accessibility zoom.',
    pitfalls: [
      'Do not darken buttons on hover in dark mode; raise luminance slightly instead.',
    ],
    tags: ['wcag', 'a11y', 'dark-mode', 'oklch', 'contrast', 'audit'],
    source: {
      creator: 'W3C',
      label: 'WCAG 2.2 Level AA',
      url: 'https://www.w3.org/TR/WCAG22/',
    },
  },
  {
    id: 'one-feeling-master-prompt',
    title: '"The One Feeling" Landing Page Prompt',
    category: 'design-anti-slop',
    origin: 'curated',
    summary: 'Locks one singular emotional target, photo-sampled 3-color palette, 4px spacing scale, radius hierarchy, and interaction-only motion.',
    whenToUse: 'Starting a fresh flagship landing page or redesigning away from generic purple or terracotta AI templates.',
    prompt: `Build a minimal, high-craft landing page for [PRODUCT/SERVICE].
THE ONE FEELING: [e.g., "calm and exact" or "alpine and honest"]. Every choice serves this. When in doubt, remove instead of adding.

Strict craft rules:
- Color: 1 neutral canvas tinted to the subject + 1 accent sampled from real photography. Avoid purple glows AND cream/terracotta "Claude slop" (#FAF6F0 + #C96442 + italic serif word).
- Hierarchy: Left-aligned hero with real subject visual on right (or 3-layer depth wordmark with -4% tracking). 1 primary CTA (44-48px tall) with concrete action label + at most 1 underlined secondary link.
- Proof: Replace emoji feature claims with 1 compact card of real tabular numbers.
- Grid & Radii: 4px spacing scale (sections 80-128px apart). Tags 4-6px, inputs/buttons 8-10px, cards 12-16px (inner = outer - padding).
- Motion: Interaction-only using cubic-bezier(0.22, 1, 0.36, 1) — 120-180ms hover/press, 300-500ms entrances. Nothing bounces or pulses on its own.`,
    whyItWorks:
      'Giving one emotional target plus exact numeric spacing, radius, and negative constraints keeps the model from piling competing trends onto one screen.',
    pitfalls: [
      'Avoid supplying 3 conflicting aesthetic adjectives that pull layout decisions apart.',
    ],
    tags: ['landing', 'anti-slop', 'palette', 'typography', 'motion', 'brief'],
  },
  {
    id: 'color-calibration-and-scrim-pass',
    title: 'Single-Hue OKLCH Calibration & Accent Audit',
    category: 'design-anti-slop',
    origin: 'curated',
    summary: 'Eliminates hue drift, muddy sRGB gradients, harsh 2-stop photo scrims, and over-saturated accents in one disciplined pass.',
    whenToUse: 'When UI colors feel slightly mismatched, garish, or flat despite picking a nice brand hue.',
    prompt: `Inspect our current palette tokens and visual surfaces:
1. Lock shades of each color into 5 steps within one OKLCH hue family so lightness rises evenly with zero hue drift.
2. Check 60-30-10 balance: 60% neutral canvas, 30% surface step, 10% single accent (warm page -> cool accent, cool -> warm; dark -> bright, light -> deep). Lower chroma if any hue vibrates.
3. Replace complementary sRGB gradients with \`linear-gradient(... in oklch, ...)\` to kill muddy gray midpoints.
4. Upgrade 2-stop linear image scrims to 6-stop eased alpha ramps.
5. Output the updated CSS custom properties and before/after contrast ratios (>=4.5:1 normal, >=3:1 UI).`,
    whyItWorks:
      'Most "almost good" palettes suffer from accidental hue shifts in HSL and harsh linear alpha stops — OKLCH fixes both mathematically.',
    pitfalls: [
      'Do not leave pure #000000 backgrounds or pure #FFFFFF body walls in dark mode.',
    ],
    tags: ['oklch', 'color', 'gradient', 'scrim', 'contrast', 'accent'],
  },

  // --- Motion, Mobile & Desktop ---
  {
    id: 'ten-percent-speed-motion-audit',
    title: '10% speed motion audit (Jakub Krehel)',
    category: 'motion-platform',
    origin: 'curated',
    summary: 'Inspects animations at slow-motion speed to catch awkward icon morphs, clipping shadows, and text jitter.',
    whenToUse: 'After implementing transitions, modals, drawers, tabs, or interactive cards.',
    prompt: `Review all animations and transitions in this UI as if playing them back at 10% speed:
1. Check icon morphs/swaps for misaligned SVG centers or awkward path crossings.
2. Check shadows, borders, and rounded corners for clipping or mismatched concentric radii during scale.
3. Verify enter vs. exit asymmetry (exits ~40% faster, ease-in, no bounce).
4. Verify rapid mid-flight clicks interrupt smoothly with zero snap/lockout.
5. Check text sharpness and confirm only transform/opacity/clip-path are animated.
List every flaw and fix only what you verified.`,
    whyItWorks:
      'Human eyes notice cheap motion as a vague "off" feeling at 100% speed. Checking frame-by-frame (or at 10% playback in Chrome DevTools Animations panel) exposes exact root causes instantly.',
    pitfalls: [
      'Do not add extra keyframes just to look fancy; delete unnecessary motion instead.',
    ],
    tags: ['motion', 'audit', 'polish', 'animations-dev', 'devtools'],
  },
  {
    id: 'mobile-native-feel-pass',
    title: 'Mobile native-feel polish pass (iOS & Android)',
    category: 'motion-platform',
    origin: 'curated',
    summary: 'Hardens responsive web apps or React Native screens with thumb zones, safe areas, sheets, and 44px targets.',
    whenToUse: 'Before launching a mobile web app, PWA, or cross-platform mobile build.',
    prompt: `Do a mobile ergonomics and physics pass on this app at 390×844 viewport width:
1. Ensure viewport-fit=cover and env(safe-area-inset-*) padding on fixed headers/bars/sheets.
2. Expand every interactive icon/button target to >= 44×44px (48dp Android) via hit slop/padding without overlap.
3. Keep primary CTAs inside the lower thumb arc, never stranded in the top-left corner.
4. Add swipe/detent dismissal (plus visible close buttons) to mobile bottom sheets.
5. Disable hover-only reveals and magnetic cursors on @media (pointer: coarse).`,
    whyItWorks:
      'Most AI web outputs look fine at 1440px and break miserably under one-handed thumb use on a 390px phone screen.',
    pitfalls: [
      'Never rely solely on hidden swipe gestures without tap alternatives.',
    ],
    tags: ['mobile', 'ios', 'android', 'pwa', 'ergonomics'],
  },
  {
    id: 'desktop-power-user-pass',
    title: 'Desktop power-user polish pass (macOS & Windows)',
    category: 'motion-platform',
    origin: 'curated',
    summary: 'Upgrades SaaS dashboards and tools with keyboard navigation, split panes, scrubbers, and context menus.',
    whenToUse: 'Building productivity software, Electron/Tauri apps, IDEs, or data-dense SaaS apps.',
    prompt: `Audit this workspace for desktop power-user polish:
1. Wire ⌘K / Ctrl+K command palette with persistent action footer and Escape restore focus.
2. Add j/k + arrow navigation on dense master-detail lists (guarded when inputs are focused).
3. Use scrollbar-gutter: stable so opening modals causes zero horizontal jump.
4. Check resizable split panes, right-click context menu edge clamping, and Undo/Redo (⌘Z / ⌘⇧Z) where applicable.
5. Keep background sync status inside a quiet bottom bar instead of spamming popups.`,
    whyItWorks:
      'Desktop users judge software quality by keyboard responsiveness and zero-friction direct manipulation.',
    pitfalls: [
      'Never override native Copy/Paste right-click menus inside text inputs.',
    ],
    tags: ['desktop', 'macos', 'windows', 'keyboard', 'productivity'],
  },
  {
    id: 'modern-css-replace-js-audit',
    title: 'Modern CSS Replacement Audit (Read-Only)',
    category: 'motion-platform',
    origin: 'curated',
    summary: 'Finds JS listeners and wrappers replaceable by native Baseline CSS (scroll(), position-try, field-sizing, :playing, <details> fragments, border-area).',
    whenToUse: 'Simplifying frontend bundles and eliminating jittery layout/scroll JS.',
    prompt: `Inspect this codebase with NO edits yet and rank where modern CSS can cleanly replace fragile JS or wrapper markup:
1. animation-timeline: scroll() — replacing scrollLeft/scrollTop progress listeners.
2. position-try: flip-block — replacing getBoundingClientRect() popover flip logic.
3. field-sizing: content — replacing scrollHeight textarea auto-grow scripts.
4. background-clip: border-area / padding-box+border-box — replacing mask/wrapper gradient borders.
5. :has(audio:playing) — replacing play/pause/ended style state handlers.
6. <a href="#inner-id"> inside <details> — replacing hashchange accordion glue.
7. @view-transition { navigation: auto; } — same-origin route transitions.
For each match, list file:line, what JS can be removed, fallback risk, and how to test reduced motion + small viewports.`,
    whyItWorks:
      'A read-only audit uncovers high-confidence deletions and GPU-native wins without risking surprise browser-support regressions.',
    pitfalls: [
      'Always check fallback styling and keep analytics/focus/keyboard handlers separate from pure CSS visuals.',
    ],
    tags: ['css', 'audit', 'scroll-timeline', 'anchor', 'field-sizing', 'baseline'],
  },
  {
    id: 'apple-hig-native-review',
    title: 'Apple HIG & Liquid Glass native review',
    category: 'motion-platform',
    origin: 'curated',
    summary: 'Audits iOS, macOS, and Apple-inspired web UI against Liquid Glass layering, 44pt targets, Dynamic Type, and Reduce Transparency.',
    whenToUse: 'Reviewing SwiftUI/UIKit screens, responsive PWAs, or macOS desktop tools.',
    prompt: `Audit this UI against Apple Human Interface Guidelines:
1. Verify translucent Liquid Glass sits strictly on floating navigation/control chrome (tab bars, toolbars, sidebars, search islands) — NEVER on content cards or list rows.
2. Confirm solid surface fallbacks exist for prefers-reduced-transparency: reduce.
3. Check touch targets are >= 44×44pt (with hit slop where visual icons are smaller).
4. Verify typography aligns to SF Pro Dynamic Type (Body 17pt baseline, 11pt iOS / 10pt macOS minimum floor).
5. Check safe-area insets and confirm macOS dialog commit buttons sit far right ([Cancel] [Primary]).
Output a concise table: Pass / Fix needed (file & line) / Suggested patch.`,
    whyItWorks:
      'Generic mobile outputs slap frosted blur onto every card and ignore platform button order. Grounding review in concrete HIG numbers catches visual drift fast.',
    pitfalls: [
      'Do not force macOS right-aligned dialog order onto native Windows Fluent 2 builds.',
    ],
    tags: ['apple', 'hig', 'liquid-glass', 'ios', 'macos', 'audit'],
    source: {
      creator: 'Apple Developer',
      label: 'Human Interface Guidelines',
      url: 'https://developer.apple.com/design/human-interface-guidelines/',
    },
  },

  // --- Verification & Workflows ---
  {
    id: 'matt-pocock-grill-me-interview',
    title: 'Matt Pocock "Grill Me" frontend scoping',
    category: 'verification-workflow',
    origin: 'curated',
    summary: 'Makes the agent interview you with 3–5 sharp questions before guessing layouts or architecture.',
    whenToUse: 'When your feature idea is still fuzzy or high-stakes before writing any code.',
    prompt: `Before writing any code or layouts, act as a Principal Design Engineer. Grill me relentlessly with 3–5 concise multiple-choice or direct questions covering:
- Who uses this daily and the #1 action they take
- Target platform priority (Web, Mobile, Desktop)
- Aesthetic reference / vibe and hard constraints
- Edge cases (empty, loading, error, offline, mobile 390px)
Wait for my answers, summarize the plan in 10 lines, and only then start coding.`,
    whyItWorks:
      'Five minutes of targeted Q&A eliminates hours of rebuilding the wrong layout, wrong density, or wrong component tree.',
    pitfalls: [
      'Do not let the agent ask 25 low-value trivia questions; cap at 3–5 critical decisions.',
    ],
    tags: ['workflow', 'planning', 'matt-pocock', 'interview', 'scoping'],
  },
  {
    id: 'real-browser-verification-loop',
    title: 'Real-browser end-to-end verification loop',
    category: 'verification-workflow',
    origin: 'curated',
    summary: 'Requires the agent to boot the app, click through flows in a real browser, check mobile width, and prove results.',
    whenToUse: 'Finishing any interactive UI task instead of trusting "the build compiled."',
    prompt: `Do not stop just because TypeScript and the build pass. Run a full verification loop:
1. Start the local dev/preview server.
2. Open the app in a real browser at both 1440×900 (desktop) and 390×844 (mobile).
3. Test every primary user flow (search, filter, submit, modal open/Esc, keyboard Tab/Enter, error states).
4. Verify zero console errors, zero horizontal overflow, clean dark/light contrast, and state persistence across reload if applicable.
5. Capture screenshots as proof, fix any issues found, and re-verify before reporting done.`,
    whyItWorks:
      'Static compilation catches syntax bugs, not focus races, blank canvases, clipped buttons, or broken scroll locks.',
    pitfalls: [
      'Always stop background dev/preview servers cleanly when verification finishes.',
    ],
    tags: ['testing', 'browser', 'qa', 'verification', 'loop'],
    source: {
      creator: 'murphmaxxing.com',
      label: 'Verification Loop for Claude Code',
      url: 'https://www.murphmaxxing.com/vault',
    },
  },
  {
    id: 'standalone-artifact-builder',
    title: 'Bespoke standalone tool / artifact prompt',
    category: 'verification-workflow',
    origin: 'tiktok',
    summary: 'Builds a self-contained single-purpose interactive app (e.g., 2D/3D planner, calculator, visualizer) ready to share.',
    whenToUse: 'Rapid internal tools, client demos, interactive floorplans, and shareable Claude Artifacts.',
    prompt: `Build a self-contained, interactive single-purpose tool for [GOAL] with zero filler marketing chrome:
- Put the live interactive canvas/workspace front and center above the fold.
- Include only the essential mode toggles (e.g., Plan / 3D / Preview) and compact sidebar controls.
- Persist user edits locally and add clean Share / Export state actions.
- Keep styling calm, crisp, and domain-native.`,
    whyItWorks:
      'Inspired by the shareable 3D office walkthrough artifact demo: modern coding agents excel at shipping tailored micro-apps directly to clients or teammates in minutes.',
    pitfalls: [
      'Do not bury the interactive tool beneath a giant SaaS hero section.',
    ],
    tags: ['artifact', 'tool', 'prototype', 'interactive'],
    source: {
      creator: '@0_f.fusinato_tauane',
      label: 'Shareable Claude Artifact 3D Planner',
      url: 'https://www.tiktok.com/@0_f.fusinato_tauane/video/7721392569573313805',
    },
  },
  {
    id: 'vercel-web-interface-audit',
    title: 'Vercel Web Interface Guidelines & motion audit',
    category: 'verification-workflow',
    origin: 'curated',
    summary: 'Audits web forms, hit areas, links, URL state, and Emil Kowalski motion laws before shipping.',
    whenToUse: 'Pre-launch code review for any React, Next.js, or Vite web interface.',
    prompt: `Audit this frontend code against Vercel Web Interface Guidelines and Emil Kowalski's 7 motion laws:
1. Hit areas >= 24px desktop / >= 44px touch; zero dead zone between checkbox and label.
2. Forms: never block onPaste; mobile inputs >= 16px (prevents iOS auto-zoom); Enter submits single-line, Cmd/Ctrl+Enter submits textarea; spellCheck={false} on emails/codes/usernames; focus first invalid field on failed submit; warn on unsaved changes.
3. State & Links: native <a>/<Link> (no <div onClick>); URL query params hold shareable filter/tab state; loading buttons preserve exact width.
4. Motion: no scale(0) entrances (start at 0.93–0.95); :active scale(0.97) 160ms ease-out; ease-out for entrances; instant subsequent tooltips; <300ms budget (0ms on high-frequency daily actions); no transition: all; pause decorative loops >5s.
Report exact file:line violations with minimal diffs.`,
    whyItWorks:
      'Turns subjective "feels rough" web bugs into concrete, checkable DOM and CSS assertions an agent can verify line by line.',
    pitfalls: [
      'Avoid animating keyboard-heavy row selections or command menus purely to look polished.',
    ],
    tags: ['vercel', 'emil-kowalski', 'audit', 'forms', 'motion', 'checklist'],
    source: {
      creator: 'Vercel Labs',
      label: 'Web Interface Guidelines',
      url: 'https://github.com/vercel-labs/web-interface-guidelines',
    },
  },
  {
    id: 'verify-loop-map-and-controls',
    title: 'Verify-Loop (MAP.md + 3-Fix Stop Rule)',
    category: 'verification-workflow',
    origin: 'curated',
    summary: 'Maps every user flow and post-refresh invariant inside MAP.md, runs browser QA at phone and desktop widths, and stops after 3 failed fixes.',
    whenToUse: 'Preventing endless guess-and-patch loops when finishing interactive apps with a coding agent.',
    prompt: `Before calling this feature done, follow a strict verify-loop:
1. Maintain MAP.md listing each user flow, expected post-refresh state, and failure modes (empty submit, double click, concurrency, auth boundary).
2. Open the real running app in a browser at both desktop (1440px) and phone (390px) widths.
3. Verify real persistence after full page reload — not just optimistic toast messages.
4. Enforce a 3-failed-fixes stop rule: if the same check fails 3 times, stop patching, report root findings, and wait for direction.
5. Share concrete proof (observed states, console error count, screenshots) before finishing.`,
    whyItWorks:
      'Separating user-flow mapping from ad-hoc clicking prevents agents from declaring victory after checking only the happy path or trusting stale in-memory state.',
    pitfalls: [
      'Do not mark a feature verified without reloading the page to confirm saved state.',
    ],
    tags: ['verification', 'qa', 'map-md', 'browser', 'playwright', 'workflow'],
  },
  {
    id: 'elephant-goldfish-plan-review',
    title: 'Elephant-Goldfish Zero-Context Plan Review',
    category: 'verification-workflow',
    origin: 'curated',
    summary: 'Pairs a context-rich planner (Elephant) with a fresh zero-context reviewer (Goldfish) that audits only the written plan.',
    whenToUse: 'High-stakes refactors, multi-file UI migrations, or specs before authorizing execution.',
    prompt: `Run a two-pass plan review:
- Pass 1 (Elephant — full context): Write the complete implementation plan with exact file paths, constraints, edge cases, and acceptance checks.
- Pass 2 (Goldfish — zero prior chat context): Hand ONLY the written plan file to a fresh reviewer agent and ask: "What unstated assumptions, missing failure modes, ambiguous steps, or breaking risks exist in this plan if you knew nothing about prior chats?"
Fix every real gap before writing code.`,
    whyItWorks:
      'Authors unconsciously fill missing details from conversation memory. A fresh reviewer sees the exact blind spots a teammate or coding agent would stumble over later.',
    pitfalls: [
      'Do not summarize prior conversation history into the Goldfish reviewer prompt or you defeat the zero-context check.',
    ],
    tags: ['planning', 'review', 'subagents', 'workflow', 'spec'],
  },
  {
    id: 'orchestrator-vs-executor-handoff',
    title: 'Orchestrator → Fresh Executor Handoff',
    category: 'verification-workflow',
    origin: 'curated',
    summary: 'Separates thinking (writing task.md + deterministic PROOF.md) from doing (fresh execution session) so early reasoning clutter never corrupts implementation.',
    whenToUse: 'Multi-file features, repeatable agent jobs, or long sessions past 2 corrections.',
    prompt: `Split planning from execution into two clean files before editing source code:
1. Write \`PROOF.md\` FIRST: deterministic pass/fail checks (build, tests, DOM assertions, post-refresh persistence, 0 console errors) that catch silent wrong output.
2. Write \`task.md\`: problem statement, exact files to touch, constraints, "Done when:" checklist, and stop conditions.
3. Hand ONLY \`task.md\` and \`PROOF.md\` to a fresh execution session (or \`/clear\`). Never drag old trial-and-error logs into execution.`,
    whyItWorks:
      'Separating "thinking" from "doing" keeps execution context crisp and stops stale failed attempts from steering new edits.',
    pitfalls: [
      'Write PROOF.md before editing code so checks test intent rather than rationalizing bugs.',
    ],
    tags: ['workflow', 'handoff', 'task-md', 'proof-md', 'agents'],
  },
  {
    id: 'security-privacy-prelaunch-audit',
    title: '10-Point Production Security & Privacy Audit',
    category: 'verification-workflow',
    origin: 'curated',
    summary: 'Checks exposed client keys, missing database RLS, rate limits, spend caps, external font leaks, and privacy disclosures before launch.',
    whenToUse: 'Before deploying any vibecoded web app, SaaS MVP, or public artifact.',
    prompt: `Run a read-only pre-launch security and privacy audit before deployment. Check every item and report PASS / FAIL with file:line evidence:
1. Zero secret API keys or service tokens bundled in client-side JS or public repos.
2. Database row-level security (RLS) and auth checks enforced server-side on every read/write route.
3. Rate limiting on login, OTP/SMS, and AI inference endpoints.
4. Cloud billing alerts and hard spend caps configured against DDoS spikes.
5. Synthetic data only in public previews/artifacts (zero real user PII in code or JSON fixtures).
6. Self-hosted or privacy-safe fonts/assets where GDPR applies.
7. Privacy policy, consent, and clear SMS/email opt-in flows where applicable.
8. Explicit error alerts on scheduled jobs so silent zero-output failures are caught.
9. Input validation and safe escaping on user-supplied HTML/Markdown/URLs.
10. Clean .gitignore excluding .env*, local tokens, and key files.`,
    whyItWorks:
      'AI-built MVPs routinely pass visual checks while shipping exposed keys, missing RLS, or real PII inside public demo JSON.',
    pitfalls: [
      'Never print or echo secret token values while reporting findings.',
    ],
    tags: ['security', 'privacy', 'prelaunch', 'rls', 'audit', 'secrets'],
  },

  // --- Prompt Anti-Patterns (Weak vs. High-Craft) ---
  {
    id: 'prompt-antipattern-vague-design',
    title: 'Vague "make it look modern & sleek"',
    category: 'prompt-anti-patterns',
    origin: 'curated',
    summary: 'Asking for "modern, sleek, amazing UI" guarantees generic purple gradients and cookie-cutter cards.',
    whenToUse: 'Avoid vague adjectives. Give concrete tokens, references, layout density, and banned clichés.',
    prompt: `Reference our calm neutral design system (#FAFAFA light / #0B0B0D dark, single #2563EB accent, Inter + JetBrains Mono strictly for code). Use hairline translucent rings, tabular-nums on metrics, sentence-case headings, and asymmetric layout matching [REFERENCE]. Avoid purple gradients, eyebrow pills, and 3-column icon boxes.`,
    whyItWorks:
      'Taste words like "modern" mean the statistical average of training data. Concrete tokens and refusals produce intentional craft.',
    pitfalls: ['Never leave palette, typography, or layout completely unspecified on a new page.'],
    tags: ['anti-pattern', 'prompting', 'slop', 'design'],
    comparison: {
      weakLabel: 'Weak prompt (triggers slop)',
      weakPrompt: 'Build a modern, sleek, eye-catching SaaS dashboard that looks like a $100k startup with awesome animations.',
      strongLabel: 'High-craft prompt',
      strongPrompt: 'Use #FAFAFA light / #0B0B0D dark, 1 accent (#2563EB), hairline translucent rings, tabular-nums on metrics, sentence case, and zero purple gradients or eyebrow spam. Animate state changes with 220ms ease-out.',
    },
  },
  {
    id: 'prompt-antipattern-god-prompt',
    title: 'One-shot "build the entire app" prompt',
    category: 'prompt-anti-patterns',
    origin: 'curated',
    summary: 'Asking for auth, database, 12 screens, animations, and tests in one paragraph creates shallow half-wired code.',
    whenToUse: 'Slice work into vertical steps with a design brief and verification checkpoint between slices.',
    prompt: `Step 1 only: Build the core layout shell and data model with realistic sample data. Stop and verify types, build, and mobile/desktop screenshots before we wire the next screen.`,
    whyItWorks:
      'Smaller vertical slices stay well inside context limits and let you catch structural mistakes early before they compound across 30 files.',
    pitfalls: ['Avoid massive 10-feature wishlists without explicit phase stops.'],
    tags: ['anti-pattern', 'prompting', 'workflow', 'scoping'],
    comparison: {
      weakLabel: 'Weak prompt (sprawling bugs)',
      weakPrompt: 'Build my full social commerce app with auth, feed, payments, chat, notifications, admin panel, and custom animations all at once.',
      strongLabel: 'High-craft prompt',
      strongPrompt: 'Build only the design tokens + main feed card first using mock data. Run tsc + build + browser check at 1440px and 390px, then stop for review before Phase 2.',
    },
  },
  {
    id: 'prompt-antipattern-blind-optimize',
    title: 'Blind "make it 100x faster" without diagnosis',
    category: 'prompt-anti-patterns',
    origin: 'tiktok',
    summary: 'Jumping straight to aggressive optimization targets without profiling often buries a 2-line bug under 300 lines of hacks.',
    whenToUse: 'Always demand baseline timing + root-cause diagnosis before accepting complex optimization code.',
    prompt: `Profile the baseline first and check for simple root bugs (bad tokenization, duplicate fetches, missing memo/index). Benchmark the smallest possible fix first; only add larger optimizations if measured speed still falls short.`,
    whyItWorks:
      'Prevents premature complexity and ensures you keep clean minimal code instead of unmaintainable caching layers.',
    pitfalls: ['Never accept "optimized!" claims without before/after numbers and output-equality proof.'],
    tags: ['anti-pattern', 'prompting', 'performance', 'debugging'],
    comparison: {
      weakLabel: 'Weak prompt (bloat risk)',
      weakPrompt: 'Search is slow. Make it 100x faster, prove it, and rewrite whatever you need.',
      strongLabel: 'High-craft prompt',
      strongPrompt: 'Benchmark baseline first and inspect why search checks so many files. Fix the root bug with the smallest diff and measure speedup before proposing complex indexing.',
    },
    source: {
      creator: '@thecristiancruz',
      label: '"100x, prove it" Benchmark',
      url: 'https://www.tiktok.com/@thecristiancruz/video/7717459258211601677',
    },
  },
  {
    id: 'prompt-antipattern-no-verify-done',
    title: 'Accepting "should work now" without visual proof',
    category: 'prompt-anti-patterns',
    origin: 'curated',
    summary: 'Skipping real-browser verification lets invisible canvas bugs, Enter focus races, and mobile clipping slip straight to prod.',
    whenToUse: 'Always require live browser interaction checks at desktop and mobile widths before declaring UI done.',
    prompt: `Start the preview server, test the real UI in a browser at 1440×900 and 390×844, verify zero console errors, test keyboard Escape/Enter and mobile touch targets, and share screenshot proof before saying done.`,
    whyItWorks:
      'AI agents cannot catch visual clipping or focus races purely from reading JSX.',
    pitfalls: ['Never skip re-verification after applying a bug fix.'],
    tags: ['anti-pattern', 'prompting', 'testing', 'qa'],
    comparison: {
      weakLabel: 'Weak prompt (ships broken UI)',
      weakPrompt: 'Fix the modal button and tell me when it is done.',
      strongLabel: 'High-craft prompt',
      strongPrompt: 'Fix the modal button, rebuild, open in a real browser, test clicking + Enter + Escape, check console errors and 390px layout, and confirm before replying.',
    },
  },
  {
    id: 'prompt-antipattern-claude-md-bloat',
    title: '7 CLAUDE.md & system prompt anti-patterns',
    category: 'prompt-anti-patterns',
    origin: 'curated',
    summary: 'ALL-CAPS boosters, redundant reviewer chains, forced sub-agents, rigid negative bans, and tight token caps inflate cost and trigger refusals.',
    whenToUse: 'Auditing CLAUDE.md, AGENTS.md, or custom instructions whenever an agent gets sluggish, expensive, or over-cautious.',
    prompt: `Audit our instruction files (run /context all to ensure CLAUDE.local.md is not shadowing AGENTS.md):
- Remove ALL-CAPS boosters ("IMPORTANT: You MUST be extra...")
- Remove scripted verification rituals & forced reasoning scaffolds
- Avoid redundant reviewer model chains that double token cost (1.81¢ -> 3.42¢)
- Do not force sub-agents on tiny single-file tasks
- Raise artificially tight max_tokens caps (e.g., 1024)
- Replace rigid negative bans ("avoid comments") with brief rationale ("With each change, say briefly what you changed and why.")`,
    whyItWorks:
      'Modern coding models already follow calm, direct instructions well. Over-constrained system rules burn tokens, hide real priorities, and trigger false refusals.',
    pitfalls: [
      'Run /context all in a fresh chat to verify which instruction files actually loaded.',
    ],
    tags: ['anti-pattern', 'claude-md', 'agents-md', 'prompting', 'tokens'],
    comparison: {
      weakLabel: 'Weak system rules (noisy & pricey)',
      weakPrompt: 'IMPORTANT: You MUST be extra thorough! Always spawn 3 sub-agents, NEVER write comments, max_tokens: 1024, run a second reviewer model on every edit.',
      strongLabel: 'High-craft system rules',
      strongPrompt: 'Read AGENTS.md first. Keep edits minimal and idiomatic. With each change, say briefly what you changed and why. Verify builds and real browser behavior before done.',
    },
  },
  {
    id: 'prompt-antipattern-easy-eval-and-rule-bloat',
    title: 'Blanket double-check rules & easy-eval blindness',
    category: 'prompt-anti-patterns',
    origin: 'curated',
    summary: 'Adding blanket "always double-check" rules raises token cost ~23% with zero gain on easy evals, while failing to test conflicting edge cases.',
    whenToUse: 'Before adding permanent extra steps to system prompts or accepting "25/25 passed" benchmark scores.',
    prompt: `Replace blanket double-check mandates with risk-scoped checks, and stress-test prompts with hard conflicting inputs:
- Apply extra verification ONLY to high-risk/irreversible actions (payments, deletes, refunds, auth), not every read.
- Measure real cost/latency before and after adding any rule or token-saving tool.
- Test with conflicting multi-intent edge cases (e.g., "quote a new plan AND cancel my upcoming call") rather than trivial happy-path samples.`,
    whyItWorks:
      'Happy-path tests score identically on bloated and lean prompts, hiding real cost increases and brittle failure modes.',
    pitfalls: [
      'Do not trust claimed token savings without checking real billing/usage logs.',
    ],
    tags: ['anti-pattern', 'evals', 'cost', 'prompting', 'rules'],
    comparison: {
      weakLabel: 'Weak blanket rule (costly)',
      weakPrompt: 'Always run every lookup twice and double-verify every single read response before replying to the user.',
      strongLabel: 'Risk-scoped check',
      strongPrompt: 'Require confirmation only before irreversible writes (refunds, deletes, payments). Test prompt changes on 10 conflicting edge-case inputs and compare actual token cost.',
    },
  },
  {
    id: 'self-contained-frontend-craft-system-prompt',
    title: 'Self-contained frontend craft system prompt',
    category: 'design-anti-slop',
    origin: 'curated',
    summary: 'Drop-in zero-dependency instruction block covering optical typography, dark elevation, 4px spacing, compositor motion, and anti-slop copy.',
    whenToUse: 'System rules or opening prompt for any AI coding agent session without local skill files.',
    prompt: `When building or reviewing frontend UI, apply these concrete standards:
- Typography: Use crisp optical system/sans fonts with tight display tracking (-0.025em to -0.03em), 1.45-1.5 body leading, balanced headlines, and tabular-nums on numeric columns/badges.
- Color & Surfaces: Lock one neutral ramp and one primary accent as CSS custom properties. Ensure >=4.5:1 text contrast and >=3:1 UI borders. In dark mode, step surface luminance upward (#121212 -> #1E1E1E -> #2D2D2D) with translucent white hairlines.
- Layout & Touch: Use 4px spacing increments, concentric border radii (inner = outer - padding), >=44x44px touch targets, 16px+ mobile inputs, and safe-area insets.
- Motion: Animate transform/opacity/clip-path only. Enter with ease-out from scale(0.95) (never 0), exit ~40% faster with ease-in, stay under 300ms, and honor prefers-reduced-motion.
- Anti-Slop: Avoid purple/cyan neon glows, fake testimonials, eyebrow pill spam, nested card borders, 3-column icon-box clichés, and buzzword copy ("seamless", "supercharge"). Write copy in ASD-STE100 plain language.`,
    whyItWorks:
      'Bundles typography, color physics, touch ergonomics, motion math, and anti-slop refusals into one self-contained ~160-word prompt with zero broken paths.',
    pitfalls: [
      'Avoid piling conflicting aesthetic instructions on top of this baseline.',
    ],
    tags: ['system-prompt', 'frontend', 'craft', 'self-contained', 'anti-slop', 'tokens'],
  },
  {
    id: 'live-api-lookup-agent-prompt',
    title: 'Live API lookup prompt (web-capable agents)',
    category: 'verification-workflow',
    origin: 'curated',
    summary: 'Lets web-capable coding agents fetch focused patterns, sound recipes, style kits, or starter CSS tokens straight from the live API.',
    whenToUse: 'Web-enabled agents (Claude Code, Codex, Cursor with fetch) needing exact specs without dumping a giant file into context.',
    prompt: `Before building or auditing UI, fetch focused design guidance from Agent UI Library:
- Search patterns, sounds, style kits, HIG rules, prompts, or exemplar sites:
  https://agent-ui-library-three.vercel.app/api/search?q=<topic>&format=md
- Pull ready-to-paste CSS tokens (apple-hig | dark-ladder | motion | all):
  https://agent-ui-library-three.vercel.app/api/tokens?preset=apple-hig&format=css
Apply the returned timing specs, accessibility rules, and anti-slop constraints directly.`,
    whyItWorks:
      'Targeted query retrieval keeps context windows lean while grounding every UI decision in exact timings, accessibility notes, and tested snippets.',
    pitfalls: [
      'Do not fetch full JSON dumps when a focused /api/search query returns the exact 2–5 specs you need.',
    ],
    tags: ['api', 'search', 'tokens', 'web-agent', 'retrieval', 'workflow'],
  },
];
