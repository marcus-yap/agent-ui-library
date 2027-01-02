---
name: ui-unslop
description: Audit and eliminate generic AI-generated frontend design slop across typography, color, layout, borders, effects, and copy. Includes 18 consolidated slop indicators, the DESIGN.md gate, 3-step unslop workflow, and ASD-STE100 copy rules.
---

# UI Unslop

Use this skill to remove generic AI template clichés and enforce intentional design craft.

## DESIGN.md Brief-First Gate

Before writing UI code on a new page or redesign, output a short brief and wait for approval:
1. Reference site/object + 3-word tone (e.g., *"1970s Braun manual — calm, sharp, honest"*).
2. Locked palette tokens (1 neutral ramp + 1 primary accent hex).
3. Typography pair (2 intentional faces max, body `16–18px` line-height `1.5–1.7`, hero headings at weight `400–600`).
4. Layout concept in 2 sentences (avoid centered hero + 3 identical icon boxes).
5. One signature motion idea (`<400ms ease-out`).

## 3-Step Unslop Workflow

1. **Show a reference:** Screenshot 1–2 sites you admire and match their spacing, density, and restraint.
2. **Apply the 18-point audit:** Flag and remove every cliché listed below.
3. **Lock typography and color yourself:** Pick 1 calm variant from 2–3 proposals and store tokens in CSS.

## 18 AI Design Slop Indicators to Remove

1. **Tags & pills overuse:** keep 0–1 real status badge; render metadata as quiet muted text.
2. **Typography noise (italics, caps & kerning):** replace mixed-italic headlines, ALL-CAPS tracked subtitles, and extreme negative kerning (`-0.08em`) with clean weight/scale and sentence case.
3. **Instrument Serif cliché:** do not default to editorial serif headings on utilitarian SaaS tools.
4. **Overusing dividers:** prefer whitespace and rhythm over `<hr>` between every row.
5. **Muddy color shades & opacities:** use one neutral ramp plus one accent color.
6. **Bordered card soup & visual clutter:** flatten nested bordered boxes, drop fake telemetry gauges/status LEDs, and simplify overly detailed diagrams to 3–5 clear nodes.
7. **Decorative code breadcrumbs:** do not put fake `src/auth/refresh.py` chrome on cards.
8. **Eyebrow & section-number spam:** delete decorative uppercase sparkle pills and arbitrary `01 / 02 / 03` prefixes above unordered headings.
9. **Gratuitous dithering:** remove noisy Bayer pixel overlays behind text.
10. **Gratuitous ASCII images:** replace filler ASCII art with real previews or whitespace.
11. **Overused squircles:** do not box every tiny icon inside a chunky tinted squircle.
12. **Excessive mono fonts:** reserve monospace for code, shortcuts, hashes, and CLI flags.
13. **Neon SaaS glow, ambient orbs & fake hype:** replace dark-indigo purple/cyan glow, drifting orbs, washed template gradients, and fake testimonials/glowing `"MOST POPULAR"` pricing tiers with calm neutral surfaces and real evidence.
14. **3-column icon-box feature grid:** avoid three identical tinted icon squares + boilerplate blurbs.
15. **Low-contrast glassmorphism everywhere:** reserve `backdrop-filter: blur` for sticky navs and floating bars.
16. **Buzzwords, filler & choppy titles:** eliminate `"supercharge"`, `"seamless"`, `"effortless"`, redundant helper text, em-dash overload, and slogan periods in titles (`"Plans first. Acts second."`).
17. **Claude cream/terracotta template cliché:** avoid repeating `#FAF6F0` + `#C96442` + one italic serif word on every site; sample palettes from real photography.
18. **Autonomous bouncing & pulsing UI:** keep UI calm at rest; trigger crisp motion strictly on user interaction.

## ASD-STE100 Copy Standard

> Follow ASD-STE100 Simplified Technical English principles when writing instructions, explanations, and documentation.

- Use active voice and short, direct sentences.
- Replace nominalizations: `"Before acceptance of unit"` → `"Before you accept the unit"`.
- Replace vague slogans: `"Less work, more control"` → `"Sort emails into receipts, failed payments, and drafts."`

## Full Specs for Each Pattern

Read `https://uimd.dev/patterns/<id>.md` for the timing, rules, accessibility notes, and code of one pattern.

<!-- AUTO:INDEX:START -->
- **AI Design Slop Anti-Patterns:** `slop-tags-and-pills`, `slop-excessive-italics`, `slop-instrument-serif`, `slop-overusing-dividers`, `slop-color-shades-opacities`, `slop-containers-with-borders`, `slop-code-breadcrumbs`, `slop-eyebrows`, `slop-dithering`, `slop-ascii-images`, `slop-squircles`, `slop-excessive-mono-fonts`, `slop-purple-cyan-glow`, `slop-three-column-icon-grid`, `slop-low-contrast-glassmorphism`, `slop-generic-ai-buzzwords`, `slop-claude-terracotta-template`, `slop-autonomous-bouncing-ui`
<!-- AUTO:INDEX:END -->
