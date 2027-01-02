import { CORS_HEADERS } from './_contract.js';
import { getWebsites } from './_data.js';
import { jsonProblemError } from './_errors.js';
import type { WebsiteEntry } from '../src/types/catalog.js';

const MAX_IMAGE_BYTES = 3 * 1024 * 1024; // 3 MB ceiling
const MAX_HTML_BYTES = 120_000;
const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;
const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);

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

function isSafeExternalUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    if (parsed.port !== '' && parsed.port !== '80' && parsed.port !== '443') return false;
    if (parsed.username || parsed.password) return false;

    const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
    if (
      !host ||
      host === 'localhost' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      host === '0.0.0.0' ||
      host === '::' ||
      host === '::1' ||
      host.startsWith('::ffff:') ||
      /^f[cd][0-9a-f]{2}:/.test(host) ||
      /^fe[89ab][0-9a-f]:/.test(host) ||
      host.startsWith('127.') ||
      host.startsWith('10.') ||
      host.startsWith('0.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      /^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./.test(host) ||
      /^\d+$/.test(host) ||
      /^0x[0-9a-f]+$/.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function safeFetch(
  initialUrl: string,
  headers: Record<string, string>,
  maxRedirects = 3,
): Promise<{ res: Response; finalUrl: string } | null> {
  let current = initialUrl;
  for (let hop = 0; hop <= maxRedirects; hop++) {
    if (!isSafeExternalUrl(current)) return null;
    const res = await fetch(current, {
      signal: AbortSignal.timeout(3500),
      redirect: 'manual',
      headers,
    });
    if (REDIRECT_STATUSES.has(res.status)) {
      const location = res.headers.get('location');
      if (!location || hop === maxRedirects) return null;
      try {
        current = new URL(location, current).href;
      } catch {
        return null;
      }
      if (!isSafeExternalUrl(current)) return null;
      continue;
    }
    return { res, finalUrl: current };
  }
  return null;
}

async function readCappedBytes(
  res: Response,
  maxBytes: number,
  truncate = false,
): Promise<Uint8Array | null> {
  const reader = res.body?.getReader();
  if (!reader) return null;
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      if (total + value.byteLength > maxBytes) {
        if (truncate) {
          const take = maxBytes - total;
          if (take > 0) {
            chunks.push(value.subarray(0, take));
            total += take;
          }
          await reader.cancel().catch(() => {});
          break;
        }
        await reader.cancel().catch(() => {});
        return null;
      }
      chunks.push(value);
      total += value.byteLength;
    }
  } catch {
    await reader.cancel().catch(() => {});
    return null;
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return merged;
}

function extractMetaImage(html: string, baseUrl: string): string | null {
  const metaRegex = /<meta\s+[^>]*>/gi;
  let match: RegExpExecArray | null;
  let twitterCandidate: string | null = null;

  while ((match = metaRegex.exec(html)) !== null) {
    const tag = match[0];
    const propMatch = tag.match(/(?:property|name)\s*=\s*["']([^"']+)["']/i);
    const contentMatch = tag.match(/content\s*=\s*["']([^"']+)["']/i);
    if (!propMatch || !contentMatch) continue;
    const key = propMatch[1].toLowerCase();
    const content = contentMatch[1].trim();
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

export async function GET(request: Request): Promise<Response> {
  try {
    const url = new URL(request.url);
    const id = (url.searchParams.get('id') ?? '').trim();
    if (!id) {
      return jsonProblemError({
        status: 400,
        code: 'missing_parameter',
        title: 'Missing Required Parameter',
        detail: 'Query parameter "id" is required.',
        resolution: 'Pass an allowlisted website id, e.g. /api/preview?id=linear. List valid IDs at /websites.json.',
      });
    }

    const websites = await getWebsites();
    const site = websites.find((w) => w.id === id);
    if (!site) {
      return jsonProblemError({
        status: 404,
        code: 'website_not_found',
        title: 'Website Not Found',
        detail: `Website id "${id}" is not in the allowlist.`,
        resolution: 'Fetch /websites.json or call /api/search?type=website to find valid website IDs.',
        extraFields: { requested_id: id },
      });
    }

    // Attempt fetching og:image / twitter:image from allowlisted origin with strict redirect & byte limits
    try {
      const pageResult = await safeFetch(site.url, {
        'User-Agent': 'Mozilla/5.0 (compatible; uimdPreview/1.0; +https://uimd.dev)',
        'Accept': 'text/html,application/xhtml+xml',
      });

      if (pageResult && pageResult.res.ok) {
        const htmlBytes = await readCappedBytes(pageResult.res, MAX_HTML_BYTES, true);
        if (htmlBytes && htmlBytes.byteLength > 0) {
          const html = new TextDecoder('utf-8', { fatal: false }).decode(htmlBytes);
          const imgUrl = extractMetaImage(html, pageResult.finalUrl);

          if (imgUrl && isSafeExternalUrl(imgUrl)) {
            const imgResult = await safeFetch(imgUrl, {
              'User-Agent': 'Mozilla/5.0 (compatible; uimdPreview/1.0; +https://uimd.dev)',
              'Accept': 'image/avif,image/webp,image/png,image/jpeg,image/*;q=0.8',
            });

            if (imgResult && imgResult.res.ok) {
              const contentType = (imgResult.res.headers.get('content-type') ?? '').toLowerCase();
              const contentLength = Number.parseInt(imgResult.res.headers.get('content-length') ?? '0', 10);
              if (
                contentType.startsWith('image/') &&
                !contentType.includes('svg+xml') &&
                (!contentLength || contentLength <= MAX_IMAGE_BYTES)
              ) {
                const imgBytes = await readCappedBytes(imgResult.res, MAX_IMAGE_BYTES, false);
                if (imgBytes && imgBytes.byteLength > 1024) {
                  return new Response(imgBytes as BodyInit, {
                    status: 200,
                    headers: {
                      ...CORS_HEADERS,
                      'Content-Type': contentType.split(';')[0].trim(),
                      'X-Content-Type-Options': 'nosniff',
                      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
                      'X-Preview-Source': 'og-image',
                    },
                  });
                }
              }
            }
          }
        }
      }
    } catch {
      // fall through to bespoke SVG preview
    }

    return new Response(buildFallbackSvg(site), {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        'Content-Type': 'image/svg+xml; charset=utf-8',
        'X-Content-Type-Options': 'nosniff',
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

// Vercel answers 405 to any method without an export. It sends the headers only.
export { GET as HEAD };
