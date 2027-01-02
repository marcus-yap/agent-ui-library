import { SITE_URL } from '../site';

// Vercel Web Analytics: page views without cookies, as /privacy describes.
// Only the live site has this script, and previews would mix test visits into the numbers.
if (window.location.origin === SITE_URL) {
  const script = document.createElement('script');
  script.src = '/_vercel/insights/script.js';
  script.defer = true;
  document.head.append(script);
}
