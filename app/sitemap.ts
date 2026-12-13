import { type MetadataRoute } from 'next';
import { alternatePaths, defaultLocale, hreflangPaths, locales } from '@/lib/i18n';
import { site } from '@/lib/site';

const lastModified = new Date('2026-12-13');

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = alternatePaths();
  const languages = hreflangPaths(site.url);
  return locales.map((locale) => ({
    url: `${site.url}${paths[locale]}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: locale === defaultLocale ? 1 : 0.9,
    alternates: { languages },
  }));
}
