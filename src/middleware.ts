import { NextResponse, type NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { preferenceKey, readPreferences } from './lib/preferences';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

const CANONICAL_HOST = 'letnapark.com';

// The canonical hostname is the apex domain (https://letnapark.com).
// Every `www.` (and any other host alias) request is 301-redirected, so search
// signals are not split between two hostnames.
export default function middleware(request: NextRequest) {
  const host = (request.headers.get('host') || '').toLowerCase();

  if (host !== CANONICAL_HOST && (host === `www.${CANONICAL_HOST}` || host.endsWith(`.${CANONICAL_HOST}`))) {
    const url = request.nextUrl.clone();
    url.protocol = 'https';
    url.host = CANONICAL_HOST;
    url.port = '';
    return NextResponse.redirect(url, 301);
  }

  const response = intlMiddleware(request);
  // Keep the site's origin out of cross-site navigations and avoid resolving
  // third-party link hosts speculatively in the browser.
  response.headers.set('Referrer-Policy', 'same-origin');
  response.headers.set('X-DNS-Prefetch-Control', 'off');
  // The CDN inserts its own beacon after rendering. Block it before the
  // browser can fetch it, including on the page where consent is revoked.
  const { analytics } = readPreferences(request.cookies.get(preferenceKey)?.value);
  const allowAnalytics = analytics && !request.nextUrl.pathname.endsWith('/cookie-settings');
  const sources = allowAnalytics ? ' https://static.cloudflareinsights.com' : '';
  response.headers.set('Content-Security-Policy', "script-src 'self' 'unsafe-inline'" + sources);
  if (allowAnalytics) response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

export const config = {
  // Skip all paths that should not be internationalized
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
