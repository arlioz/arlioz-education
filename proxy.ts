import { type NextRequest, NextResponse } from 'next/server';
import { defaultLocale, isLocale, type Locale, locales } from '@/lib/i18n';

function detectLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;
  const preferred = acceptLanguage
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=');
      return { tag: (tag ?? '').toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { tag } of preferred) {
    const match = locales.find((locale) => tag.startsWith(locale));
    if (match) return match;
  }
  return defaultLocale;
}

/** Redirects `/` (and any path without a locale) to /fr, /en or /nl from Accept-Language. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, first] = pathname.split('/');
  if (isLocale(first)) return NextResponse.next();

  const locale = detectLocale(request.headers.get('accept-language'));
  const url = request.nextUrl.clone();
  url.pathname = pathname === '/' ? `/${locale}` : `/${locale}${pathname}`;
  return NextResponse.redirect(url, 307);
}

export const config = {
  matcher: ['/((?!_next|_vercel|api|images|.*\..*).*)'],
};
