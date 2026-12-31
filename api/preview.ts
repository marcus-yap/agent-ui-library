import { CORS_HEADERS, getWebsites, type WebsiteData } from './_data.js';
import { jsonProblemError } from './_errors.js';

const MAX_IMAGE_BYTES = 3 * 1024 * 1024; // 3 MB ceiling

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildFallbackSvg(site: WebsiteData): string {
  const { bg, surface, accent, ink } = site.palette;
  const accentText = ['#ffffff', '#ededed', '#facc15'].includes(accent.toLowerCase()) ? '#111111' : '#ffffff';
  const name = escapeXml(site.name);
  const domain = escapeXml(site.domain);
  const cat = escapeXml(site.category.replace(/-/g, ' '));

  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500" role="img" aria-label="${name}">
  <rect width="800" height="500" fill="${bg}"/>
  <rect x="0" y="0" width="800" height="52" fill="${bg}"/>
  <line x1="0" y1="52" x2="800" y2="52" stroke="${ink}" stroke-opacity="0.12" stroke-width="1"/>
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
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host.endsWith('.local') ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host.startsWith('169.254.')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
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

    // Attempt fetching og:image / twitter:image from allowlisted origin
    try {
      const pageRes = await fetch(site.url, {
        signal: AbortSignal.timeout(3500),
        redirect: 'follow',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; AgentUILibraryPreview/1.0; +https://agent-ui-library-three.vercel.app)',
          'Accept': 'text/html,application/xhtml+xml',
        },
      });

      if (pageRes.ok && isSafeExternalUrl(pageRes.url || site.url)) {
        const html = (await pageRes.text()).slice(0, 120_000);
        const imgUrl = extractMetaImage(html, pageRes.url || site.url);

        if (imgUrl && isSafeExternalUrl(imgUrl)) {
          const imgRes = await fetch(imgUrl, {
            signal: AbortSignal.timeout(3500),
            redirect: 'follow',
            headers: {
              'User-Agent': 'Mozilla/5.0 (compatible; AgentUILibraryPreview/1.0)',
              'Accept': 'image/avif,image/webp,image/png,image/jpeg,image/*;q=0.8',
            },
          });

          if (imgRes.ok) {
            const contentType = (imgRes.headers.get('content-type') ?? '').toLowerCase();
            const contentLength = Number.parseInt(imgRes.headers.get('content-length') ?? '0', 10);
            if (
              contentType.startsWith('image/') &&
              !contentType.includes('svg+xml') &&
              (!contentLength || contentLength <= MAX_IMAGE_BYTES)
            ) {
              const buf = await imgRes.arrayBuffer();
              if (buf.byteLength > 1024 && buf.byteLength <= MAX_IMAGE_BYTES) {
                return new Response(buf, {
                  status: 200,
                  headers: {
                    ...CORS_HEADERS,
                    'Content-Type': contentType.split(';')[0].trim(),
                    'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
                    'X-Preview-Source': 'og-image',
                  },
                });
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
