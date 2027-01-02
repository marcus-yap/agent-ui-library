import { CORS_HEADERS, SVG_HEADERS } from './_contract.js';
import { ImageResponse } from '@vercel/og';
import { getCatalog, getDictionary, getSounds, getStyles } from './_data.js';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildFallbackSvg(pills: string[]): string {
  const summaryLine = escapeXml(pills.join(' · '));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F5F5F7"/>
  <rect x="64" y="64" width="1072" height="502" rx="32" fill="#FFFFFF" stroke="rgba(0,0,0,0.08)" stroke-width="2"/>
  <text x="120" y="160" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="28" font-weight="700" fill="#0071E3">ui.md</text>
  <text x="120" y="268" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="68" font-weight="700" letter-spacing="-2.4" fill="#1D1D1F">UI craft, platform HIGs,</text>
  <text x="120" y="346" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="68" font-weight="700" letter-spacing="-2.4" fill="#1D1D1F">and anti-slop patterns.</text>
  <text x="120" y="424" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="28" fill="#515154">${summaryLine}</text>
  <rect x="120" y="468" width="380" height="44" rx="22" fill="#F5F5F7"/>
  <text x="148" y="497" font-family="ui-monospace, SFMono-Regular, monospace" font-size="18" fill="#1D1D1F">uimd.dev · Curated by Marcus</text>
</svg>`;
}

async function loadOgPills(): Promise<string[]> {
  try {
    const [catalog, dictionary, sounds, styles] = await Promise.all([
      getCatalog(),
      getDictionary(),
      getSounds(),
      getStyles(),
    ]);
    return [
      `${catalog.length} Patterns`,
      `${dictionary.length} Terms`,
      `${sounds.length} Sounds`,
      `${styles.length} Style Kits`,
    ];
  } catch {
    return ['Live Patterns', 'Dictionary', 'Web Audio Sounds', 'Brand Kits'];
  }
}

export async function GET(): Promise<Response> {
  const pills = await loadOgPills();
  try {
    const element = {
      type: 'div',
      props: {
        style: {
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#F5F5F7',
          padding: '56px',
          fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif',
        },
        children: {
          type: 'div',
          props: {
            style: {
              width: '100%',
              height: '100%',
              backgroundColor: '#FFFFFF',
              borderRadius: '32px',
              border: '1px solid rgba(0, 0, 0, 0.08)',
              padding: '64px 72px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 24px 60px -24px rgba(0, 0, 0, 0.14)',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                        },
                        children: [
                          {
                            type: 'div',
                            props: {
                              style: {
                                fontSize: '30px',
                                fontWeight: 700,
                                color: '#0071E3',
                                letterSpacing: '-0.03em',
                              },
                              children: 'ui.md',
                            },
                          },
                          {
                            type: 'div',
                            props: {
                              style: {
                                fontSize: '20px',
                                fontWeight: 500,
                                color: '#6E6E73',
                              },
                              children: 'uimd.dev · Curated by Marcus',
                            },
                          },
                        ],
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          gap: '8px',
                        },
                        children: [
                          { type: 'div', props: { style: { width: '12px', height: '12px', borderRadius: '9999px', backgroundColor: '#FF5F57' } } },
                          { type: 'div', props: { style: { width: '12px', height: '12px', borderRadius: '9999px', backgroundColor: '#FEBC2E' } } },
                          { type: 'div', props: { style: { width: '12px', height: '12px', borderRadius: '9999px', backgroundColor: '#28C840' } } },
                        ],
                      },
                    },
                  ],
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '18px',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          fontSize: '68px',
                          fontWeight: 700,
                          color: '#1D1D1F',
                          letterSpacing: '-0.035em',
                          lineHeight: 1.06,
                        },
                        children: 'UI craft, platform HIGs, and anti-slop patterns.',
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          fontSize: '26px',
                          color: '#515154',
                          lineHeight: 1.4,
                        },
                        children: 'Interactive references for humans and AI coding agents — Web, Mobile, and Desktop.',
                      },
                    },
                  ],
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                  },
                  children: pills.map((label) => ({
                    type: 'div',
                    props: {
                      style: {
                        padding: '10px 22px',
                        borderRadius: '9999px',
                        backgroundColor: '#F5F5F7',
                        color: '#1D1D1F',
                        fontSize: '20px',
                        fontWeight: 600,
                      },
                      children: label,
                    },
                  })),
                },
              },
            ],
          },
        },
      },
    };

    const res = new ImageResponse(element as unknown as ConstructorParameters<typeof ImageResponse>[0], {
      width: 1200,
      height: 630,
      headers: {
        ...CORS_HEADERS,
        'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
      },
    });
    return res;
  } catch (err) {
    console.error('Error in /api/og, returning SVG fallback:', err);
    return new Response(buildFallbackSvg(pills), {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        ...SVG_HEADERS,
        'Cache-Control': 'public, s-maxage=86400',
      },
    });
  }
}

export function HEAD(): Response {
  return new Response(null, {
    status: 200,
    headers: {
      ...CORS_HEADERS,
      'Content-Type': 'image/png',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}

export function OPTIONS(): Response {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}
