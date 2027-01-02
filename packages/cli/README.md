# uimd-dev

Zero-dependency Node.js 18+ CLI for [ui.md](https://uimd.dev). Search UI patterns, bundle agent specs, and export design tokens.

```bash
# Bundle patterns into CLAUDE.md, AGENTS.md, DESIGN.md, or a Cursor rule file
npx uimd-dev pack liquid-glass-control-layer,overshoot-toggle --export agents > AGENTS.md

# Start from a business template, in the look that you pick
npx uimd-dev pack restaurant-bistro --look vintage --export design > DESIGN.md

# Search patterns, dictionary terms, sounds, kits, fonts, HIGs, prompts, templates, websites, and tools
npx uimd-dev search "sf pro" --limit 3 --json

# Export design tokens as CSS, Tailwind v4, or JSON
npx uimd-dev tokens all --format tailwind > src/tokens.css
```

Install globally with `npm install -g uimd-dev` to use the short `uimd` command.

- All commands and flags: https://uimd.dev/cli
- API reference: https://uimd.dev/developers
- Source: https://github.com/marcus-yap/agent-ui-library

MIT License.
