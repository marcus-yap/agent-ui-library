# Agent UI Library

A cross-platform interactive UI craft showcase aligned to **Apple HIG & SF Pro system aesthetics**, paired with a **Foundations & HIG guide**, AI coding agent prompt library, ecosystem directory, and anti-slop reference — built for both **humans browsing visually** and **AI coding agents** (Claude Code, Cursor, Codex, Antigravity, Copilot).

- **Live showcase (Vercel):** https://agent-ui-library-three.vercel.app/
- **GitHub Pages mirror:** https://marcus-yap.github.io/agent-ui-library/
- **Agent entry points:** [AGENTS.md](AGENTS.md) · [CLAUDE.md](CLAUDE.md) · [/llms.txt](llms.txt) · [/llms-full.txt](llms-full.txt) · [/.well-known/agent-skills/index.json](public/.well-known/agent-skills/index.json)
- **Structured JSON:** [/catalog.json](catalog.json) · [/foundations.json](foundations.json) · [/prompts.json](prompts.json) · [/ecosystem.json](ecosystem.json) · [ECOSYSTEM.md](ECOSYSTEM.md)

## What’s Inside

- **180 live interactive patterns** across **Web, Mobile (iOS & Android), and Desktop (macOS & Windows)** — each enriched with *Why it works*, *Real-world examples*, *Cross-platform implementation notes*, *Accessibility guidance*, *Quick & Verbose prompts*, *Do/Avoid rules*, and *Reference snippets*.
- **10 interactive Foundations & HIG chapters** (`skills/ui-design-foundations/SKILL.md`): Apple HIG & Liquid Glass, Material Design 3 Expressive, Microsoft Fluent 2 & Desktop OS, Vercel Web Interface Guidelines + Emil Kowalski's 7 motion laws, OKLCH & Dark Mode elevation physics, Typography Math / 4pt-8pt Grid / Z-Index scale, WCAG 2.2 AA contrast & target checker, Gestalt / Laws of UX, Accent Color Systems & Non-AI Typography, and Motion Vocabulary & Sync/Focus Choreography.
- **36 copy-ready AI coding agent prompts** covering ASD-STE100, ISO 24495-1:2023 plain language, Implicit State Machines audit, High-Bar Verifiable Challenges, Modern CSS Replacement audit, Single-Hue OKLCH Calibration, Orchestrator → Fresh Executor handoff (`task.md` + `PROOF.md`), 10-Point Security/Privacy Pre-Launch Audit, `"100x, Prove It"` vs. Root Bug First, `"Scrap & Rewrite"`, Verify-Loop, Elephant-Goldfish, HIG/WCAG/Vercel audits, and 6 Prompt Anti-Patterns.
- **44 curated ecosystem resources** covering copy-paste UI libraries, agent skills, motion/color guides, official HIGs (Apple, Material 3, Fluent 2), and production inspiration archives.
- **Machine-Readable Discovery:** Root-served `/llms.txt`, `/llms-full.txt`, `/catalog.json`, `/foundations.json`, `/prompts.json`, `/ecosystem.json`, `/AGENTS.md`, `/CLAUDE.md`, `/skills/*/SKILL.md`, `/.well-known/agent-skills/index.json`, `/robots.txt`, `/sitemap.xml`, HTTP `Link` discovery headers, and JSON-LD `Dataset` metadata.
- **Prompt Pack Builder:** click **`+ Pack`** on any foundation chapter, pattern, or prompt to assemble and copy one combined Markdown spec straight into your coding agent.

## Pattern Categories (180)

| Category | Count | Skill File |
|---|---|---|
| Micro-Interactions & Tactile Controls | 22 | [skills/ui-craft-motion/SKILL.md](skills/ui-craft-motion/SKILL.md) |
| Spatial Motion, Transitions & Physics | 37 | [skills/ui-craft-motion/SKILL.md](skills/ui-craft-motion/SKILL.md) |
| Loading, Perceived Performance & Feedback | 19 | [skills/ui-product-polish/SKILL.md](skills/ui-product-polish/SKILL.md) |
| Navigation, Menus & Ergonomics | 18 | [skills/ui-product-polish/SKILL.md](skills/ui-product-polish/SKILL.md) |
| Typography, Forms & Surface Details | 22 | [skills/ui-product-polish/SKILL.md](skills/ui-product-polish/SKILL.md) |
| Mobile Craft (iOS & Android) | 18 | [skills/ui-mobile-desktop/SKILL.md](skills/ui-mobile-desktop/SKILL.md) |
| Desktop Craft (macOS & Windows) | 15 | [skills/ui-mobile-desktop/SKILL.md](skills/ui-mobile-desktop/SKILL.md) |
| AI Design Slop Anti-Patterns (Slop vs. Crafted) | 29 | [skills/ui-unslop/SKILL.md](skills/ui-unslop/SKILL.md) |

## Quick Start

```bash
npm install
npm run generate:docs
npm run dev
```

Press `⌘K` (or `Ctrl+K` or `/`) to search all **180 patterns**, **10 foundation chapters**, **36 prompts**, and **44 ecosystem resources** from one palette.

## Reference From Any AI Coding Agent

```text
Use https://agent-ui-library-three.vercel.app/llms.txt (or https://github.com/marcus-yap/agent-ui-library) as our frontend craft reference:
- Read /AGENTS.md first and load the matching skill under /skills/.
- Follow /skills/ui-unslop/SKILL.md and write UI copy in ASD-STE100 or ISO 24495-1:2023.
- For performance tasks, diagnose the root bug first before writing large rewrites.
```

## License

MIT
