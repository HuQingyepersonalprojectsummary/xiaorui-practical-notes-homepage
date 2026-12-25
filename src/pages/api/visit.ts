import type { APIRoute } from 'astro';
import { formatCoarseRegion } from '../../lib/geo-names';
import { recordVisit } from '../../lib/analytics-store';

export const prerender = false;

const BOT_UA_RE =
  /bot|crawler|spider|slurp|bingpreview|lighthouse|headless|phantom|puppeteer|playwright|curl|wget|python-requests|go-http-client|uptime|pingdom/i;

function extractClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return (
    request.headers.get('x-real-ip') ||
    request.headers.get('cf-connecting-ip') ||
    '127.0.0.1'
  );
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const ua = request.headers.get('user-agent') || '';
    if (!ua || BOT_UA_RE.test(ua)) {
      return new Response(null, {
        status: 204,
        headers: { 'Cache-Control': 'no-store' },
      });
    }

    let rawPath = '/';
    const contentType = request.headers.get('content-type') || '';
    if (contentType.includes('application/json') || contentType.includes('text/plain')) {
      const text = await request.text();
      if (text) {
        try {
          const parsed = JSON.parse(text) as { path?: unknown };
          if (typeof parsed.path === 'string') {
            rawPath = parsed.path;
          }
        } catch {
          // Ignore malformed body, default to '/'
        }
      }
    }

    // Never track admin dashboard views
    if (rawPath.startsWith('/admin-stats') || rawPath.startsWith('/api')) {
      return new Response(null, { status: 204 });
    }

    // Coarse Country / Province ONLY from Vercel Edge headers (never city/street/ISP)
    const country =
      request.headers.get('x-vercel-ip-country') ||
      request.headers.get('cf-ipcountry');
    const region = request.headers.get('x-vercel-ip-country-region');
    const coarseRegion = formatCoarseRegion(country, region);

    // Raw IP is used strictly in-memory for an irreversible salted hash, never stored
    const ip = extractClientIp(request);

    await recordVisit({
      path: rawPath,
      coarseRegion,
      ip,
      userAgent: ua,
    });
  } catch {
    // Analytics failure should never break visitor browsing
  }

  return new Response(null, {
    status: 204,
    headers: {
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
};
