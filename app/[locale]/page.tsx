import { type Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Audience } from '@/components/sections/Audience';
import { Contact } from '@/components/sections/Contact';
import { Faq } from '@/components/sections/Faq';
import { Formats } from '@/components/sections/Formats';
import { Hero } from '@/components/sections/Hero';
import { Path } from '@/components/sections/Path';
import { Stats } from '@/components/sections/Stats';
import { Teacher } from '@/components/sections/Teacher';
import { JsonLd } from '@/components/ui/JsonLd';
import { getContent } from '@/content';
import { isLocale } from '@/lib/i18n';
import {
  buildMetadata,
  faqJsonLd,
  organizationJsonLd,
  servicesJsonLd,
  websiteJsonLd,
} from '@/lib/seo';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildMetadata({ locale, content: getContent(locale) });
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = getContent(locale);

  return (
    <>
      <JsonLd
        data={[
          organizationJsonLd(locale, content),
          websiteJsonLd(locale, content),
          servicesJsonLd(content),
          faqJsonLd(content),
        ]}
      />
      {/* Promise → figures → who it's for → the path → the teacher → formats → objections → contact. */}
      <Hero locale={locale} content={content} />
      <Stats content={content} />
      <Audience content={content} />
      <Path content={content} />
      <Teacher content={content} />
      <Formats content={content} />
      <Faq content={content} />
      <Contact locale={locale} content={content} />
    </>
  );
}
