import { type Metadata } from 'next';
import { type SiteContent } from '@/content/types';
import {
  alternatePaths,
  hreflangPaths,
  htmlLang,
  type Locale,
  localePath,
  locales,
  ogLocale,
} from './i18n';
import { site } from './site';

export function buildMetadata({
  locale,
  content,
}: {
  locale: Locale;
  content: SiteContent;
}): Metadata {
  const canonical = alternatePaths()[locale];
  const images = [
    { url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: content.meta.ogAlt },
  ];

  return {
    metadataBase: new URL(site.url),
    title: { absolute: content.meta.title },
    description: content.meta.description,
    keywords: content.meta.keywords,
    authors: [{ name: site.parent.name, url: site.parent.url }],
    creator: site.parent.name,
    publisher: site.parent.name,
    applicationName: site.name,
    alternates: { canonical, languages: hreflangPaths() },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((other) => other !== locale).map((other) => ogLocale[other]),
      url: canonical,
      title: content.meta.title,
      description: content.meta.description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: content.meta.title,
      description: content.meta.description,
      images,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

const absolute = (path: string) => `${site.url}${path}`;

/** Arlioz Education as an EducationalOrganization, part of Arlioz (same company). */
export function organizationJsonLd(locale: Locale, content: SiteContent) {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    '@id': `${site.url}/#organization`,
    name: site.name,
    url: absolute(localePath(locale)),
    logo: absolute(site.logo),
    email: site.email,
    description: content.meta.description,
    sameAs: [site.linkedin],
    parentOrganization: { '@type': 'Organization', name: site.parent.name, url: site.parent.url },
    areaServed: { '@type': 'Country', name: 'Belgium' },
    knowsLanguage: ['fr', 'en', 'nl'],
    employee: {
      '@type': 'Person',
      name: content.teacher.member.name,
      jobTitle: content.teacher.member.role,
    },
  };
}

export function websiteJsonLd(locale: Locale, content: SiteContent) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: absolute(localePath(locale)),
    name: site.name,
    description: content.meta.description,
    inLanguage: htmlLang[locale],
    publisher: { '@id': `${site.url}/#organization` },
  };
}

/** The three formats, as Service items. */
export function servicesJsonLd(content: SiteContent) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: content.formats.items.map((format, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Service',
        name: format.title,
        description: format.text,
        provider: { '@id': `${site.url}/#organization` },
        areaServed: { '@type': 'Country', name: 'Belgium' },
      },
    })),
  };
}

/** The FAQ, as FAQPage structured data (same text as the visible answers). */
export function faqJsonLd(content: SiteContent) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
