import { type Locale } from './i18n';

export const site = {
  name: 'Arlioz Education',
  url: 'https://education.arlioz.be',
  email: 'contact@arlioz.be',
  linkedin: 'https://www.linkedin.com/company/109215224',
  country: 'BE',
  /** Numéro d'entreprise (Banque-Carrefour des Entreprises). */
  companyNumber: 'BE 0694.716.176',
  vatId: 'BE0694716176',
  logo: '/images/logo-arlioz-512.png',
  /** Arlioz, the parent site: its legal pages cover Education (same company). */
  parent: {
    name: 'Arlioz',
    url: 'https://arlioz.be',
    legal: {
      fr: {
        home: 'https://arlioz.be/fr',
        legal: 'https://arlioz.be/fr/mentions-legales',
        privacy: 'https://arlioz.be/fr/politique-de-confidentialite',
        cookies: 'https://arlioz.be/fr/gestion-des-cookies',
      },
      en: {
        home: 'https://arlioz.be/en',
        legal: 'https://arlioz.be/en/legal-notice',
        privacy: 'https://arlioz.be/en/privacy-policy',
        cookies: 'https://arlioz.be/en/cookie-settings',
      },
      nl: {
        home: 'https://arlioz.be/nl',
        legal: 'https://arlioz.be/nl/wettelijke-vermeldingen',
        privacy: 'https://arlioz.be/nl/privacybeleid',
        cookies: 'https://arlioz.be/nl/cookiebeheer',
      },
    } satisfies Record<Locale, Record<'home' | 'legal' | 'privacy' | 'cookies', string>>,
  },
} as const;
