---
name: agent-prompts
description: 22 self-contained frontend and design prompts for AI coding agents covering ASD-STE100 plain technical copy, DESIGN.md gates, 3-step unslop workflows, modern CSS audits, Apple HIG/WCAG/Vercel audits, browser verification loops, and prompt anti-patterns.
---

# AI Coding Agent Prompt Playbook

Full structured catalog: [prompts.json](https://uimd.dev/prompts.json).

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

- **Matt Pocock "Grill Me" (`matt-pocock-grill-me-interview`):** Ask 3–5 targeted scoping questions before guessing architecture or layout.
- **Real-Browser Verification Loop (`real-browser-verification-loop`):** Start local preview, verify `1440×900` + `390×844` in a real browser, test keyboard (`Enter`/`Escape`/`Tab`), confirm zero console errors, capture screenshots, fix, and re-verify.
- **Standalone Artifact Builder (`standalone-artifact-builder`):** Build single-purpose interactive tools front and center with zero filler marketing chrome.
- **Vercel Web Interface Audit (`vercel-web-interface-audit`) & Live API Lookup (`live-api-lookup-agent-prompt`):** Check forms, hit areas, URL state, Emil Kowalski laws, or fetch focused specs from `/api/search` and `/api/tokens`.

## Prompt Anti-Patterns to Avoid

1. **One-shot "build the entire app" (`prompt-antipattern-god-prompt`)** → slice vertically with build + browser gates.
2. **Accepting "should work now" without visual proof (`prompt-antipattern-no-verify-done`)** → require live browser proof at desktop and mobile widths.
