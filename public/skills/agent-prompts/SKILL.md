---
name: agent-prompts
description: Self-contained frontend and design prompts for AI coding agents covering ASD-STE100 plain technical copy, DESIGN.md gates, 3-step unslop workflows, modern CSS audits, Apple HIG/WCAG/Vercel audits, browser verification loops, and prompt anti-patterns.
---

# AI Coding Agent Prompt Playbook

The sections below are summaries. To get the full text of a prompt, read `https://uimd.dev/api/v1/pack?ids=<id>`. All prompts are in [prompts.json](https://uimd.dev/prompts.json).

## Writing & UI Copy

### ASD-STE100 Simplified Technical English (`asd-ste100-plain-technical-english`)
> Follow ASD-STE100 Simplified Technical English (and ISO 24495-1:2023 plain language) when writing instructions, UI microcopy, and documentation. Put the answer first, use active voice and short direct sentences, one consistent word per concept, and no hollow marketing slogans.

### UI Microcopy & Label Clarity Pass (`ui-microcopy-clarity-pass`)
> Audit headings, buttons, tooltips, empty states, and errors. Replace generic verbs ("Submit", "OK") with specific verb+noun labels ("Save key", "Archive project"), keep helper copy under 14 words, and show a before/after table first.

## Design & Anti-Slop

- **DESIGN.md Brief-First Gate (`design-md-brief-gate`):** Require reference, 3-word tone, locked palette hex tokens, 2 fonts, 2-sentence layout concept, 1 motion idea, and Banned list BEFORE coding.
- **3-Step Unslop Workflow (`three-step-unslop-workflow`):** Match reference structure → audit against all 18 consolidated AI-slop indicators → pick 1 of 3 calm token variants yourself.
- **Named Style & Font Pairing (`named-style-and-font-pairing`):** Commit to one cohesive aesthetic world (Quiet luxury, Editorial, Utilitarian, Japandi) with matched fonts.
- **20-Point Production UX Audit (`twenty-point-ux-audit`):** Check every item one at a time, reusing existing libraries, reporting `Built / Already done / Skipped`.
- **WCAG 2.2 AA & Dark Mode Audit (`wcag-22-and-dark-mode-audit`):** Verify contrast ratios, 320px reflow, unobscured focus, and dark-mode luminance layering.
- **"The One Feeling" Landing Page (`one-feeling-master-prompt`) & OKLCH Calibration (`color-calibration-and-scrim-pass`):** Lock one emotional target, 60-30-10 balance, single-hue OKLCH ramps, and 6-stop eased scrims.
- **Self-Contained Frontend Craft System Prompt (`self-contained-frontend-craft-system-prompt`):** Drop-in zero-dependency instruction block covering anti-distribution defaults, optical typography, dark elevation, compositor motion, and anti-slop copy.

## Motion, Mobile & Desktop

- **10% Speed Motion Audit (`ten-percent-speed-motion-audit`):** Inspect icon morphs, clipping, enter/exit asymmetry, interruptibility, and compositor-only properties in slow motion.
- **Mobile Native-Feel Pass (`mobile-native-feel-pass`):** Enforce `viewport-fit=cover`, safe areas, `44×44px` targets, thumb-zone CTAs, bottom-sheet detents, and `@media (pointer: coarse)`.
- **Desktop Power-User Pass (`desktop-power-user-pass`):** Add `⌘K`, `j`/`k` lists, `scrollbar-gutter: stable`, split panes, context menus, and undo/redo.
- **Modern CSS Replacement Audit (`modern-css-replace-js-audit`):** Read-only scan for JS replaceable by `scroll()`, `position-try`, `field-sizing`, `border-area`, `:has(audio:playing)`, `<details>`, and View Transitions.
- **Apple HIG & Liquid Glass Review (`apple-hig-native-review`):** Keep translucent glass strictly on floating control chrome, verify Reduce Transparency, `44×44pt` targets, Dynamic Type, and macOS button order.

## Verification & Workflows

- **"Grill Me" Scoping Interview (`matt-pocock-grill-me-interview`):** Ask 3–5 targeted scoping questions before guessing architecture or layout.
- **Real-Browser Verification Loop (`real-browser-verification-loop`):** Start local preview, verify `1440×900` + `390×844` in a real browser, test keyboard (`Enter`/`Escape`/`Tab`), confirm zero console errors, capture screenshots, fix, and re-verify.
- **Standalone Artifact Builder (`standalone-artifact-builder`):** Build single-purpose interactive tools front and center with zero filler marketing chrome.
- **Vercel Web Interface Audit (`vercel-web-interface-audit`) & Live API Lookup (`live-api-lookup-agent-prompt`):** Check forms, hit areas, URL state, Emil Kowalski laws, or fetch focused specs from `https://uimd.dev/api/v1/search` and `https://uimd.dev/api/v1/tokens`.

## Prompt Anti-Patterns to Avoid

1. **One-shot "build the entire app" (`prompt-antipattern-god-prompt`)** → slice vertically with build + browser gates.
2. **Accepting "should work now" without visual proof (`prompt-antipattern-no-verify-done`)** → require live browser proof at desktop and mobile widths.

## All Prompts

<!-- AUTO:INDEX:START -->
- `asd-ste100-plain-technical-english`: ASD-STE100 Simplified Technical English. Eliminates vague AI marketing fluff and enforces short, direct, active-voice instructions (plus ISO 24495-1 option).
- `ui-microcopy-clarity-pass`: UI microcopy & label clarity pass. Rewrites every button, tooltip, empty state, and error message to say exactly what happens next.
- `design-md-brief-gate`: DESIGN.md design-brief-first gate. Forces the agent to propose palette, fonts, layout concept, and banned clichés BEFORE writing any UI code.
- `three-step-unslop-workflow`: 3-step unslop redesign prompt. Replaces generic AI styling using a reference screenshot, an explicit anti-slop audit, and human-picked tokens.
- `named-style-and-font-pairing`: Named design style & font pairing prompt. Steers agents toward coherent visual worlds (Bauhaus, Japandi, Utilitarian, Swiss) with matched free Google Fonts.
- `twenty-point-ux-audit`: 20-point production UX audit prompt. Systematically audits your app against 20 real-world production polish details one step at a time.
- `wcag-22-and-dark-mode-audit`: WCAG 2.2 AA & dark mode elevation audit. Checks contrast math, 320px reflow, text-spacing tolerance, unobscured focus, and dark-mode luminance layering.
- `one-feeling-master-prompt`: "The One Feeling" Landing Page Prompt. Locks one singular emotional target, photo-sampled 3-color palette, 4px spacing scale, radius hierarchy, and interaction-only motion.
- `color-calibration-and-scrim-pass`: Single-Hue OKLCH Calibration & Accent Audit. Eliminates hue drift, muddy sRGB gradients, harsh 2-stop photo scrims, and over-saturated accents in one disciplined pass.
- `screenshot-design-review`: Design review from a screenshot. Turns a screenshot into a short, ranked list of problems, each with evidence, a fix, and a way to check it.
- `ten-percent-speed-motion-audit`: 10% speed motion audit. Inspects animations at slow-motion speed to catch awkward icon morphs, clipping shadows, and text jitter.
- `mobile-native-feel-pass`: Mobile native-feel polish pass (iOS & Android). Hardens responsive web apps or React Native screens with thumb zones, safe areas, sheets, and 44px targets.
- `desktop-power-user-pass`: Desktop power-user polish pass (macOS & Windows). Upgrades SaaS dashboards and tools with keyboard navigation, split panes, scrubbers, and context menus.
- `modern-css-replace-js-audit`: Modern CSS Replacement Audit (Read-Only). Finds JS listeners and wrappers replaceable by native Baseline CSS (scroll(), position-try, field-sizing, :playing, <details> fragments, border-area).
- `apple-hig-native-review`: Apple HIG & Liquid Glass native review. Audits iOS, macOS, and Apple-inspired web UI against Liquid Glass layering, 44pt targets, Dynamic Type, and Reduce Transparency.
- `responsive-pass-across-screen-shapes`: Responsive pass across screen shapes. Tests one page at narrow, short, square, and wide sizes, then fixes the cause of each break.
- `matt-pocock-grill-me-interview`: "Grill me" frontend scoping. Makes the agent interview you with 3–5 sharp questions before guessing layouts or architecture.
- `real-browser-verification-loop`: Real-browser end-to-end verification loop. Requires the agent to boot the app, click through flows in a real browser, check mobile width, and prove results.
- `standalone-artifact-builder`: Bespoke standalone tool / artifact prompt. Builds a self-contained single-purpose interactive app (e.g., 2D/3D planner, calculator, visualizer) ready to share.
- `vercel-web-interface-audit`: Vercel Web Interface Guidelines & motion audit. Audits web forms, hit areas, links, URL state, and motion laws before shipping.
- `empty-loading-error-state-pass`: Empty, loading, and error state pass. Finds every view that loads data, and designs the states that normal test data never shows.
- `forms-usability-pass`: Form usability and error pass. Reworks a form so that people can fill it with autofill and the keyboard, and can recover from every error.
- `ai-chat-interface-build`: AI chat interface build. Builds a streaming chat with Stop, visible tool steps, sources, approvals, and recovery from failure.
- `data-table-build`: Data table build. Builds a table for real comparison work, with sorting, filters, selection, and a planned small-screen layout.
- `prompt-antipattern-god-prompt`: One-shot "build the entire app" prompt. Asking for auth, database, 12 screens, animations, and tests in one paragraph creates shallow half-wired code.
- `prompt-antipattern-no-verify-done`: Accepting "should work now" without visual proof. Skipping real-browser verification lets invisible canvas bugs, Enter focus races, and mobile clipping slip straight to prod.
- `self-contained-frontend-craft-system-prompt`: Self-contained frontend craft system prompt. Drop-in zero-dependency instruction block covering optical typography, dark elevation, 4px spacing, compositor motion, and anti-slop copy.
- `live-api-lookup-agent-prompt`: Live API lookup prompt (web-capable agents). Lets web-capable coding agents fetch focused patterns, sound recipes, style kits, or starter CSS tokens straight from the live API.
<!-- AUTO:INDEX:END -->
