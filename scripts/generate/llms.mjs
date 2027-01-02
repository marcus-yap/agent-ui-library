import { loadTs } from '../_loadTs.mjs';
import { SITE_URL, REPO_URL } from './config.mjs';
import {
  items,
  categories,
  foundations,
  prompts,
  ecosystem,
  dictionary,
  websites,
  industries,
  industryLooks,
  industryPrompt,
  sounds,
  styleKits,
  layoutBlueprints,
  fontPairings,
  SKILLS,
} from './data.mjs';

const { fence } = await loadTs('src/utils/fence.ts');

/** The Markdown file that the build writes next to each entry page. */
const pageUrl = (folder, id) => `${SITE_URL}/${folder}/${id}.md`;

// llms.txt (llmstxt.org compliant compact cross-agent index)
const llmsLines = [
  '# ui.md',
  '',
  '> Cross-platform UI craft, Web Audio sound recipes, brand style kits, font pairings, Foundations & HIGs (Apple HIG & Liquid Glass, Material 3 Expressive, Fluent 2, WCAG 2.2 AA, OKLCH, Gestalt), a UI/UX dictionary, self-contained AI coding agent prompts, industry website templates, curated exemplar websites, and anti-slop reference — curated by Marcus.',
  '',
  `- Live Showcase: ${SITE_URL}/`,
  `- Repository: ${REPO_URL}`,
  `- Curated by: Marcus Yap · MIT License`,
  `- Totals: ${items.length} patterns | ${dictionary.length} dictionary terms | ${sounds.length} UI sounds | ${styleKits.length} style kits | ${fontPairings.length} font pairings | ${layoutBlueprints.length} blueprints | ${foundations.length} guidelines | ${prompts.length} prompts | ${websites.length} websites | ${industries.length} industry templates | ${ecosystem.length} ecosystem resources`,
  '',
  '## How Coding Agents Should Use This Site',
  '',
  `1. Start with this compact index (\`${SITE_URL}/llms.txt\`), OpenAPI spec (\`${SITE_URL}/openapi.json\`), or send \`Accept: text/markdown\` to \`${SITE_URL}/\`.`,
  `2. Use \`${SITE_URL}/api/v1/search?q=<topic>&format=md\` to fetch only the patterns, dictionary terms, HIG rules, prompts, templates, or reference sites needed.`,
  `3. Use \`${SITE_URL}/api/v1/pack?ids=<id1,id2>\` to bundle selected IDs into one self-contained Markdown brief. Add \`export=design|claude|agents|cursorrules|tokens\` to get a project file, and \`look=<look>\` to choose the look of an industry template.`,
  `4. Use \`${SITE_URL}/api/v1/tokens?preset=apple-hig|dark-ladder|motion|all&format=css|tailwind|json\` for starter tokens.`,
  '5. Each pattern, dictionary term, guideline, and industry template below links to its own Markdown page. Open one to read the full entry.',
  '6. Fetch `/catalog.json`, `/dictionary.json`, `/foundations.json`, `/prompts.json`, `/industries.json`, `/websites.json`, `/sounds.json`, `/styles.json`, or `/ecosystem.json` for full structured records.',
  '7. Versioned `/api/v1/*` paths are canonical (optional `X-API-Version: v1` or `2026-01-01`); unversioned `/api/*` paths remain live aliases. See `/developers#versioning` for rate-limit headers (`RateLimit-Policy`, `RateLimit`, `Retry-After`) and the 180-day `Deprecation`/`Sunset` policy.',
  '',
  '## Developer Portal, OpenAPI & CLI',
  '',
  `- [ui.md API & Developer Portal](${SITE_URL}/developers): API documentation, auth model, quickstarts (curl, TypeScript, Python, CLI, LLM function calling), error schema, and live interactive API sandbox.`,
  `- [ui.md CLI (\`uimd\`)](${SITE_URL}/cli): Zero-dependency Node.js CLI (\`npx uimd-dev\` or \`npm install -g uimd-dev\`) for terminal and coding-agent workflows.`,
  `- [OpenAPI 3.1.0 Specification](${SITE_URL}/openapi.json): Machine-readable API spec with unique \`operationId\`s, typed parameters, response schemas, and RFC 9457 error definitions.`,
  `- [RFC 9727 API Catalog](${SITE_URL}/.well-known/api-catalog): Linkset JSON linking \`service-desc\`, \`service-doc\`, and \`status\`.`,
  `- [GitHub Profile](https://github.com/marcus-yap): Maintainer profile and open-source repositories.`,
  '',
  '## Site Information',
  '',
  `- [About ui.md](${SITE_URL}/about): Purpose, craft methodology, MIT maintenance, and catalog totals.`,
  `- [Contact](${SITE_URL}/contact): GitHub Issues, private security reports, and content removal requests.`,
  `- [Accessibility](${SITE_URL}/accessibility): What the site supports, how it is tested, known limits, and every accessibility guideline, pattern, and prompt.`,
  `- [Privacy Policy](${SITE_URL}/privacy): No accounts and no cookies, cookieless page-view counts, what stays in your browser, and how the preview proxy works.`,
  '',
  '## Live Vercel API Endpoints (Canonical `/api/v1/*`)',
  '',
  'Unversioned `/api/*` paths remain active as backward-compatible aliases to `v1`.',
  '',
  `- [Health API](${SITE_URL}/api/v1/health): Service status, API version, rate limits, and live catalog counts.`,
  `- [Search API](${SITE_URL}/api/v1/search?q=glass&format=md): Filter patterns, dictionary terms, sounds, style kits, fonts, foundations, prompts, websites, industry templates, and ecosystem resources (\`q\`, \`type\`, \`platform\`, \`render\`, \`format=json|md\`, \`limit\`).`,
  `- [Prompt Pack API](${SITE_URL}/api/v1/pack?ids=liquid-glass-control-layer,overshoot-toggle): Bundle up to 40 IDs into one shareable Markdown or JSON spec, or a project file (\`export\`, \`look\`, \`brief\`, \`platform\`, \`mode\`, \`accent\`).`,
  `- [Starter Token API](${SITE_URL}/api/v1/tokens?preset=apple-hig&format=css): Download Apple HIG, dark-mode ladder, motion curve, or combined tokens (\`css\`, \`tailwind\`, \`json\`, \`download=1\`).`,
  `- [Website Preview API](${SITE_URL}/api/v1/preview?id=linear): Allowlisted OG preview image proxy with palette-matched SVG fallback.`,
  `- [Markdown Index API](${SITE_URL}/api/v1/md): Serves \`llms.txt\` with \`Content-Type: text/markdown\`.`,
  `- [OpenGraph Image](${SITE_URL}/api/v1/og): Dynamic 1200×630 showcase social card.`,
  '',
  '## Machine-Readable Endpoints',
  '',
  `- [LLMs Index](${SITE_URL}/llms.txt): Compact Markdown index following llmstxt.org.`,
  `- [Full LLM Reference](${SITE_URL}/llms-full.txt): Single-file verbose reference with full rules, prompts, templates, websites, and CSS snippets.`,
  `- [Pattern Catalog JSON](${SITE_URL}/catalog.json): ${items.length} cross-platform UI patterns with specs, Do/Avoid rules, and code snippets.`,
  `- [UI/UX Dictionary JSON](${SITE_URL}/dictionary.json): ${dictionary.length} interactive UI/UX dictionary terms mapping vague prompts to precise agent specs.`,
  `- [Foundations & HIG JSON](${SITE_URL}/foundations.json): ${foundations.length} design system and accessibility foundation chapters.`,
  `- [Prompt Library JSON](${SITE_URL}/prompts.json): ${prompts.length} self-contained copy-ready AI coding agent prompts.`,
  `- [Curated Websites JSON](${SITE_URL}/websites.json): ${websites.length} exemplar production websites with style prompts and notable pattern IDs.`,
  `- [Industry Templates JSON](${SITE_URL}/industries.json): ${industries.length} website templates for kinds of business, with colors, fonts, voice, sample copy, page sections, and a prompt.`,
  `- [UI Sounds JSON](${SITE_URL}/sounds.json): ${sounds.length} procedural Web Audio UI sound specs with envelopes, frequencies, and haptic pairings.`,
  `- [Styles & Blueprints JSON](${SITE_URL}/styles.json): ${styleKits.length} brand aesthetic kits, ${fontPairings.length} font pairings, and ${layoutBlueprints.length} responsive page layout blueprints.`,
  `- [Ecosystem Directory JSON](${SITE_URL}/ecosystem.json): ${ecosystem.length} curated UI libraries, agent skills, motion guides, and HIG references.`,
  `- [Agent Routing Guide](${SITE_URL}/AGENTS.md): Quick task routing table and repo defaults.`,
  `- [Claude Guide](${SITE_URL}/CLAUDE.md): The same guide, at the path Claude Code looks for.`,
  `- [Ecosystem Guide](${SITE_URL}/ECOSYSTEM.md): Markdown overview of companion libraries and archives.`,
  `- [Agent Skills Manifest](${SITE_URL}/.well-known/agent-skills/index.json): Machine-readable skills discovery manifest.`,
  '',
  '## Agent Skills',
  '',
  `Install all of them in a project: \`npx skills add ${REPO_URL.replace('https://github.com/', '')}\``,
  '',
  ...SKILLS.map((s) => `- [${s.name}](${SITE_URL}/${s.path}): ${s.description}`),
  '',
  `## Design Foundations & HIGs (${foundations.length})`,
  '',
  ...foundations.map((f) => `- [${f.title}](${pageUrl('hig', f.id)}) (\`${f.id}\`, ${f.platforms.join('/')}): ${f.summary}`),
  '',
];

for (const cat of categories) {
  const catItems = items.filter((i) => i.category === cat.id);
  llmsLines.push(`## ${cat.title} (${catItems.length})`);
  llmsLines.push('');
  for (const item of catItems) {
    llmsLines.push(`- [${item.title}](${pageUrl('patterns', item.id)}) (\`${item.id}\`, ${item.platforms.join('/')}, ${item.renderMode}): ${item.summary}`);
  }
  llmsLines.push('');
}

llmsLines.push(`## UI/UX Dictionary (${dictionary.length})`);
llmsLines.push('');
for (const d of dictionary) {
  llmsLines.push(`- [${d.term}](${pageUrl('dictionary', d.id)}) (\`${d.id}\`, replaces "${d.vaguePrompt}"): ${d.shortDef}`);
}
llmsLines.push('');
llmsLines.push(`## Prompt Library (${prompts.length})`);
llmsLines.push('');
for (const p of prompts) {
  llmsLines.push(`- **${p.title}** (\`${p.id}\`): ${p.summary}`);
}
llmsLines.push('');
llmsLines.push(`## Curated Exemplar Websites (${websites.length})`);
llmsLines.push('');
for (const w of websites) {
  llmsLines.push(`- [${w.name}](${w.url}) (\`${w.id}\`): ${w.summary}`);
}
llmsLines.push('');
llmsLines.push(`## Industry Templates (${industries.length})`);
llmsLines.push('');
llmsLines.push(`Each one comes in three to six of these ${industryLooks.length} looks. Add \`look=\` to \`/api/v1/pack\`: ${industryLooks.map((look) => `\`${look.id}\``).join(', ')}.`, '');
for (const item of industries) {
  llmsLines.push(`- [${item.name}](${pageUrl('industries', item.id)}) (\`${item.id}\`): ${item.summary} Looks: ${item.styles.map((style) => style.id).join(', ')}.`);
}
llmsLines.push('');
llmsLines.push(`## UI Sound Engineering (${sounds.length})`);
llmsLines.push('');
for (const s of sounds) {
  llmsLines.push(`- **${s.title}** (\`${s.id}\`, ${s.timingSpec}): ${s.summary}`);
}
llmsLines.push('');
llmsLines.push(`## Brand Style Kits (${styleKits.length})`);
llmsLines.push('');
for (const st of styleKits) {
  llmsLines.push(`- **${st.name}** (\`${st.id}\`, ${st.vibe}): ${st.summary}`);
}
llmsLines.push('');
llmsLines.push(`## Font Pairings (${fontPairings.length})`);
llmsLines.push('');
for (const fn of fontPairings) {
  llmsLines.push(`- **${fn.name}** (\`${fn.id}\`, ${fn.category}): ${fn.displayFont} + ${fn.bodyFont}`);
}
llmsLines.push('');
llmsLines.push(`## Layout Blueprints (${layoutBlueprints.length})`);
llmsLines.push('');
for (const bp of layoutBlueprints) {
  llmsLines.push(`- **${bp.name}** (\`${bp.id}\`): ${bp.summary}`);
}
llmsLines.push('');
export const llmsTxt = llmsLines.join('\n');

// llms-full.txt (complete verbose reference)
const fullLines = [
  '# ui.md — Full Verbose Reference',
  '',
  `Live showcase: ${SITE_URL}/ | Curated by Marcus Yap | Repository: ${REPO_URL}`,
  `API Portal: ${SITE_URL}/developers | CLI: ${SITE_URL}/cli | OpenAPI 3.1: ${SITE_URL}/openapi.json | API Catalog: ${SITE_URL}/.well-known/api-catalog`,
  `Total patterns: ${items.length} | Dictionary terms: ${dictionary.length} | Sounds: ${sounds.length} | Style kits: ${styleKits.length} | Fonts: ${fontPairings.length} | Blueprints: ${layoutBlueprints.length} | Foundation chapters: ${foundations.length} | Prompts: ${prompts.length} | Websites: ${websites.length} | Industry templates: ${industries.length} | Ecosystem resources: ${ecosystem.length}`,
  'All descriptions follow ASD-STE100 Simplified Technical English.',
  '',
  '## Design Foundations & Platform HIGs',
  '',
];

for (const f of foundations) {
  fullLines.push(`### ${f.title} (\`${f.id}\`)`);
  fullLines.push(`- Authority: ${f.authority} | Platforms: ${f.platforms.join(', ')}`);
  fullLines.push(`- Summary: ${f.summary}`);
  fullLines.push(`- Metrics: ${f.metrics.map((m) => `${m.label}: ${m.value}`).join(' | ')}`);
  fullLines.push(`- Pitfalls: ${f.pitfalls.join(' ')}`);
  fullLines.push(fence(f.agentRules, 'markdown'), '');
}

for (const cat of categories) {
  const catItems = items.filter((i) => i.category === cat.id);
  fullLines.push(`## ${cat.title}`, '');
  for (const item of catItems) {
    fullLines.push(`### ${item.title} (\`${item.id}\`)`);
    fullLines.push(`- Platforms: ${item.platforms.join(', ')} | Use cases: ${item.useCases.join(', ')} | Render: ${item.renderMode} | Spec: ${item.timingSpec}`);
    fullLines.push(`- Summary: ${item.summary}`);
    fullLines.push(`- Use when: ${item.whenToUse}`);
    fullLines.push(`- Why it works: ${item.whyItWorks}`);
    if (item.realWorldExamples.length) fullLines.push(`- Seen in: ${item.realWorldExamples.join(', ')}`);
    fullLines.push(`- Cross-platform implementation: ${item.implementationGuide}`);
    fullLines.push(`- Accessibility: ${item.accessibilityNotes}`);
    fullLines.push(`- Quick prompt: ${item.prompt}`);
    fullLines.push(`- Do: ${item.dos.join(' ')}`);
    fullLines.push(`- Avoid: ${item.donts.join(' ')}`);
    fullLines.push(fence(item.codeSnippet, 'css'));
    if (item.swiftUiSnippet) {
      fullLines.push(fence(item.swiftUiSnippet, 'swift'));
    }
    fullLines.push('');
  }
}

fullLines.push('## UI/UX Dictionary', '');
for (const d of dictionary) {
  fullLines.push(`### ${d.term} (\`${d.id}\`)`);
  fullLines.push(`- Replaces vague prompt: "${d.vaguePrompt}" | Category: ${d.category}`);
  fullLines.push(`- Summary: ${d.shortDef}`);
  fullLines.push(`- Avoid: ${d.badLabel} | Use: ${d.goodLabel}`);
  fullLines.push(fence(d.prompt, 'text'), '');
}

fullLines.push('## AI Coding Agent Prompt Library', '');
for (const p of prompts) {
  fullLines.push(`### ${p.title} (\`${p.id}\`)`);
  fullLines.push(`- Category: ${p.category} | When to use: ${p.whenToUse}`);
  fullLines.push(`- Summary: ${p.summary}`);
  fullLines.push(`- Why it works: ${p.whyItWorks}`);
  if (p.caseStudy) fullLines.push(`- Case study: ${p.caseStudy}`);
  if (p.pitfalls?.length) fullLines.push(`- Pitfalls: ${p.pitfalls.join(' ')}`);
  fullLines.push(fence(p.prompt, 'text'), '');
}

fullLines.push('## Industry Templates', '');
for (const item of industries) {
  fullLines.push(`### ${item.name} (\`${item.id}\`)`, `- Summary: ${item.summary}`, `- Looks: ${item.styles.map((style) => style.id).join(', ')}`, fence(industryPrompt(item), 'text'), '');
}

fullLines.push('## Curated Exemplar Websites', '');
for (const w of websites) {
  fullLines.push(`### ${w.name} (\`${w.id}\` · ${w.domain})`);
  fullLines.push(`- Category: ${w.category} | URL: ${w.url}`);
  fullLines.push(`- Summary: ${w.summary}`);
  if (w.breakdown) {
    fullLines.push(`- Typography: ${w.breakdown.typography}`);
    fullLines.push(`- Surfaces: ${w.breakdown.surfaces}`);
    fullLines.push(`- Signature detail: ${w.breakdown.signatureDetail}`);
    fullLines.push(`- Avoid copying: ${w.breakdown.avoidCopying}`);
  }
  fullLines.push(`- What to study: ${w.whatToStudy.join(' ')}`);
  fullLines.push(`- Notable patterns: ${w.notablePatterns.join(', ')}`);
  fullLines.push(fence(w.stylePrompt, 'text'), '');
}

fullLines.push('## UI Sound Engineering (Procedural Web Audio)', '');
for (const s of sounds) {
  fullLines.push(`### ${s.title} (\`${s.id}\`)`);
  fullLines.push(`- Spec: ${s.timingSpec} | ${s.frequencySpec} | Haptics: ${s.hapticPairing}`);
  fullLines.push(`- Summary: ${s.summary}`);
  fullLines.push(fence(s.prompt, 'text'), '');
}

fullLines.push('## Brand Style Kits & Layout Blueprints', '');
for (const st of styleKits) {
  fullLines.push(`### ${st.name} (\`${st.id}\` · ${st.vibe})`);
  fullLines.push(`- Fonts: ${st.fontPair} | Radii: ${st.radiusSpec} | Motion: ${st.motionSpec}`);
  fullLines.push(fence(st.designMdPrompt, 'text'), '');
}

for (const bp of layoutBlueprints) {
  fullLines.push(`### ${bp.name} (\`${bp.id}\`)`);
  fullLines.push(`- Summary: ${bp.summary}`);
  fullLines.push(fence(bp.prompt, 'text'));
  fullLines.push(fence(bp.tailwindSnippet, 'html'), '');
}

fullLines.push('## Font Pairings (Web + Apple SF / SwiftUI)', '');
for (const fn of fontPairings) {
  fullLines.push(`### ${fn.name} (\`${fn.id}\`)`);
  fullLines.push(`- Display: ${fn.displayFont} | Body: ${fn.bodyFont} | Tracking: ${fn.trackingSpec}`);
  fullLines.push(fence(fn.prompt, 'text'), '');
}

fullLines.push('## Ecosystem & Inspiration Directory', '');
for (const r of ecosystem) {
  fullLines.push(`- **${r.name}** (${r.category}, ${r.platforms.join('/')}, ${r.pricing}): ${r.summary} Best for: ${r.bestFor} Agent usage: ${r.agentUsage} Ref: ${r.url}`);
}
fullLines.push('');
export const llmsFullTxt = fullLines.join('\n');
