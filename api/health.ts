import { API_SLUGS, API_VERSION, API_VERSION_DATE, CORS_HEADERS, RATE_LIMIT_MAX, RATE_LIMIT_WINDOW_SECONDS, SITE_URL } from './_contract.js';
import { getBlueprints, getCatalog, getDictionary, getEcosystem, getFonts, getFoundations, getIndustries, getPrompts, getSounds, getStyles, getWebsites } from './_data.js';
import { jsonProblemError } from './_errors.js';
import { APP_VERSION } from './_version.js';

export async function GET(): Promise<Response> {
  try {
    const [catalog, dictionary, sounds, styles, fonts, foundations, prompts, websites, ecosystem, industries, blueprints] =
      await Promise.all([
        getCatalog(),
        getDictionary(),
        getSounds(),
        getStyles(),
        getFonts(),
        getFoundations(),
        getPrompts(),
        getWebsites(),
        getEcosystem(),
        getIndustries(),
        getBlueprints(),
      ]);

    const payload = {
      status: 'ok',
      service: 'uimd',
      brand: 'ui.md',
      version: APP_VERSION,
      api_version: API_VERSION,
      api_version_date: API_VERSION_DATE,
      versioning_policy_url: `${SITE_URL}/developers#versioning`,
      rate_limit: {
        requests_per_minute: RATE_LIMIT_MAX,
        window_seconds: RATE_LIMIT_WINDOW_SECONDS,
        scope: 'ip',
      },
      timestamp: new Date().toISOString(),
      docs_url: `${SITE_URL}/developers`,
      cli_url: `${SITE_URL}/cli`,
      openapi_url: `${SITE_URL}/openapi.json`,
      api_catalog_url: `${SITE_URL}/.well-known/api-catalog`,
      totals: {
        patterns: catalog.length,
        dictionary: dictionary.length,
        sounds: sounds.length,
        styleKits: styles.length,
        fonts: fonts.length,
        blueprints: blueprints.length,
        foundations: foundations.length,
        prompts: prompts.length,
        websites: websites.length,
        industries: industries.length,
        ecosystem: ecosystem.length,
      },
      endpoints: API_SLUGS.map((slug) => `/api/v1/${slug}`),
      unversioned_aliases: API_SLUGS.map((slug) => `/api/${slug}`),
    };

    return new Response(JSON.stringify(payload, null, 2) + '\n', {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600',
      },
    });
  } catch (err) {
    console.error('Error in /api/health:', err);
    return jsonProblemError({
      status: 500,
      code: 'internal_error',
      title: 'Health Check Failed',
      detail: 'Unable to load catalog datasets for the health check.',
      resolution: 'Retry shortly or inspect static JSON feeds such as /catalog.json.',
    });
  }
}

export function OPTIONS(): Response {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

// Vercel answers 405 to any method without an export. It sends the headers only.
export { GET as HEAD };
