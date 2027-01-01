import { SITE_URL, REPO_URL, ORG_ID } from '../config.mjs';
import { items } from '../data.mjs';

export const escapeAttr = (str) =>
  String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function renderTrustPage({ slug, title, fullTitle, description, heading, lead, sections, jsonLd, indexed = true, maxWidth = 720, extraStyles = '', extraScripts = '' }) {
  const canonicalUrl = `${SITE_URL}/${slug}`;
  const docTitle = fullTitle || `${title} — ui.md`;
  const navActive = (name) => (name === slug ? ' aria-current="page" class="active"' : '');
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>${escapeAttr(docTitle)}</title>
    <link rel="icon" href="/favicon.ico" sizes="32x32" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
    <meta name="theme-color" content="#f7f7f9" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#18181b" media="(prefers-color-scheme: dark)" />
    <meta name="description" content="${escapeAttr(description)}" />
    ${indexed ? `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />` : '<meta name="robots" content="noindex" />'}
    <link rel="service-desc" type="application/openapi+json" href="/openapi.json" />
    <link rel="api-catalog" type="application/linkset+json" href="/.well-known/api-catalog" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${escapeAttr(docTitle)}" />
    <meta property="og:description" content="${escapeAttr(description)}" />
    <meta property="og:url" content="${escapeAttr(canonicalUrl)}" />
    <meta property="og:site_name" content="ui.md" />
    <meta property="og:image" content="${SITE_URL}/api/og" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(docTitle)}" />
    <meta name="twitter:description" content="${escapeAttr(description)}" />
    <meta name="twitter:image" content="${SITE_URL}/api/og" />
    <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
    </script>
    <script src="/theme-init.js"></script>
    <style>
      :root {
        --bg: #ffffff;
        --surface-subtle: #f5f5f7;
        --ink: #1d1d1f;
        --ink-muted: #515154;
        --ink-subtle: #6e6e73;
        --accent: #0071e3;
        --accent-text: #0066cc;
        --on-accent: #ffffff;
        --ok: #166534;
        --err: #991b1b;
        --ring: rgba(0, 0, 0, 0.08);
      }
      html.dark {
        --bg: #161617;
        --surface-subtle: #1d1d1f;
        --ink: #f5f5f7;
        --ink-muted: #c7c7cc;
        --ink-subtle: #98989d;
        --accent: #2997ff;
        --accent-text: #64b5ff;
        --on-accent: #18181b;
        --ok: #86efac;
        --err: #fca5a5;
        --ring: rgba(255, 255, 255, 0.1);
      }
      * { box-sizing: border-box; }
      html, body {
        margin: 0;
        padding: 0;
        background: var(--bg);
        color: var(--ink);
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", system-ui, sans-serif;
        -webkit-font-smoothing: antialiased;
        line-height: 1.55;
      }
      a { color: var(--accent-text); text-decoration: none; }
      a:hover, main :is(p, li, td, dd) a { text-decoration: underline; text-underline-offset: 2px; }
      a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 4px; }
      header {
        position: sticky;
        top: 0;
        z-index: 10;
        height: 48px;
        border-bottom: 1px solid var(--ring);
        background: color-mix(in srgb, var(--bg) 90%, transparent);
        backdrop-filter: saturate(180%) blur(20px);
        -webkit-backdrop-filter: saturate(180%) blur(20px);
      }
      .bar {
        max-width: 960px;
        margin: 0 auto;
        height: 100%;
        padding: 0 24px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
      }
      .brand {
        font-size: 15px;
        font-weight: 600;
        letter-spacing: -0.02em;
        color: var(--ink);
      }
      .brand:hover { opacity: 0.8; text-decoration: none; }
      .brand-dot { color: var(--accent-text); }
      .nav-links {
        display: flex;
        align-items: center;
        gap: 16px;
        font-size: 13px;
      }
      .nav-links a { color: var(--ink-muted); }
      .nav-links a.active { color: var(--ink); font-weight: 600; }
      main {
        max-width: ${maxWidth}px;
        margin: 0 auto;
        padding: 56px 24px 72px;
      }
      h1 {
        margin: 0;
        font-size: clamp(30px, 4vw, 40px);
        font-weight: 600;
        letter-spacing: -0.032em;
        line-height: 1.1;
      }
      .lead {
        margin: 14px 0 0;
        font-size: 17px;
        color: var(--ink-muted);
        line-height: 1.47;
      }
      .meta-strip {
        margin-top: 28px;
        padding: 18px 20px;
        border-radius: 16px;
        background: var(--surface-subtle);
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
        gap: 12px;
      }
      .meta-label { font-size: 11px; color: var(--ink-subtle); }
      .meta-value { font-size: 18px; font-weight: 600; font-variant-numeric: tabular-nums; margin-top: 2px; }
      section {
        margin-top: 36px;
        padding-top: 24px;
        border-top: 1px solid var(--ring);
      }
      h2 {
        margin: 0 0 10px;
        font-size: 20px;
        font-weight: 600;
        letter-spacing: -0.02em;
        line-height: 1.25;
      }
      p { margin: 0 0 12px; font-size: 15px; color: var(--ink-muted); }
      ul { margin: 0 0 12px; padding-left: 20px; color: var(--ink-muted); font-size: 15px; }
      li { margin-bottom: 6px; }
      code {
        font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 13px;
        padding: 2px 6px;
        border-radius: 6px;
        background: var(--surface-subtle);
        color: var(--ink);
      }
      footer {
        border-top: 1px solid var(--ring);
        padding: 28px 24px;
        font-size: 12.5px;
        color: var(--ink-subtle);
      }
      .footer-inner {
        max-width: 960px;
        margin: 0 auto;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .footer-links { display: flex; flex-wrap: wrap; gap: 16px; }
      .footer-links a { color: var(--ink-subtle); }
      .footer-links a:hover { color: var(--ink); }
      @media (max-width: 520px) {
        .bar { padding: 0 16px; }
        .nav-links { gap: 12px; font-size: 12px; }
        main { padding: 36px 16px 56px; }
      }${extraStyles ? `\n${extraStyles}` : ''}
    </style>
  </head>
  <body>
    <header>
      <div class="bar">
        <a href="/" class="brand">ui<span class="brand-dot">.md</span></a>
        <nav class="nav-links" aria-label="Site navigation">
          <a href="/developers"${navActive('developers')}>Developers</a>
          <a href="/cli"${navActive('cli')}>CLI</a>
          <a href="/about"${navActive('about')}>About</a>
          <a href="/contact"${navActive('contact')}>Contact</a>
          <a href="/privacy"${navActive('privacy')}>Privacy</a>
          <a href="${REPO_URL}" target="_blank" rel="noreferrer">GitHub</a>
        </nav>
      </div>
    </header>
    <main>
      <h1>${heading}</h1>
      <p class="lead">${lead}</p>
${sections}
    </main>
    <footer>
      <div class="footer-inner">
        <span>ui.md · Curated by Marcus · Open-source MIT reference</span>
        <nav class="footer-links" aria-label="Footer links">
          <a href="/">Home</a>
          <a href="/developers">Developers</a>
          <a href="/cli">CLI</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
          <a href="/privacy">Privacy</a>
          <a href="${REPO_URL}" target="_blank" rel="noreferrer">GitHub</a>
        </nav>
      </div>
    </footer>${extraScripts ? `\n${extraScripts}` : ''}
  </body>
</html>
`;
}

export const orgSchema = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'ui.md',
  alternateName: 'uimd',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/api/og`,
  founder: {
    '@type': 'Person',
    name: 'Marcus Yap',
    url: 'https://github.com/marcus-yap',
  },
  sameAs: [REPO_URL, 'https://github.com/marcus-yap'],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'technical support',
    url: `${SITE_URL}/contact`,
    availableLanguage: ['English'],
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Singapore',
    addressCountry: 'SG',
  },
};
