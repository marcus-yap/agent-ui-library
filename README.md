# Agent UI Library (v4)

A cross-platform interactive UI craft showcase, **Foundations & HIG guide**, AI coding agent prompt library, ecosystem directory, and anti-slop reference — built for both **humans browsing visually** and **AI coding agents** (Claude Code, Cursor, Codex, Antigravity, Copilot).

- **Live showcase:** https://marcus-yap.github.io/agent-ui-library/
- **Agent entry points:** [AGENTS.md](AGENTS.md) · [CLAUDE.md](CLAUDE.md) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt)
- **Structured JSON:** [catalog.json](catalog.json) · [foundations.json](foundations.json) · [prompts.json](prompts.json) · [ecosystem.json](ecosystem.json) · [ECOSYSTEM.md](ECOSYSTEM.md)

## What’s Inside

- **159 live interactive patterns** across **Web, Mobile (iOS & Android), and Desktop (macOS & Windows)** — each enriched with *Why it works*, *Real-world examples*, *Cross-platform implementation notes*, *Accessibility guidance*, *Quick & Verbose prompts*, *Do/Avoid rules*, and *Reference snippets*.
- **8 interactive Foundations & HIG chapters** (`skills/ui-design-foundations/SKILL.md`): Apple HIG & Liquid Glass, Material Design 3 Expressive, Microsoft Fluent 2 & Desktop OS, Vercel Web Interface Guidelines + Emil Kowalski's 7 motion laws, OKLCH & Dark Mode elevation physics, Typography Math / 4pt-8pt Grid / Z-Index scale, WCAG 2.2 AA contrast & target checker, and Gestalt / Laws of UX.
- **28 copy-ready AI coding agent prompts** covering ASD-STE100 Simplified Technical English, `"100x, Prove It"` vs. Root Bug First, `"Scrap & Rewrite"`, Legacy AI Codebase Cleanup Audit, `"The One Feeling"` Landing Page Brief, `Verify-Loop (MAP.md + 3-Fix Stop Rule)`, `Elephant-Goldfish Zero-Context Plan Review`, Apple HIG / Liquid Glass Review, Vercel Web Interface Audit, WCAG 2.2 & Dark Mode Audit, `DESIGN.md` Brief-First Gate, 3-Step Unslop Workflow, 20-Point UX Audit, and **5 Prompt Anti-Patterns** (*including 7 `CLAUDE.md` anti-patterns*).
- **36 curated ecosystem resources** covering copy-paste UI libraries for agents (`shadcn/ui`, `Base UI`, `21st.dev`, `Motion-Primitives`, `transitions.dev`, `React Bits`, `Magic UI`, `Origin UI`, `Sonner`, `Vaul`, `Floating UI`, `Aceternity UI`), agent skills (`emilkowalski/skills`, `janestreet/agent_skills`, `vercel-labs/web-interface-guidelines`, `heydamir/unslop`, `impeccable`, `mattpocock/skills`, `pstack`), motion/color guides (`gsap.com`, `oklch.com`, `animations.dev`, `laws-of-ux`), official HIGs (Apple, Material 3, Fluent 2), and inspiration archives (Mobbin, Ripplix, Page Flows, MotionSites.ai, Land-book).
- **Prompt Pack Builder:** click **`+ Pack`** on any foundation chapter, pattern, or prompt to assemble and copy one combined Markdown spec straight into your coding agent.

## Pattern Categories (159)

| Category | Count | Skill File |
|---|---|---|
| Micro-Interactions & Tactile Controls | 19 | [skills/ui-craft-motion/SKILL.md](skills/ui-craft-motion/SKILL.md) |
| Spatial Motion, Transitions & Physics | 33 | [skills/ui-craft-motion/SKILL.md](skills/ui-craft-motion/SKILL.md) |
| Loading, Perceived Performance & Feedback | 16 | [skills/ui-product-polish/SKILL.md](skills/ui-product-polish/SKILL.md) |
| Navigation, Menus & Ergonomics | 15 | [skills/ui-product-polish/SKILL.md](skills/ui-product-polish/SKILL.md) |
| Typography, Forms & Surface Details | 17 | [skills/ui-product-polish/SKILL.md](skills/ui-product-polish/SKILL.md) |
| Mobile Craft (iOS & Android) | 16 | [skills/ui-mobile-desktop/SKILL.md](skills/ui-mobile-desktop/SKILL.md) |
| Desktop Craft (macOS & Windows) | 14 | [skills/ui-mobile-desktop/SKILL.md](skills/ui-mobile-desktop/SKILL.md) |
| AI Design Slop Anti-Patterns (Slop vs. Crafted) | 29 | [skills/ui-unslop/SKILL.md](skills/ui-unslop/SKILL.md) |

## Quick Start

```bash
npm install
npm run dev
```

Press `⌘K` (or `Ctrl+K` or `/`) to search all **159 patterns**, **8 foundation chapters**, **28 prompts**, and **36 ecosystem resources** from one palette.

## Reference From Any AI Coding Agent

```text
Use https://github.com/marcus-yap/agent-ui-library as our frontend craft reference:
- Read AGENTS.md first and load the matching skill under skills/.
- Follow skills/ui-unslop/SKILL.md and write UI copy in ASD-STE100.
- For performance tasks, diagnose the root bug first before writing large rewrites.
```

## License

MIT
