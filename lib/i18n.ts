export const locales = ['fr', 'en', 'nl'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fr';

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && (locales as readonly string[]).includes(value);
}

/** Public path of the home page in a locale (the site is a single page per language). */
export function localePath(locale: Locale): string {
  return `/${locale}`;
}

/** Same page in every locale, used for hreflang + the language switch. */
export function alternatePaths(): Record<Locale, string> {
  return { fr: localePath('fr'), en: localePath('en'), nl: localePath('nl') };
}

/**
 * The hreflang map: one entry per language, plus `x-default` on the French page.
 * `base` is the site origin where absolute URLs are needed (the sitemap).
 */
export function hreflangPaths(base = ''): Record<string, string> {
  const paths = alternatePaths();
  const languages: Record<string, string> = {};
  for (const locale of locales) languages[htmlLang[locale]] = `${base}${paths[locale]}`;
  languages['x-default'] = `${base}${paths[defaultLocale]}`;
  return languages;
}

/** Maps a public pathname to the same page in another locale (here, always its home). */
export function switchLocalePath(_pathname: string, target: Locale): string {
  return localePath(target);
}

export const ogLocale: Record<Locale, string> = { fr: 'fr_BE', en: 'en_GB', nl: 'nl_BE' };
export const htmlLang: Record<Locale, string> = { fr: 'fr-BE', en: 'en', nl: 'nl-BE' };
