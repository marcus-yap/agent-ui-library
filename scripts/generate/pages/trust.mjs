import { SITE_URL, REPO_URL, ISSUES_URL, SECURITY_REPORT_URL } from '../config.mjs';
import {
  items,
  foundations,
  prompts,
  dictionary,
  websites,
  sounds,
  styleKits,
  fontPairings,
} from '../data.mjs';
import { renderTrustPage, orgSchema } from './layout.mjs';

// /about, /contact, /privacy
export const aboutHtml = renderTrustPage({
  slug: 'about',
  title: 'About',
  description: 'About ui.md (uimd.dev): open-source cross-platform UI craft patterns, Web Audio sounds, HIG foundations, self-contained agent prompts, curated by Marcus in Singapore.',
  heading: 'About ui.md',
  lead: 'An open-source reference at uimd.dev, curated by Marcus, that helps designers, frontend engineers, and AI coding agents build calm, accessible, high-craft interfaces across Web, Mobile, and Desktop.',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        name: 'About ui.md',
        url: `${SITE_URL}/about`,
        description: 'Mission, methodology, catalog coverage, and open-source maintenance for ui.md.',
        mainEntity: orgSchema,
      },
    ],
  },
  sections: `      <div class="meta-strip" aria-label="Catalog summary">
        <div><div class="meta-label">Live Patterns</div><div class="meta-value">${items.length}</div></div>
        <div><div class="meta-label">Dictionary</div><div class="meta-value">${dictionary.length}</div></div>
        <div><div class="meta-label">UI Sounds</div><div class="meta-value">${sounds.length}</div></div>
        <div><div class="meta-label">Style Kits</div><div class="meta-value">${styleKits.length}</div></div>
        <div><div class="meta-label">Font Pairings</div><div class="meta-value">${fontPairings.length}</div></div>
        <div><div class="meta-label">HIG Chapters</div><div class="meta-value">${foundations.length}</div></div>
        <div><div class="meta-label">Agent Prompts</div><div class="meta-value">${prompts.length}</div></div>
      </div>
      <section>
        <h2>Why this library exists</h2>
        <p>Default AI-generated interfaces often converge on the same predictable clichés: purple neon glows, nested borders, vague buzzword copy, and cramped touch targets. ui.md collects concrete, working examples alongside exact timing curves, platform rules, and anti-slop checklists so builders can inspect real behavior and give coding agents precise direction.</p>
        <p>Every resource is free to browse and released under the MIT license. The entire site is structured for both human inspection and direct machine consumption through clean semantic HTML, Markdown responses, and structured JSON endpoints.</p>
      </section>
      <section>
        <h2>Craft methodology</h2>
        <ul>
          <li><strong>Live code over static video:</strong> Almost every pattern ships as live HTML, CSS, and minimal JavaScript so developers and agents can inspect and adapt real compositor-safe motion.</li>
          <li><strong>Cross-platform foundations:</strong> Guidance spans Apple Human Interface Guidelines and Liquid Glass, Google Material 3 Expressive, Microsoft Fluent 2, Vercel Web Interface Guidelines, OKLCH color physics, and WCAG 2.2 AA accessibility.</li>
          <li><strong>Self-contained copy-ready prompts:</strong> Every prompt works cleanly when pasted into Claude Code, Cursor, Codex, Antigravity, or Copilot with zero broken local file paths.</li>
          <li><strong>Clear plain language:</strong> Documentation follows ASD-STE100 and ISO 24495-1 plain-language principles for short, direct instructions.</li>
        </ul>
      </section>
      <section>
        <h2>Maintenance and ownership</h2>
        <p>ui.md is created and curated by Marcus Yap in Singapore as an independent open-source project. Source code, catalog updates, and issue tracking live in the public GitHub repository at <a href="${REPO_URL}" target="_blank" rel="noreferrer">github.com/marcus-yap/agent-ui-library</a>.</p>
        <p>For questions, corrections, or site-entry requests, visit the <a href="/contact">Contact page</a>. To understand how the site handles browser storage and server requests, read the <a href="/privacy">Privacy Policy</a>. Return to the <a href="/">main interactive library</a> to explore all patterns and prompts.</p>
      </section>`,
});

export const contactHtml = renderTrustPage({
  slug: 'contact',
  title: 'Contact',
  description: 'Contact the ui.md maintainer for bug reports, pattern contributions, security disclosures, and content removal requests.',
  heading: 'Contact',
  lead: 'Reach Marcus, maintainer of ui.md (uimd.dev), for technical support, pattern submissions, corrections, or removal requests.',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        name: 'Contact ui.md',
        url: `${SITE_URL}/contact`,
        description: 'GitHub Issues, private security reporting, and location for ui.md.',
        mainEntity: orgSchema,
      },
    ],
  },
  sections: `      <section>
        <h2>Contact the maintainer</h2>
        <p>For general questions, copyright notices, and removal requests, open a <a href="${ISSUES_URL}" target="_blank" rel="noreferrer">GitHub issue</a>. Issues are public, so do not include private information.</p>
        <p>Maintainer location: <strong>Singapore (SG)</strong>. Support language: English. Because ui.md is an independent open-source project, expect replies within a few business days.</p>
      </section>
      <section>
        <h2>Bugs, suggestions, and pattern requests</h2>
        <p>The fastest way to report a broken demo, propose a new UI pattern, suggest a website for the Great Websites directory, or submit an accessibility fix is through public GitHub Issues:</p>
        <ul>
          <li><strong>GitHub Issues:</strong> <a href="${REPO_URL}/issues" target="_blank" rel="noreferrer">github.com/marcus-yap/agent-ui-library/issues</a></li>
          <li><strong>Source repository:</strong> <a href="${REPO_URL}" target="_blank" rel="noreferrer">github.com/marcus-yap/agent-ui-library</a></li>
          <li><strong>Pull requests:</strong> Run <code>npm run check</code> locally to validate catalog entries, TypeScript types, agent docs, and the production build before opening a pull request.</li>
        </ul>
      </section>
      <section>
        <h2>Security disclosures and removal requests</h2>
        <p>If you find a security issue in any hosted endpoint or preview handler, <a href="${SECURITY_REPORT_URL}" target="_blank" rel="noreferrer">report it privately on GitHub</a>. Do not open a public issue.</p>
        <p>If you represent a website listed in the Great Websites directory and want its entry or preview image updated or removed, open a <a href="${ISSUES_URL}" target="_blank" rel="noreferrer">GitHub issue</a> with the relevant URL and details. Verified removal requests are processed promptly.</p>
        <p>Learn more about the project on the <a href="/about">About page</a> or review data handling on the <a href="/privacy">Privacy Policy</a>.</p>
      </section>`,
});

export const privacyHtml = renderTrustPage({
  slug: 'privacy',
  title: 'Privacy Policy',
  description: 'Privacy Policy for ui.md (uimd.dev): no accounts, no tracking cookies, cookieless Vercel Web Analytics, local preferences only, and transparent hosting disclosures.',
  heading: 'Privacy Policy',
  lead: 'ui.md is built to respect visitor privacy. We do not require accounts, do not run advertising trackers, and do not sell personal data.',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: 'Privacy Policy — ui.md',
        url: `${SITE_URL}/privacy`,
        description: 'Transparent privacy practices for the ui.md static showcase and API endpoints.',
        isPartOf: { '@type': 'WebSite', name: 'ui.md', url: `${SITE_URL}/` },
        publisher: orgSchema,
      },
    ],
  },
  sections: `      <section>
        <h2>Information we do not collect</h2>
        <p>ui.md requires no sign-in, no forms, and no payment details. The site sets zero tracking cookies, uses zero advertising pixels, and performs zero cross-site profiling.</p>
        <p>All search, filtering, and prompt-pack assembly in the browser run locally on your device using static catalog bundles shipped with the page.</p>
      </section>
      <section>
        <h2>Analytics and fonts</h2>
        <ul>
          <li><strong>Vercel Web Analytics:</strong> Cookieless aggregate pageview metrics may be collected on <code>uimd.dev</code> via <code>/_vercel/insights</code> without cookies or personal identifiers.</li>
          <li><strong>Google Fonts CDN:</strong> Font specimen previews (the Styles tab, search, and the brand bag) request selected open-source typefaces when you open them, from <code>fonts.googleapis.com</code> and <code>fonts.gstatic.com</code>.</li>
        </ul>
      </section>
      <section>
        <h2>Browser local storage</h2>
        <p>The interface stores three optional keys in your browser's <code>localStorage</code>:</p>
        <ul>
          <li><code>agent-ui-theme</code> — Remembers whether you prefer <code>light</code> or <code>dark</code> appearance across visits.</li>
          <li><code>agent-ui-brand-bag-v1</code> — Remembers items you add to the Build Your Brand checkout drawer locally on your device.</li>
          <li><code>agent-ui-sound-enabled</code> — Remembers your optional opt-in subtle UI sound toggle (<code>0</code> or <code>1</code>, default off).</li>
        </ul>
        <p>You can clear these keys at any time through your browser settings.</p>
      </section>
      <section>
        <h2>Hosting logs and preview requests</h2>
        <p>This site is hosted on Vercel. Like any public web host, Vercel may temporarily process standard HTTP request metadata (such as IP address, user agent, timestamp, and requested path) strictly to serve content, protect against abuse, and maintain reliability.</p>
        <p>When viewing the Great Websites tab, our <code>/api/preview</code> endpoint fetches public <code>og:image</code> metadata from a strict allowlist of curated websites on the server side. Visitor IP addresses, cookies, and personal headers are never forwarded to those upstream sites.</p>
      </section>
      <section>
        <h2>External links and contact</h2>
        <p>Pages in this library link out to external resources including GitHub, official platform documentation, and curated exemplar websites. Those sites maintain their own privacy policies and data practices outside our control.</p>
        <p>If you have questions about this policy or want to request removal of a listed entry, open a <a href="${ISSUES_URL}" target="_blank" rel="noreferrer">GitHub issue</a> or visit the <a href="/contact">Contact page</a>. Effective date: January 1, 2027.</p>
      </section>`,
});
