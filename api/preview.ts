import { CORS_HEADERS, SVG_HEADERS } from './_contract.js';
import { getWebsites } from './_data.js';
import { jsonProblemError, shorten } from './_errors.js';
import { publicFetch, readCapped } from './_publicFetch.js';
import type { WebsiteEntry } from '../src/types/catalog.js';

const MAX_IMAGE_BYTES = 3 * 1024 * 1024; // 3 MB ceiling
const MAX_HTML_BYTES = 120_000;
const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;
/** For both downloads together, so that the SVG still goes out before the function limit of 15 seconds. */
const FETCH_TIMEOUT_MS = 8000;
const USER_AGENT = 'Mozilla/5.0 (compatible; uimdPreview/1.0; +https://uimd.dev)';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeHex(raw: string, fallback: string): string {
  return HEX_COLOR_RE.test(raw) ? raw : fallback;
}

function buildFallbackSvg(site: WebsiteEntry): string {
  const bg = safeHex(site.palette.bg, '#f7f7f9');
  const surface = safeHex(site.palette.surface, '#ffffff');
  const accent = safeHex(site.palette.accent, '#0071e3');
  const ink = safeHex(site.palette.ink, '#1d1d1f');
  const accentText = ['#ffffff', '#ededed', '#facc15'].includes(accent.toLowerCase()) ? '#111111' : '#ffffff';
  const name = escapeXml(site.name);
  const domain = escapeXml(site.domain);
  const cat = escapeXml(site.category.replace(/-/g, ' '));

  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500" role="img" aria-label="${name}">
  <rect width="800" height="500" fill="${bg}"/>
  <rect x="0" y="0" width="800" height="52" fill="${bg}"/>
  <line x1="0" y1="52" x2="800" y2="52" stroke="${ink}" fill="none" stroke-opacity="0.12" stroke-width="1"/>
  <circle cx="28" cy="26" r="6" fill="${ink}" fill-opacity="0.18"/>
  <circle cx="48" cy="26" r="6" fill="${ink}" fill-opacity="0.18"/>
  <circle cx="68" cy="26" r="6" fill="${ink}" fill-opacity="0.18"/>
  <rect x="240" y="12" width="320" height="28" rx="14" fill="${ink}" fill-opacity="0.06"/>
  <text x="400" y="31" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" fill="${ink}" fill-opacity="0.6">${domain}</text>
  <rect x="52" y="148" width="96" height="24" rx="12" fill="${accent}" fill-opacity="0.16"/>
  <text x="100" y="164" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11" font-weight="600" fill="${accent}">${cat.toUpperCase()}</text>
  <text x="52" y="232" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="44" font-weight="700" letter-spacing="-1.2" fill="${ink}">${name}</text>
  <rect x="52" y="262" width="350" height="10" rx="5" fill="${ink}" fill-opacity="0.16"/>
  <rect x="52" y="284" width="260" height="10" rx="5" fill="${ink}" fill-opacity="0.1"/>
  <rect x="52" y="324" width="128" height="38" rx="19" fill="${accent}"/>
  <text x="116" y="348" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="14" font-weight="600" fill="${accentText}">Open Site</text>
  <rect x="468" y="102" width="280" height="330" rx="20" fill="${surface}" stroke="${ink}" stroke-opacity="0.12" stroke-width="1"/>
  <rect x="496" y="132" width="90" height="10" rx="5" fill="${ink}" fill-opacity="0.22"/>
  <circle cx="716" cy="137" r="7" fill="${accent}"/>
  <rect x="496" y="168" width="224" height="118" rx="12" fill="${ink}" fill-opacity="0.06"/>
  <rect x="496" y="308" width="106" height="84" rx="12" fill="${accent}" fill-opacity="0.2"/>
  <rect x="614" y="308" width="106" height="84" rx="12" fill="${ink}" fill-opacity="0.08"/>
</svg>`;
}

/** The type of a raster image from its first bytes, or null. The upstream Content-Type can be wrong, or can be SVG. */
export function rasterType(bytes: Uint8Array): string | null {
  const ascii = (from: number, to: number) => String.fromCharCode(...bytes.subarray(from, to));
  if (ascii(0, 8) === '\x89PNG\r\n\x1a\n') return 'image/png';
  if (ascii(0, 3) === '\xff\xd8\xff') return 'image/jpeg';
  if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return 'image/webp';
  if (ascii(4, 12) === 'ftypavif') return 'image/avif';
  if (/^GIF8[79]a$/.test(ascii(0, 6))) return 'image/gif';
  return null;
}

const decodeAttribute = (value: string) =>
  value.replace(/&(?:amp|#38|#x26);/gi, '&').replace(/&(?:#39|#x27);/gi, "'").replace(/&(?:#47|#x2f);/gi, '/');

export function extractMetaImage(html: string, baseUrl: string): string | null {
  const metaRegex = /<meta\s+[^>]*>/gi;
  let match: RegExpExecArray | null;
  let twitterCandidate: string | null = null;

  while ((match = metaRegex.exec(html)) !== null) {
    const tag = match[0];
    const propMatch = tag.match(/(?:property|name)\s*=\s*["']([^"']+)["']/i);
    const contentMatch = tag.match(/content\s*=\s*["']([^"']+)["']/i);
    if (!propMatch || !contentMatch) continue;
    const key = propMatch[1].toLowerCase();
    const content = decodeAttribute(contentMatch[1].trim());
    if (!content) continue;
    if (key === 'og:image' || key === 'og:image:secure_url') {
      try {
        return new URL(content, baseUrl).href;
      } catch {
        continue;
      }
    }
    if ((key === 'twitter:image' || key === 'twitter:image:src') && !twitterCandidate) {
      try {
        twitterCandidate = new URL(content, baseUrl).href;
      } catch {
        continue;
      }
    }
  }
  return twitterCandidate;
}

/** The preview image that the site itself publishes, or null. */
async function fetchPreviewImage(site: WebsiteEntry): Promise<{ bytes: Buffer; type: string } | null> {
  const signal = AbortSignal.timeout(FETCH_TIMEOUT_MS);
  const page = await publicFetch(site.url, { 'User-Agent': USER_AGENT, Accept: 'text/html,application/xhtml+xml' }, signal);
  const html = page && (await readCapped(page.res, MAX_HTML_BYTES, true));
  const imageUrl = html && extractMetaImage(html.toString('utf8'), page.finalUrl);
  if (!imageUrl) return null;
  const image = await publicFetch(imageUrl, { 'User-Agent': USER_AGENT, Accept: 'image/avif,image/webp,image/png,image/jpeg,image/*;q=0.8' }, signal);
  const bytes = image && (await readCapped(image.res, MAX_IMAGE_BYTES));
  const type = bytes && rasterType(bytes);
  // A smaller file is a tracking pixel or a placeholder.
  return type && bytes.length > 1024 ? { bytes, type } : null;
}

/** The website for `?id=`, or the error to send. */
async function findSite(request: Request): Promise<WebsiteEntry | Response> {
  const id = (new URL(request.url).searchParams.get('id') ?? '').trim();
  if (!id) {
    return jsonProblemError({
      status: 400,
      code: 'missing_parameter',
      title: 'Missing Required Parameter',
      detail: 'Query parameter "id" is required.',
      resolution: 'Pass an allowlisted website id, e.g. /api/preview?id=linear. List valid IDs at /websites.json.',
    });
  }
  const site = (await getWebsites()).find((w) => w.id === id);
  return (
    site ??
    jsonProblemError({
      status: 404,
      code: 'website_not_found',
      title: 'Website Not Found',
      detail: `Website id "${shorten(id)}" is not in the allowlist.`,
      resolution: 'Fetch /websites.json or call /api/search?type=website to find valid website IDs.',
      extraFields: { requested_id: shorten(id) },
    })
  );
}

export async function GET(request: Request): Promise<Response> {
  try {
    const site = await findSite(request);
    if (site instanceof Response) return site;

    const image = await fetchPreviewImage(site).catch(() => null);
    if (image) {
      return new Response(image.bytes as BodyInit, {
        status: 200,
        headers: {
          ...CORS_HEADERS,
          'Content-Type': image.type,
          'X-Content-Type-Options': 'nosniff',
          'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
          'X-Preview-Source': 'og-image',
        },
      });
    }

    return new Response(buildFallbackSvg(site), {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        ...SVG_HEADERS,
        'Cache-Control': 'public, s-maxage=21600, stale-while-revalidate=86400',
        'X-Preview-Source': 'palette-svg',
      },
    });
  } catch (err) {
    console.error('Error in /api/preview:', err);
    return jsonProblemError({
      status: 500,
      code: 'internal_error',
      title: 'Preview Generation Failed',
      detail: 'Unable to generate website preview image.',
      resolution: 'Retry shortly or inspect /api/health.',
    });
  }
}

export function OPTIONS(): Response {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

/** Checks the id, but does not download the image. The type is left out, because only GET finds it. */
export async function HEAD(request: Request): Promise<Response> {
  const site = await findSite(request);
  return site instanceof Response ? site : new Response(null, { status: 200, headers: CORS_HEADERS });
}
