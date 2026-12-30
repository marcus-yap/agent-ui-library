---
name: ui-unslop
description: Audit and eliminate generic AI-generated frontend design slop across typography, color, layout, borders, effects, and copy. Includes the 3-step Unslop workflow and ASD-STE100 writing rules.
---

# UI Unslop

Use this skill to remove generic AI template clichés and sharpen frontend craft.

## 3-Step Unslop Workflow

1. **Show a reference:** Screenshot 1–2 sites you admire and match or combine their structure, density, and restraint.
2. **Apply this checklist:** Audit every view against the 25 indicators below before finishing.
3. **Lock typography and color yourself:** Generate 2–3 calm neutral variants, choose one intentionally, and lock those tokens.

## 25 AI Design Slop Indicators to Remove

1. **Tags & pills overuse:** keep 0–1 real status badge; render metadata as quiet muted text.
2. **Excessive italics:** use weight and scale instead of mixed-italic headlines.
3. **Instrument Serif cliché:** do not default to editorial serif headings on utilitarian SaaS tools.
4. **Negative kerning:** cap display tracking around `-0.02em`; keep body at `0`.
5. **Over-the-top detailed UI:** drop fake telemetry gauges, sparklines, and status LEDs.
6. **Overusing dividers:** prefer whitespace and rhythm over `<hr>` between every row.
7. **Muddy color shades & opacities:** use one neutral ramp plus one accent color.
8. **Containers with borders everywhere:** flatten nested boxes; stop "card soup."
9. **Overly detailed diagrams:** summarize architecture in 3–5 clear nodes.
10. **Verbose, redundant text:** cut filler that repeats the heading.
11. **Decorative code breadcrumbs:** do not put fake `src/auth/refresh.py` chrome on cards.
12. **Arbitrary section numbering:** remove `01 /`, `02 /` prefixes from unordered sections.
13. **Eyebrow spam:** delete decorative uppercase sparkle pills above every heading.
14. **Gratuitous dithering:** remove noisy Bayer pixel overlays behind text.
15. **Gratuitous ASCII images:** replace filler ASCII art with real previews or whitespace.
16. **Overused squircles:** do not box every tiny icon inside a chunky tinted squircle.
17. **Excessive mono fonts:** reserve monospace for code, shortcuts, hashes, and CLI flags.
18. **ALL CAPS subtitles:** use sentence case with normal tracking.
19. **Generic gradient backgrounds:** prefer solid neutral bases (`#FAFAFA` light / `#0B0B0D` dark).
20. **Periods in titles:** write natural headings without slogan cadence (`"Plans first. Acts second."`).
21. **Purple-to-cyan SaaS glow cliché:** replace dark indigo + neon purple/cyan gradients with restrained contrast.
22. **3-column icon-box feature grid:** avoid three identical tinted icon squares + boilerplate blurbs.
23. **Low-contrast glassmorphism everywhere:** reserve `backdrop-filter: blur` for sticky navs and bars.
24. **Floating ambient orbs & fake metrics:** remove drifting blobs and vanity stats like `"99.99% Synergy"`.
25. **Generic AI buzzword copy:** eliminate `"supercharge"`, `"effortless"`, `"less work, more control."`

## ASD-STE100 Copy Standard

> Follow ASD-STE100 Simplified Technical English principles when writing instructions, explanations, and documentation.

- Use active voice and short, direct sentences.
- Replace nominalizations: `"Before acceptance of unit"` → `"Before you accept the unit"`.
- Replace vague slogans: `"Less work, more control"` → `"Sort emails into receipts, failed payments, and drafts."`
