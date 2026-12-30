# Agent UI Library

An interactive frontend craft, micro-interaction, product polish, and anti-slop reference library designed for both **humans browsing visually** and **AI coding agents** (Claude Code, Cursor, Codex, Antigravity, Copilot).

- **Live showcase:** https://marcus-yap.github.io/agent-ui-library/
- **Agent index:** [AGENTS.md](AGENTS.md) · [CLAUDE.md](CLAUDE.md) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [catalog.json](catalog.json)

## Why Live CSS + Targeted Canvas (Instead of Video)

| Format | Role | Why |
|---|---|---|
| **Live HTML/CSS + minimal JS** | ~95% of patterns | Interactive, crisp at any DPI, lightweight in Git, and directly reusable by AI agents. |
| **HTML5 `<canvas>` islands** | 4 pixel/particle demos | Used only where DOM falls short: *Gravity dissolve*, *Dot field reveal*, *BlurHash*, and *Bayer dithering*. |
| **Recorded video / GIF** | None | Heavy, non-interactive, and gives AI agents zero reusable code. |

## Categories (107 Live Patterns)

| Category | Count | Agent Skill |
|---|---|---|
| Micro-Interactions & Tactile Controls | 17 | [skills/ui-craft-motion/SKILL.md](skills/ui-craft-motion/SKILL.md) |
| Spatial Motion, Transitions & Physics | 28 | [skills/ui-craft-motion/SKILL.md](skills/ui-craft-motion/SKILL.md) |
| Loading, Perceived Performance & Feedback | 15 | [skills/ui-product-polish/SKILL.md](skills/ui-product-polish/SKILL.md) |
| Navigation, Menus & Ergonomics | 11 | [skills/ui-product-polish/SKILL.md](skills/ui-product-polish/SKILL.md) |
| Typography, Forms & Surface Details | 11 | [skills/ui-product-polish/SKILL.md](skills/ui-product-polish/SKILL.md) |
| AI Design Slop Anti-Patterns (Slop vs. Crafted) | 25 | [skills/ui-unslop/SKILL.md](skills/ui-unslop/SKILL.md) |

## Quick Start for Humans

```bash
npm install
npm run dev
```

Press `⌘K` (or `Ctrl+K`) to search all 107 patterns. Click **Copy prompt** on any card to paste the exact instruction into your coding agent, or click **Code** to open the live drawer with timing specs, Do/Don't guardrails, and portable snippets.

## Quick Start for AI Coding Agents

Reference this repository directly in your project instructions (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules`, or system prompt):

```text
Use https://github.com/marcus-yap/agent-ui-library as our frontend craft reference:
- Read AGENTS.md first and load the matching file under skills/.
- Prefer live CSS transforms, opacity, and asymmetric ease-out/ease-in timings.
- Audit generated UI against skills/ui-unslop/SKILL.md and write UI copy in ASD-STE100.
```

## Scripts

```bash
npm run verify:catalog   # Verify 1-to-1 match between catalog data and live demo registry
npm run generate:docs    # Regenerate catalog.json, llms.txt, and llms-full.txt
npm run typecheck        # TypeScript check
npm run build            # Production build
npm run check            # Verify + typecheck + build
```

## Source Attribution

Compiled from the following creator posts, plus curated frontend engineering additions:

- **Charles Liu (`@charles.unemployed`)** — [10 High Craft Transitions](https://www.tiktok.com/@charles.unemployed/video/7724463910245502260), [10 Insane Transitions](https://www.tiktok.com/@charles.unemployed/video/7724048195365424385), [20 AI Design Slop Indicators](https://www.tiktok.com/@charles.unemployed/video/7703999846109318408), [10 Premium UI Animations](https://www.tiktok.com/@charles.unemployed/video/7722951106547961094) *(originally inspired by David Feldman, Josh Puckett, Marijana Pavlinić, Jakub Antalik, and Emil Kowalski)*
- **`@saraevuploads`** — [10 Web Animations You Can Build with Claude Code](https://www.tiktok.com/@saraevuploads/video/7713916314045254914)
- **`@murphmaxxing`** — [20 UI Details the Best Apps Have](https://www.tiktok.com/@murphmaxxing/video/7707385006267665678)
- **Softgirlnocode (`@softgirlnocode`)** — [ASD-STE100 Simplified Technical English for AI](https://www.tiktok.com/@softgirlnocode/video/7724854510987873544)

## License

MIT
