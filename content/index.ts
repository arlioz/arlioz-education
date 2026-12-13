import { type Locale } from '@/lib/i18n';
import { en } from './en';
import { fr } from './fr';
import { nl } from './nl';
import { type SiteContent } from './types';

const content: Record<Locale, SiteContent> = { fr, en, nl };

export function getContent(locale: Locale): SiteContent {
  return content[locale];
}

export type { SiteContent } from './types';
