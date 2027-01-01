import { ISSUES_URL } from '../config.mjs';
import { items, dictionary } from '../data.mjs';
import { renderTrustPage } from './layout.mjs';

// 404.html (Vercel serves it with a 404 status for unknown paths)
export const notFoundHtml = renderTrustPage({
  slug: '404',
  title: 'Page not found',
  description: 'This page does not exist on ui.md.',
  heading: 'Page not found',
  lead: 'No page exists at this address. Check the link, or start from one of these pages.',
  indexed: false,
  jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Page not found' },
  sections: `      <section>
        <h2>Go to</h2>
        <ul>
          <li><a href="/">Pattern library</a>: ${items.length} live UI patterns</li>
          <li><a href="/?tab=dictionary">Dictionary</a>: exact words for vague design requests</li>
          <li><a href="/?tab=guidelines">Guidelines</a>: platform rules and accessibility</li>
          <li><a href="/developers">Developers</a>: API reference and sandbox</li>
        </ul>
        <p>If a link on this site brought you here, <a href="${ISSUES_URL}" target="_blank" rel="noreferrer">report it on GitHub</a>.</p>
      </section>`,
});
