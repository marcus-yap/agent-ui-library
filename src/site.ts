export const SITE_URL = 'https://uimd.dev';
export const REPO_URL = 'https://github.com/marcus-yap/agent-ui-library';
export const ISSUES_URL = `${REPO_URL}/issues`;
export const SECURITY_REPORT_URL = `${REPO_URL}/security/advisories/new`;
export const OG_IMAGE_URL = `${SITE_URL}/api/og`;

/** schema.org Organization, shared by every page that names the publisher. */
export const ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'ui.md',
  alternateName: 'uimd',
  url: `${SITE_URL}/`,
  logo: OG_IMAGE_URL,
  founder: { '@type': 'Person', name: 'Marcus Yap', url: 'https://github.com/marcus-yap' },
  sameAs: [REPO_URL, 'https://github.com/marcus-yap'],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'technical support',
    url: `${SITE_URL}/contact`,
    availableLanguage: ['English'],
  },
  address: { '@type': 'PostalAddress', addressLocality: 'Singapore', addressCountry: 'SG' },
};
