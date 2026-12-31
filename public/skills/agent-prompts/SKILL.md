---
name: agent-prompts
description: Curated high-craft prompts for AI coding agents covering ASD-STE100 plain technical writing, root-bug-first performance benchmarking, Boris Cherny rewrites, legacy code audits, DESIGN.md gates, browser verification loops, and prompt anti-patterns.
---

# AI Coding Agent Prompt Playbook

Full structured catalog: [prompts.json](../../prompts.json).

## Writing & UI Copy

### ASD-STE100 Simplified Technical English (`@softgirlnocode`)
> Follow ASD-STE100 Simplified Technical English principles when writing instructions, explanations, and documentation. Use active voice, short direct sentences, one word per concept, and no hollow marketing slogans.

## Code Craft & Performance

### "100x, Prove It" vs. Root Bug First (`@thecristiancruz` / Lauren Tan `@poteto`)
> Before writing optimizations, measure a clean baseline and inspect the hottest path for a 2–5 line root bug first. Show the minimal fix benchmark FIRST. Only if speed still falls short, target an aggressive measured goal ("10x/100x, prove it") and report before/after timing, lines added, and identical-output verification.

*Benchmark lesson:* Searching `"claude's memory rules"` split on the apostrophe into a lone `"s"` (191,457 file checks). A **2-line fix** alone achieved `10.91s → 0.83s` (**13× faster**) vs. `318 new lines` for `0.14s` (78×).

### Boris Cherny "Scrap & Rewrite" Prompt (`@stolinski` / Boris Cherny)
> Knowing everything you know now, scrap this and implement the elegant solution

*Tip:* Commit or stash the working prototype first so you can diff and protect verified behavior.

### Read-Only Legacy AI Code Cleanup Audit (`@thehypekevin`)
> Look through this project without changing anything. Find one thing worth cleaning up. Maybe it’s an old rule we’ve outgrown, code we keep copying, or a test that passes when the feature breaks. Check the code and any decisions you can already see. Try to prove we still need it. Low usage alone doesn’t mean it’s safe to remove. In 100 words or fewer, show me the file, what you’d change and why, what could go wrong, and how you’d check. If nothing looks safe, tell me what’s missing. Wait for my decision.

*Paired skills:* `No Comments` & `Test Behavior, Not Implementation` (Lauren Tan / `pstack`), `Improve Codebase Architecture` (`github.com/mattpocock/skills`).

## Design & Anti-Slop

- **DESIGN.md Brief Gate:** Require reference, 3-word tone, locked palette hex tokens, 2 fonts, 2-sentence layout concept, 1 motion idea, and Banned list BEFORE coding.
- **3-Step Unslop Workflow:** Match reference structure → audit against all 27 slop indicators → pick 1 of 3 calm token variants yourself.
- **20-Point Production UX Audit:** Check every item one at a time, reusing existing libraries, reporting `Built / Already done / Skipped`.

## Verification & Workflow

- **Matt Pocock "Grill Me":** Ask 3–5 targeted scoping questions before guessing architecture or layout.
- **Real-Browser Verification Loop:** Start local preview, verify `1440×900` + `390×844` in a real browser, test keyboard (`Enter`/`Escape`/`Tab`), confirm zero console errors, capture screenshots, fix, and re-verify.

## Prompt Anti-Patterns to Avoid

1. Vague `"make it modern & sleek"` → specify exact tokens, reference, and banned clichés.
2. One-shot `"build the entire app"` → slice vertically with build + browser gates.
3. Blind `"make it 100x faster"` → measure baseline + fix root bug first.
4. Accepting `"should work now"` without browser verification → require live proof.
