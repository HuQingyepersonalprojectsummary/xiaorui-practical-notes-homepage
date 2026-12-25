import crypto from 'node:crypto';
import type { APIRoute } from 'astro';
import { getAnalyticsSnapshot } from '../../lib/analytics-store';

export const prerender = false;

const AUTH_COOKIE_NAME = 'xr_stats_session';

function getConfiguredAccessKey(): { key: string | null; isLocalDefault: boolean } {
  const envKey = (process.env.STATS_ACCESS_KEY || '').trim();
  if (envKey) {
    return { key: envKey, isLocalDefault: false };
  }
  if (!process.env.VERCEL) {
    return { key: 'xiaorui-dev', isLocalDefault: true };
  }
  return { key: null, isLocalDefault: false };
}

function deriveSessionToken(accessKey: string): string {
  return crypto
    .createHmac('sha256', accessKey)
    .update('xiaorui-practical-notes-admin-stats-v1')
    .digest('hex');
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function readCookie(request: Request, name: string): string | null {
  const raw = request.headers.get('cookie');
  if (!raw) return null;
  for (const part of raw.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) {
      return decodeURIComponent(rest.join('='));
    }
  }
  return null;
}

function jsonResponse(payload: unknown, status = 200, extraHeaders?: HeadersInit) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
      ...extraHeaders,
    },
  });
}

function buildCookieHeader(token: string, maxAgeSeconds: number): string {
  const parts = [
    `${AUTH_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAgeSeconds}`,
  ];
  if (process.env.VERCEL) {
    parts.push('Secure');
  }
  return parts.join('; ');
}

export const GET: APIRoute = async ({ request }) => {
  const { key, isLocalDefault } = getConfiguredAccessKey();
  if (!key) {
    return jsonResponse(
      {
        authenticated: false,
        needsPasscodeSetup: true,
        error: '尚未在 Vercel 环境变量中配置 STATS_ACCESS_KEY 访问口令。',
      },
      503
    );
  }

  const cookieToken = readCookie(request, AUTH_COOKIE_NAME);
  const expectedToken = deriveSessionToken(key);
  if (!cookieToken || !safeEqual(cookieToken, expectedToken)) {
    return jsonResponse(
      {
        authenticated: false,
        isLocalDefault,
      },
      401
    );
  }

  const snapshot = await getAnalyticsSnapshot();
  return jsonResponse({
    authenticated: true,
    isLocalDefault,
    data: snapshot,
  });
};

export const POST: APIRoute = async ({ request }) => {
  const { key, isLocalDefault } = getConfiguredAccessKey();
  if (!key) {
    return jsonResponse(
      {
        authenticated: false,
        needsPasscodeSetup: true,
        error: '尚未在 Vercel 环境变量中配置 STATS_ACCESS_KEY 访问口令。',
      },
      503
    );
  }

  let submitted = '';
  try {
    const body = (await request.json()) as { passcode?: unknown };
    if (typeof body.passcode === 'string') {
      submitted = body.passcode.trim();
    }
  } catch {
    return jsonResponse({ authenticated: false, error: '请求格式不正确' }, 400);
  }

  if (!submitted || !safeEqual(submitted, key)) {
    return jsonResponse({ authenticated: false, error: '访问口令不正确，请重试。' }, 401);
  }

  const token = deriveSessionToken(key);
  const snapshot = await getAnalyticsSnapshot();

  return jsonResponse(
    {
      authenticated: true,
      isLocalDefault,
      data: snapshot,
    },
    200,
    {
      'Set-Cookie': buildCookieHeader(token, 60 * 60 * 24 * 14),
    }
  );
};

export const DELETE: APIRoute = async () => {
  return jsonResponse(
    { authenticated: false },
    200,
    {
      'Set-Cookie': buildCookieHeader('', 0),
    }
  );
};
