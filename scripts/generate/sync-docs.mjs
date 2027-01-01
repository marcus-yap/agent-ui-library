import fs from 'node:fs';
import path from 'node:path';
import { APP_VERSION, rootDir } from './config.mjs';
import {
  items,
  foundations,
  prompts,
  ecosystem,
  dictionary,
  websites,
  sounds,
  styleKits,
  layoutBlueprints,
  fontPairings,
  antiPatternCount,
  canvasItems,
  cssCount,
} from './data.mjs';
import { openApiSpec } from './openapi.mjs';
import { escapeAttr } from './pages/layout.mjs';
import { syncMarkedBlock, writeRoot } from './io.mjs';

const rootFallbackHtml = `      <main style="max-width: 760px; margin: 48px auto; padding: 0 24px; font-family: -apple-system, BlinkMacSystemFont, sans-serif; color: #1d1d1f; line-height: 1.55;">
        <h1>ui.md — UI patterns, Apple HIG, sound, and anti-slop API</h1>
        <p>Cross-platform interactive UI craft showcase at uimd.dev, curated by Marcus for humans and AI coding agents. Contains ${items.length} live UI patterns across Web, Mobile, and Desktop, ${dictionary.length} UI/UX dictionary terms, ${sounds.length} procedural Web Audio UI sounds, ${styleKits.length} brand style kits, ${fontPairings.length} font pairings, ${layoutBlueprints.length} layout blueprints, ${foundations.length} Guidelines and Human Interface Guidelines chapters, ${prompts.length} self-contained copy-ready AI coding agent prompts, ${websites.length} curated exemplar websites, and ${ecosystem.length} ecosystem tools.</p>
        <h2>Live UI Pattern Catalog (${items.length} Patterns)</h2>
        <p>Explore tactile micro-interactions, spatial transitions, perceived-performance loaders, keyboard navigation ergonomics, typography and form polish, native iOS/Android mobile gestures, macOS/Windows desktop patterns, and ${antiPatternCount} side-by-side anti-slop UI comparisons. Every pattern includes timing specifications, accessibility notes, Do/Avoid rules, and CSS snippets.</p>
        <h2>Foundations and Human Interface Guidelines (${foundations.length} Chapters)</h2>
        <p>Structured reference rules covering Apple HIG and Liquid Glass, Material Design 3 Expressive, Fluent 2, Vercel Web Interface Guidelines, Emil Kowalski motion laws, OKLCH dark-mode luminance ladders, typography math, WCAG 2.2 AA contrast, Gestalt layout principles, and the production CSS baseline.</p>
        <h2>Self-Contained Agent Prompts and Great Websites</h2>
        <p>Every prompt copies completely self-contained with zero broken local file paths, including ASD-STE100 plain technical English, DESIGN.md brief gate, the 3-step unslop audit, modern CSS audits, and WCAG/HIG reviews. Browse ${websites.length} real exemplar websites with structured craft tear-downs, clickable notable pattern tags, and original style prompts.</p>
        <h2>Live Agent APIs and Machine-Readable Indexes</h2>
        <ul>
          <li><a href="/developers">/developers</a> — ui.md API Documentation &amp; Developer Portal (auth model, quickstarts, RFC 9457 errors, live sandbox)</li>
          <li><a href="/cli">/cli</a> — ui.md CLI (<code>uimd</code> zero-dependency Node.js tool for search, prompt packs, and design tokens)</li>
          <li><a href="/openapi.json">/openapi.json</a> — OpenAPI 3.1.0 specification with ${Object.keys(openApiSpec.paths).length} typed operations for LLM function calling</li>
          <li><a href="/.well-known/api-catalog">/.well-known/api-catalog</a> — RFC 9727 API Catalog linkset</li>
          <li><a href="/api/v1/health">/api/v1/health</a> — Service status, API version, rate limits, and live catalog totals</li>
          <li><a href="/llms.txt">/llms.txt</a> — Compact llmstxt.org Markdown index</li>
          <li><a href="/llms-full.txt">/llms-full.txt</a> — Complete single-file reference</li>
          <li><a href="/api/v1/search?q=glass&amp;format=md">/api/v1/search</a> — Search patterns, dictionary terms, HIGs, prompts, websites, and tools (JSON or Markdown)</li>
          <li><a href="/api/v1/pack?ids=liquid-glass-control-layer,overshoot-toggle">/api/v1/pack</a> — Shareable Markdown/JSON prompt pack builder</li>
          <li><a href="/api/v1/tokens?preset=apple-hig">/api/v1/tokens</a> — Downloadable Apple HIG, dark ladder, and motion CSS/Tailwind token presets</li>
          <li><a href="/catalog.json">/catalog.json</a> — ${items.length} UI patterns JSON</li>
          <li><a href="/dictionary.json">/dictionary.json</a> — ${dictionary.length} UI/UX dictionary terms JSON</li>
          <li><a href="/foundations.json">/foundations.json</a> — ${foundations.length} Foundations &amp; HIG chapters JSON</li>
          <li><a href="/prompts.json">/prompts.json</a> — ${prompts.length} self-contained agent prompts JSON</li>
          <li><a href="/websites.json">/websites.json</a> — ${websites.length} curated exemplar websites JSON</li>
          <li><a href="/sounds.json">/sounds.json</a> — ${sounds.length} Web Audio UI sound engineering recipes JSON</li>
          <li><a href="/styles.json">/styles.json</a> — ${styleKits.length} brand style kits, ${fontPairings.length} font pairings, and ${layoutBlueprints.length} layout blueprints JSON</li>
          <li><a href="/ecosystem.json">/ecosystem.json</a> — ${ecosystem.length} ecosystem resources JSON</li>
          <li><a href="https://github.com/marcus-yap">GitHub Organization (marcus-yap)</a> &amp; <a href="https://github.com/marcus-yap/agent-ui-library">Source Repository</a></li>
        </ul>
        <h2>About, Contact, and Privacy</h2>
        <nav aria-label="Site information">
          <ul>
            <li><a href="/developers">Developer Portal</a> — ui.md API reference and sandbox</li>
            <li><a href="/cli">CLI Tool</a> — <code>uimd</code> command-line usage for coding agents</li>
            <li><a href="/about">About ui.md</a> — Mission, methodology, open-source MIT maintenance, and catalog totals</li>
            <li><a href="/contact">Contact</a> — GitHub Issues, private security reports, and removal requests</li>
            <li><a href="/privacy">Privacy Policy</a> — Zero tracking cookies, cookieless aggregate Vercel Web Analytics, local preferences only</li>
          </ul>
        </nav>
      </main>`;

/** Sync README.md, AGENTS.md, and index.html counts from the live source datasets. */
export function syncDocs() {
  syncMarkedBlock(
    'README.md',
    'WHATS_INSIDE',
    [
      `- **${items.length} live UI patterns** (${cssCount} CSS/DOM + ${canvasItems.length} \`<canvas>\` islands) across Web, Mobile (iOS & Android), and Desktop (macOS & Windows), each with timing specs, accessibility notes, Do/Avoid rules, and code snippets.`,
      `- **${dictionary.length} interactive UI/UX dictionary terms** translating vague prompts (like *"make it pop"*) into precise visual Bad/Good toggles and copy-ready agent specs.`,
      `- **${sounds.length} procedural Web Audio UI sounds** — micro-clicks, pops, ticks, chimes, and audio anti-patterns synthesized live in the browser with haptic pairing guidance.`,
      `- **${styleKits.length} brand style kits** with distinct visual scenes and OKLCH palette ladders, **${fontPairings.length} font pairings** (including 4 Apple SF / SwiftUI pairings), and **${layoutBlueprints.length} layout blueprints**.`,
      `- **${foundations.length} Guidelines & HIG chapters** covering Apple HIG & Liquid Glass, Material Design 3 Expressive, Microsoft Fluent 2, Vercel Web Interface Guidelines, Emil Kowalski's motion laws, OKLCH dark-mode luminance ladders, typography math, WCAG 2.2 AA, Gestalt principles, and the production CSS baseline.`,
      `- **${prompts.length} self-contained frontend & design prompts** that copy cleanly with zero broken local file paths (ASD-STE100 plain technical English, DESIGN.md brief gate, 3-step unslop workflow, modern CSS audit, and HIG/WCAG/Vercel reviews).`,
      `- **${websites.length} curated exemplar websites** with structured craft tear-downs, clickable notable pattern tags, and original style prompts.`,
      `- **${ecosystem.length} ecosystem resources** covering copy-paste component libraries, agent skills, motion guides, platform HIGs, and inspiration archives.`,
    ].join('\n'),
  );

  syncMarkedBlock(
    'AGENTS.md',
    'CANVAS_ISLANDS',
    `2. **Targeted \`<canvas>\` islands (${canvasItems.length} demos):** Only for pixel/particle/mesh/curve effects DOM handles poorly (${canvasItems.map((i) => `\`${i.id}\``).join(', ')}).`,
  );

  syncMarkedBlock(
    'AGENTS.md',
    'VERIFY_TOTALS',
    `- \`npm run verify:catalog\` — verifies 1-to-1 match for all ${items.length} patterns, ${dictionary.length} dictionary terms, ${sounds.length} sounds, ${styleKits.length} style kits, ${fontPairings.length} fonts, ${layoutBlueprints.length} blueprints, ${foundations.length} guidelines, ${prompts.length} self-contained prompts, ${websites.length} websites, and ${ecosystem.length} ecosystem resources.`,
  );

  syncMarkedBlock('index.html', 'ROOT_FALLBACK', rootFallbackHtml);

  // Also keep index.html meta/OG/Twitter/JSON-LD descriptions synced
  const indexPath = path.join(rootDir, 'index.html');
  let indexSrc = fs.readFileSync(indexPath, 'utf8');
  const fullSummaryDesc = `ui.md (uimd.dev), curated by Marcus — ${items.length} interactive UI patterns, ${dictionary.length} UI/UX dictionary terms, ${sounds.length} procedural Web Audio UI sounds, ${styleKits.length} brand style kits, ${fontPairings.length} font pairings, ${layoutBlueprints.length} layout blueprints, ${foundations.length} Guidelines & HIG chapters, ${prompts.length} self-contained prompts, ${websites.length} exemplar websites, and ${ecosystem.length} ecosystem tools.`;
  const ogSummaryDesc = `${items.length} live UI patterns, ${dictionary.length} UI/UX dictionary terms, ${sounds.length} Web Audio sound recipes, ${styleKits.length} brand style kits, ${fontPairings.length} font pairings, ${foundations.length} HIG chapters, ${prompts.length} self-contained prompts, ${websites.length} exemplar websites, and live search/pack/token APIs.`;
  const twSummaryDesc = `${items.length} live UI patterns, ${sounds.length} UI sound recipes, ${styleKits.length} style kits, ${fontPairings.length} font pairings, ${foundations.length} HIG chapters, ${prompts.length} self-contained prompts, and ${websites.length} exemplar websites.`;
  const datasetDesc = `Machine-readable catalog of ${items.length} cross-platform UI patterns, ${dictionary.length} UI/UX dictionary terms, ${sounds.length} procedural Web Audio UI sounds, ${styleKits.length} brand style kits, ${fontPairings.length} font pairings, ${layoutBlueprints.length} layout blueprints, ${foundations.length} Guidelines & HIG chapters, ${prompts.length} self-contained AI coding agent prompts, ${websites.length} exemplar websites, and ${ecosystem.length} ecosystem resources.`;
  indexSrc = indexSrc
    .replace(/("softwareVersion":\s*")[^"]*(")/, `$1${APP_VERSION}$2`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/i, `$1${escapeAttr(fullSummaryDesc)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/i, `$1${escapeAttr(ogSummaryDesc)}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/i, `$1${escapeAttr(twSummaryDesc)}$2`)
    .replace(/("description":\s*")Machine-readable catalog of [^"]*(")/, `$1${datasetDesc}$2`);
  writeRoot('index.html', indexSrc);
}
