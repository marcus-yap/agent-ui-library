# Agent UI Library (v2)

A cross-platform interactive UI craft showcase, AI coding agent prompt library, ecosystem directory, and anti-slop reference — built for both **humans browsing visually** and **AI coding agents** (Claude Code, Cursor, Codex, Antigravity, Copilot).

- **Live showcase:** https://marcus-yap.github.io/agent-ui-library/
- **Agent entry points:** [AGENTS.md](AGENTS.md) · [CLAUDE.md](CLAUDE.md) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt)
- **Structured JSON:** [catalog.json](catalog.json) · [prompts.json](prompts.json) · [ecosystem.json](ecosystem.json) · [ECOSYSTEM.md](ECOSYSTEM.md)

## What’s Inside

- **141 live interactive patterns** across **Web, Mobile (iOS & Android), and Desktop (macOS & Windows)** — each enriched with *Why it works*, *Real-world examples*, *Cross-platform implementation notes*, *Accessibility guidance*, *Quick & Verbose prompts*, *Do/Avoid rules*, and *Reference snippets*.
- **21 copy-ready AI coding agent prompts** including:
  - **ASD-STE100 Simplified Technical English** (`@softgirlnocode`)
  - **"100x, Prove It" vs. Root Bug First** (`@thecristiancruz` / Lauren Tan `@poteto` benchmark)
  - **Boris Cherny's "Scrap & Rewrite" Prompt** (`@stolinski`)
  - **Legacy AI Codebase Cleanup Audit + 3 Skills** (`@thehypekevin`, `pstack`, `mattpocock/skills`)
  - `DESIGN.md` Brief-First Gate, 3-Step Unslop Workflow, 20-Point UX Audit, Jakub Krehel's 10% Motion Audit, Real-Browser Verification Loop, Mobile/Desktop passes, and **4 Prompt Anti-Patterns** (*Weak vs. High-Craft*).
- **28 curated ecosystem resources** covering copy-paste UI libraries for agents (`shadcn/ui`, `Base UI`, `21st.dev`, `Motion-Primitives`, `React Bits`, `Magic UI`, `Origin UI`, `Sonner`, `Vaul`, `Floating UI`, `Aceternity UI`), agent skills, motion guides, official HIGs (Apple, Material 3, Fluent 2), and inspiration archives (Mobbin, Ripplix, Page Flows).
- **Prompt Pack Builder:** click **`+ Pack`** on any patterns or prompts to assemble and copy one combined Markdown spec straight into your coding agent.

## Pattern Categories (141)

| Category | Count | Skill File |
|---|---|---|
| Micro-Interactions & Tactile Controls | 17 | [skills/ui-craft-motion/SKILL.md](skills/ui-craft-motion/SKILL.md) |
| Spatial Motion, Transitions & Physics | 32 | [skills/ui-craft-motion/SKILL.md](skills/ui-craft-motion/SKILL.md) |
| Loading, Perceived Performance & Feedback | 16 | [skills/ui-product-polish/SKILL.md](skills/ui-product-polish/SKILL.md) |
| Navigation, Menus & Ergonomics | 11 | [skills/ui-product-polish/SKILL.md](skills/ui-product-polish/SKILL.md) |
| Typography, Forms & Surface Details | 12 | [skills/ui-product-polish/SKILL.md](skills/ui-product-polish/SKILL.md) |
| Mobile Craft (iOS & Android) | 14 | [skills/ui-mobile-desktop/SKILL.md](skills/ui-mobile-desktop/SKILL.md) |
| Desktop Craft (macOS & Windows) | 12 | [skills/ui-mobile-desktop/SKILL.md](skills/ui-mobile-desktop/SKILL.md) |
| AI Design Slop Anti-Patterns (Slop vs. Crafted) | 27 | [skills/ui-unslop/SKILL.md](skills/ui-unslop/SKILL.md) |

## Quick Start

```bash
npm install
npm run dev
```

Press `⌘K` (or `Ctrl+K`) to search all **141 patterns**, **21 prompts**, and **28 ecosystem resources** from one palette.

## Reference From Any AI Coding Agent

```text
Use https://github.com/marcus-yap/agent-ui-library as our frontend craft reference:
- Read AGENTS.md first and load the matching skill under skills/.
- Follow skills/ui-unslop/SKILL.md and write UI copy in ASD-STE100.
- For performance tasks, diagnose the root bug first before writing large rewrites.
```

## Source Attribution

Compiled from creator posts, open-source agent libraries, and curated engineering guides:

- **Charles Liu (`@charles.unemployed`)** — Transitions, AI Slop Indicators (Parts 1–3), iPhone Rubber-Banding, Pull-to-Refresh, Brand Font Pairings *(inspired by David Feldman, Josh Puckett, Marijana Pavlinić, Jakub Antalik, Emil Kowalski, Bas Ording, Loren Brichter)*
- **`@murphmaxxing`** — [20 UI Details & Vault Guides](https://www.murphmaxxing.com/vault) (plus `heydamir/unslop` & verification loop workflows)
- **`@saraevuploads`** — 10 Web Animations for Claude Code
- **Softgirlnocode (`@softgirlnocode`)** — ASD-STE100 Simplified Technical English for AI
- **Cristian Cruz (`@thecristiancruz`)** — "100x, prove it" vs. 2-line apostrophe fix benchmark (referencing Lauren Tan `@poteto` & `/be-delusional`)
- **Scott Tolinski (`@stolinski`)** — Boris Cherny's "Scrap & Rewrite" prompt
- **The Hype Kevin (`@thehypekevin`)** — Legacy AI code cleanup prompt + `pstack` & `mattpocock/skills`
- **`@0_f.fusinato_tauane`** — Shareable standalone 3D planner Claude Artifact demo

## License

MIT
