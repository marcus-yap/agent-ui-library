import { SITE_URL } from '../config.mjs';
import {
  items,
  foundations,
  prompts,
  ecosystem,
  dictionary,
  websites,
  sounds,
  styleKits,
  fontPairings,
} from '../data.mjs';
import { renderTrustPage, orgSchema } from './layout.mjs';

// /developers (Developer Portal with OpenAPI, Quickstarts, Error Reference & Live Sandbox)
export const devExtraStyles = `
      pre {
        margin: 10px 0 16px;
        padding: 14px 16px;
        border-radius: 12px;
        background: var(--surface-subtle);
        border: 1px solid var(--ring);
        overflow-x: auto;
        font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 12.5px;
        line-height: 1.5;
        color: var(--ink);
      }
      pre code { padding: 0; background: transparent; font-size: inherit; }
      table { width: 100%; border-collapse: collapse; margin: 12px 0 16px; font-size: 13.5px; }
      th, td { text-align: left; padding: 9px 10px; border-bottom: 1px solid var(--ring); vertical-align: top; }
      th { font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--ink-subtle); }
      td { color: var(--ink-muted); }
      .spec-grid {
        margin-top: 24px;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 10px;
      }
      .spec-card {
        display: block;
        padding: 14px 16px;
        border-radius: 14px;
        background: var(--surface-subtle);
        border: 1px solid var(--ring);
        color: var(--ink);
      }
      .spec-card:hover { text-decoration: none; border-color: var(--accent); }
      .spec-kicker { font-size: 11px; color: var(--ink-subtle); }
      .spec-title { font-size: 14px; font-weight: 600; margin-top: 2px; color: var(--accent-text); }
      .sandbox {
        padding: 18px;
        border-radius: 16px;
        background: var(--surface-subtle);
        border: 1px solid var(--ring);
      }
      .sandbox-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 10px;
      }
      .sandbox select, .sandbox input {
        height: 36px;
        padding: 0 10px;
        border-radius: 8px;
        border: 1px solid var(--ring);
        background: var(--bg);
        color: var(--ink);
        font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 12.5px;
      }
      .sandbox input { flex: 1 1 260px; min-width: 180px; }
      .sandbox button {
        height: 36px;
        padding: 0 16px;
        border-radius: 8px;
        border: 0;
        background: var(--accent);
        color: var(--on-accent);
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
      }
      .sandbox button:hover { opacity: 0.92; }
      .sandbox-meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
        font-size: 12px;
        color: var(--ink-subtle);
        margin-bottom: 8px;
        font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
      }
      .status-pill {
        display: inline-block;
        padding: 2px 8px;
        border-radius: 999px;
        font-weight: 600;
        background: rgba(0, 113, 227, 0.12);
        color: var(--accent-text);
      }
      .status-pill.ok { background: rgba(22, 163, 74, 0.14); color: var(--ok); }
      .status-pill.err { background: rgba(220, 38, 38, 0.14); color: var(--err); }
      .sandbox pre { margin: 0; max-height: 340px; background: var(--bg); }
      .err-list dt { font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; font-weight: 600; color: var(--ink); margin-top: 12px; }
      .err-list dd { margin: 2px 0 0; font-size: 14px; color: var(--ink-muted); }
      .table-wrap { overflow-x: auto; }`;

export const developersHtml = renderTrustPage({
  slug: 'developers',
  title: 'API Docs & Developer Portal',
  fullTitle: 'ui.md API Docs & Developer Portal',
  description: 'Official ui.md API docs, OpenAPI 3.1.0 spec, RFC 9727 api-catalog, URL/header versioning (/api/v1/*), IETF RateLimit headers, deprecation/sunset policy, quickstarts, RFC 9457 errors, and live API sandbox.',
  heading: 'ui.md API Documentation &amp; Developer Portal',
  lead: 'Public, zero-auth, versioned REST API (/api/v1/*) and tooling for searching UI craft patterns, bundling prompt packs, exporting Apple HIG &amp; motion tokens, and integrating ui.md into AI coding agents.',
  maxWidth: 880,
  extraStyles: devExtraStyles,
  extraScripts: '    <script src="/developers-sandbox.js" defer></script>',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebAPI',
        name: 'ui.md API',
        url: `${SITE_URL}/api`,
        documentation: `${SITE_URL}/developers`,
        description: 'Public read-only REST API with OpenAPI 3.1.0 specification, RFC 9727 API catalog, RFC 9457 JSON errors, and official uimd CLI.',
        provider: orgSchema,
      },
      {
        '@type': 'TechArticle',
        headline: 'ui.md API Documentation & Developer Portal',
        url: `${SITE_URL}/developers`,
        author: orgSchema,
        publisher: orgSchema,
      },
    ],
  },
  sections: `      <div class="spec-grid" aria-label="Developer resources">
        <a class="spec-card" href="/openapi.json"><div class="spec-kicker">OpenAPI 3.1.0</div><div class="spec-title">/openapi.json</div></a>
        <a class="spec-card" href="/.well-known/api-catalog"><div class="spec-kicker">RFC 9727 Linkset</div><div class="spec-title">/.well-known/api-catalog</div></a>
        <a class="spec-card" href="/api/v1/health"><div class="spec-kicker">Health &amp; Totals</div><div class="spec-title">/api/v1/health</div></a>
        <a class="spec-card" href="/cli"><div class="spec-kicker">Official Tool</div><div class="spec-title">uimd CLI</div></a>
        <a class="spec-card" href="/llms.txt"><div class="spec-kicker">LLM Index</div><div class="spec-title">/llms.txt</div></a>
        <a class="spec-card" href="https://github.com/marcus-yap" target="_blank" rel="noreferrer"><div class="spec-kicker">GitHub Org</div><div class="spec-title">github.com/marcus-yap</div></a>
      </div>
      <section id="auth">
        <h2>API keys and authentication</h2>
        <p>ui.md requires <strong>no API key, no OAuth token, and no account</strong>. Every endpoint is public, read-only (<code>GET</code>, <code>HEAD</code>, <code>OPTIONS</code>), CORS-enabled (<code>Access-Control-Allow-Origin: *</code>), and cached at the Vercel edge.</p>
        <ul>
          <li><strong>Rate limit:</strong> <code>120</code> requests per <code>60s</code> per IP (see <a href="#versioning">Versioning &amp; rate limits</a> below).</li>
          <li><strong>Content negotiation:</strong> Request <code>Accept: application/json</code> for typed JSON or <code>Accept: text/markdown</code> for compact Markdown responses.</li>
          <li><strong>Function calling:</strong> All 15 operations in <a href="/openapi.json">/openapi.json</a> expose unique snake_case <code>operationId</code>s and explicit typed parameter schemas compatible with OpenAI, Gemini, and Anthropic tool calling.</li>
        </ul>
      </section>
      <section id="versioning">
        <h2>Versioning, rate limits, and deprecation policy</h2>
        <p>Canonical endpoints are versioned in the URL path under <code>/api/v1/*</code>. Existing unversioned <code>/api/*</code> paths remain live as backward-compatible aliases pointing to <code>v1</code>.</p>
        <ul>
          <li><strong>Version header:</strong> Clients may pass optional <code>X-API-Version: v1</code> or <code>X-API-Version: 2026-01-01</code>. Unsupported values return RFC 9457 <code>400 invalid_parameter</code>. Every API response returns <code>API-Version: 2026-01-01</code> and <code>X-API-Version: v1</code>.</li>
          <li><strong>Deprecation &amp; Sunset:</strong> Breaking changes ship only under a new path version (<code>/api/v2/*</code>). Any deprecated endpoint receives at least <strong>180 days</strong> notice via RFC 9745 <code>Deprecation</code>, RFC 8594 <code>Sunset</code>, and <code>Link; rel=&quot;sunset&quot;</code> headers plus an updated OpenAPI entry.</li>
          <li><strong>Rate-limit response headers:</strong> <code>proxy.ts</code> enforces live per-IP fixed-window counters (<code>120</code> req/<code>60s</code> per regional instance) and emits IETF <code>RateLimit-Policy: &quot;default&quot;;q=120;w=60</code>, dynamic <code>RateLimit: &quot;default&quot;;r=&lt;remaining&gt;;t=&lt;reset_seconds&gt;</code>, and classic <code>X-RateLimit-Limit</code>, <code>X-RateLimit-Remaining</code>, and <code>X-RateLimit-Reset</code> countdown headers. Exceeding quota returns HTTP <code>429</code> with <code>Retry-After</code> (seconds) and an RFC 9457 <code>rate_limit_exceeded</code> body.</li>
        </ul>
      </section>
      <section id="sandbox">
        <h2>Interactive API sandbox</h2>
        <p>Run live <code>GET</code> requests directly against this deployment, including structured RFC 9457 error examples.</p>
        <div class="sandbox">
          <div class="sandbox-controls">
            <select id="sandbox-preset" aria-label="Preset API request">
              <option value="/api/v1/health">Health Check (200 JSON)</option>
              <option value="/api/v1/search?q=apple+hig&amp;limit=3">Search: apple hig (200 JSON)</option>
              <option value="/api/v1/search?type=dictionary&amp;q=make+it+pop">Search Dictionary: make it pop (200 JSON)</option>
              <option value="/api/v1/search?q=click+sound&amp;limit=2&amp;format=md">Search: click sound (200 Markdown)</option>
              <option value="/api/v1/pack?ids=liquid-glass-control-layer,overshoot-toggle&amp;format=json">Prompt Pack (200 JSON)</option>
              <option value="/api/v1/tokens?preset=apple-hig&amp;format=json">Tokens: apple-hig (200 JSON)</option>
              <option value="/api/v1/search?type=invalid">Error: 400 Invalid Parameter</option>
              <option value="/api/v1/nonexistent">Error: 404 Unknown Endpoint</option>
            </select>
            <input id="sandbox-path" type="text" value="/api/v1/health" aria-label="API path and query" />
            <select id="sandbox-accept" aria-label="Accept header">
              <option value="application/json">Accept: application/json</option>
              <option value="text/markdown">Accept: text/markdown</option>
            </select>
            <button id="sandbox-run" type="button">Run Request</button>
          </div>
          <div class="sandbox-meta">
            <span id="sandbox-status" class="status-pill">Ready</span>
            <span id="sandbox-ct"></span>
            <span id="sandbox-time"></span>
          </div>
          <pre tabindex="0"><code id="sandbox-output">Click Run Request to call the live API.</code></pre>
        </div>
      </section>
      <section id="quickstart">
        <h2>Quickstart guides</h2>
        <p><strong>curl</strong></p>
        <pre tabindex="0"><code>curl -sS "${SITE_URL}/api/v1/search?q=liquid+glass&amp;limit=3"</code></pre>
        <p><strong>TypeScript / Node.js 18+</strong></p>
        <pre tabindex="0"><code>const res = await fetch('${SITE_URL}/api/v1/search?q=apple+hig&amp;limit=3', {
  headers: { 'X-API-Version': '2026-01-01' },
});
const data = await res.json();
console.log(data.results.map((r) =&gt; r.id));</code></pre>
        <p><strong>Python</strong></p>
        <pre tabindex="0"><code>import json, urllib.request
with urllib.request.urlopen('${SITE_URL}/api/v1/tokens?preset=apple-hig&amp;format=json') as resp:
    tokens = json.loads(resp.read().decode())
print(tokens['tokens']['light']['--accent'])</code></pre>
        <p><strong>Official CLI</strong> (see <a href="/cli">/cli</a> for full options)</p>
        <pre tabindex="0"><code>npx uimd-dev search "sf pro" --limit 3 --json
npx uimd-dev pack liquid-glass-control-layer,overshoot-toggle --export design</code></pre>
      </section>
      <section id="endpoints">
        <h2>API endpoints reference</h2>
        <p>Canonical paths live under <code>/api/v1/*</code>; unversioned <code>/api/*</code> aliases remain supported for backward compatibility.</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Method &amp; Path</th><th>operationId</th><th>Key Parameters</th><th>Responses</th></tr>
            </thead>
            <tbody>
              <tr><td><code>GET /api/v1/health</code></td><td><code>get_api_health</code></td><td>Optional <code>X-API-Version</code></td><td><code>200</code> JSON health &amp; counts</td></tr>
              <tr><td><code>GET /api/v1/search</code></td><td><code>search_ui_library</code></td><td><code>q</code> (max 120 chars), <code>type</code> (incl. <code>dictionary</code>), <code>platform</code>, <code>render</code>, <code>limit</code> (1–50), <code>format</code></td><td><code>200</code> JSON/MD, <code>400</code>/<code>429</code> Problem</td></tr>
              <tr><td><code>GET /api/v1/pack</code></td><td><code>build_prompt_pack</code></td><td><code>ids</code> (max 40 / 1600 chars), <code>export</code>, <code>name</code>, <code>platform</code>, <code>mode</code>, <code>accent</code> (hex), <code>format</code></td><td><code>200</code> MD/JSON, <code>400</code>/<code>404</code>/<code>429</code> Problem</td></tr>
              <tr><td><code>GET /api/v1/tokens</code></td><td><code>get_design_tokens</code></td><td><code>preset</code>, <code>format</code> (<code>css</code>/<code>tailwind</code>/<code>json</code>), <code>download</code></td><td><code>200</code> CSS/JSON, <code>400</code>/<code>429</code> Problem</td></tr>
              <tr><td><code>GET /api/v1/preview</code></td><td><code>get_website_preview</code></td><td><code>id</code> (required, from <code>/websites.json</code>)</td><td><code>200</code> Image/SVG, <code>400</code>/<code>404</code>/<code>429</code> Problem</td></tr>
              <tr><td><code>GET /api/v1/md</code></td><td><code>get_markdown_index</code></td><td>Optional <code>X-API-Version</code>, <code>Accept</code></td><td><code>200</code> <code>text/markdown</code></td></tr>
              <tr><td><code>GET /api/v1/og</code></td><td><code>get_opengraph_card</code></td><td>Optional <code>X-API-Version</code></td><td><code>200</code> 1200×630 PNG/SVG</td></tr>
            </tbody>
          </table>
        </div>
        <p>Bulk cached JSON feeds are also documented in <a href="/openapi.json">/openapi.json</a>: <code>/catalog.json</code> (${items.length} patterns), <code>/dictionary.json</code> (${dictionary.length} terms), <code>/sounds.json</code> (${sounds.length}), <code>/styles.json</code> (${styleKits.length} kits, ${fontPairings.length} fonts), <code>/foundations.json</code> (${foundations.length}), <code>/prompts.json</code> (${prompts.length}), <code>/websites.json</code> (${websites.length}), and <code>/ecosystem.json</code> (${ecosystem.length}).</p>
      </section>
      <section id="errors">
        <h2>Structured JSON error responses (RFC 9457)</h2>
        <p>Every API <code>4xx</code> and <code>5xx</code> failure — including unknown <code>/api/*</code> paths and unsupported HTTP methods — returns <code>Content-Type: application/problem+json; charset=utf-8</code> with deterministic error codes and remediation hints:</p>
        <pre tabindex="0"><code>{
  "type": "${SITE_URL}/developers#error-invalid_parameter",
  "title": "Invalid Query Parameter",
  "status": 400,
  "code": "invalid_parameter",
  "error": "invalid_parameter",
  "message": "Parameter \\"type\\" value \\"invalid\\" is not supported.",
  "detail": "Parameter \\"type\\" value \\"invalid\\" is not supported.",
  "resolution": "Pass one of: all, pattern, dictionary, sound, style, font, foundation, prompt, website, ecosystem.",
  "docs_url": "${SITE_URL}/developers#errors",
  "openapi_url": "${SITE_URL}/openapi.json"
}</code></pre>
        <dl class="err-list">
          <dt id="error-missing_parameter">missing_parameter (400)</dt>
          <dd>A required query parameter such as <code>id</code> on <code>/api/preview</code> was omitted.</dd>
          <dt id="error-invalid_parameter">invalid_parameter (400)</dt>
          <dd>A query parameter value is outside its allowed enum or integer range (<code>allowed</code> field lists valid values).</dd>
          <dt id="error-too_many_ids">too_many_ids (400)</dt>
          <dd><code>/api/pack</code> received more than 40 unique comma-separated IDs.</dd>
          <dt id="error-items_not_found">items_not_found (404)</dt>
          <dd>None of the IDs passed to <code>/api/pack</code> matched any item in the catalog.</dd>
          <dt id="error-website_not_found">website_not_found (404)</dt>
          <dd>The requested website <code>id</code> on <code>/api/preview</code> is not in the curated allowlist.</dd>
          <dt id="error-endpoint_not_found">endpoint_not_found (404)</dt>
          <dd>No endpoint exists at the requested <code>/api/*</code> path (<code>available_endpoints</code> lists valid routes).</dd>
          <dt id="error-method_not_allowed">method_not_allowed (405)</dt>
          <dd>An unsupported HTTP method was sent to a read-only API endpoint (<code>Allow: GET, HEAD, OPTIONS</code>).</dd>
          <dt id="error-rate_limit_exceeded">rate_limit_exceeded (429)</dt>
          <dd>More than 120 requests per 60 seconds were sent from the same IP. Wait for the duration in <code>Retry-After</code> before retrying.</dd>
          <dt id="error-internal_error">internal_error (500)</dt>
          <dd>An unexpected runtime failure occurred while loading static data or rendering output.</dd>
        </dl>
      </section>`,
});
