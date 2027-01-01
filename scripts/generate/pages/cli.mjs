import { SITE_URL, REPO_URL } from '../config.mjs';
import { prompts, websites, sounds } from '../data.mjs';
import { renderTrustPage, orgSchema } from './layout.mjs';
import { devExtraStyles } from './developers.mjs';

// /cli (Official CLI Documentation)
export const cliHtml = renderTrustPage({
  slug: 'cli',
  title: 'CLI',
  fullTitle: 'ui.md CLI (uimd) — Official Command-Line Tool',
  description: 'Official zero-dependency Node.js CLI for ui.md (uimd.dev). Search UI patterns, bundle DESIGN.md/CLAUDE.md/AGENTS.md prompt packs, export tokens, and inspect OpenAPI from your terminal.',
  heading: 'ui.md CLI',
  lead: 'A zero-dependency Node.js 18+ command-line tool (<code>uimd</code>) for querying patterns, generating self-contained agent specs, and exporting design tokens directly from your terminal or CI pipeline.',
  maxWidth: 820,
  extraStyles: devExtraStyles,
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'ui.md CLI',
        alternateName: 'uimd',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'macOS, Linux, Windows',
        softwareRequirements: 'Node.js 18+',
        url: `${SITE_URL}/cli`,
        codeRepository: REPO_URL,
        license: 'https://opensource.org/licenses/MIT',
        author: orgSchema,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
    ],
  },
  sections: `      <section>
        <h2>Install and run immediately</h2>
        <p>The CLI ships in the official npm package <code>uimd-dev</code> and GitHub repository at <code>packages/cli</code> with zero runtime dependencies. Run it directly via <code>npx</code> or install globally to use the <code>uimd</code> command:</p>
        <pre tabindex="0"><code>npx uimd-dev --help
npm install -g uimd-dev
uimd health --json
uimd search "apple hig" --limit 5 --json</code></pre>
        <p>Or run straight from GitHub without npm:</p>
        <pre tabindex="0"><code>npx github:marcus-yap/agent-ui-library search "sf pro" --limit 3 --json</code></pre>
      </section>
      <section>
        <h2>Commands and flags</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Command</th><th>Description</th><th>Key Flags</th></tr>
            </thead>
            <tbody>
              <tr><td><code>health</code></td><td>Check API availability and live collection totals</td><td><code>--json</code></td></tr>
              <tr><td><code>search [query]</code></td><td>Search patterns, sounds, styles, fonts, HIGs, prompts, websites, and tools</td><td><code>--type</code>, <code>--platform</code>, <code>--render</code>, <code>--limit</code>, <code>--format</code>, <code>--json</code></td></tr>
              <tr><td><code>pack &lt;ids&gt;</code></td><td>Bundle up to 40 comma-separated IDs into one spec file</td><td><code>--export</code>, <code>--name</code>, <code>--platform</code>, <code>--mode</code>, <code>--accent</code>, <code>--format</code>, <code>--json</code></td></tr>
              <tr><td><code>tokens [preset]</code></td><td>Export <code>apple-hig</code>, <code>dark-ladder</code>, <code>motion</code>, or <code>all</code> tokens</td><td><code>--format css|tailwind|json</code>, <code>--json</code></td></tr>
              <tr><td><code>openapi</code></td><td>Print the live OpenAPI 3.1.0 specification</td><td><code>--base-url</code></td></tr>
            </tbody>
          </table>
        </div>
        <p>Global flags: <code>--base-url &lt;url&gt;</code> (or env var <code>UIMD_URL</code> / <code>AGENT_UI_LIBRARY_URL</code>), <code>--help</code> / <code>-h</code>, <code>--version</code> / <code>-v</code>.</p>
      </section>
      <section>
        <h2>Agent and scripting workflows</h2>
        <p>Generate a self-contained <code>AGENTS.md</code> or <code>DESIGN.md</code> straight into your repository:</p>
        <pre tabindex="0"><code>npx uimd-dev pack liquid-glass-control-layer,overshoot-toggle --export agents --name "My App" &gt; AGENTS.md
npx uimd-dev tokens all --format tailwind &gt; src/tokens.css</code></pre>
        <p>Pipe structured JSON into <code>jq</code> or coding-agent scripts:</p>
        <pre tabindex="0"><code>npx uimd-dev search "micro-click" --type sound --json | jq '.results[0].id'</code></pre>
      </section>
      <section>
        <h2>Exit codes and structured errors</h2>
        <ul>
          <li><code>0</code> — Request succeeded and output was written to <code>stdout</code>.</li>
          <li><code>1</code> — API or network error. When <code>--json</code> is set, the raw RFC 9457 <code>application/problem+json</code> payload is written to <code>stderr</code>.</li>
          <li><code>2</code> — Invalid subcommand or missing required positional argument.</li>
        </ul>
        <p>Return to the <a href="/developers">Developer Portal</a>, inspect <a href="/openapi.json">/openapi.json</a>, or browse the <a href="${REPO_URL}" target="_blank" rel="noreferrer">GitHub repository</a>.</p>
      </section>`,
});
