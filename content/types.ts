import { type Locale } from '@/lib/i18n';

/** Brand colour code. On Education, green (passing on knowledge) leads; orange stays the action colour. */
export type Accent = 'orange' | 'blue' | 'green';

export interface NavItem {
  label: string;
  /** Hash on the home page (e.g. `parcours`). */
  anchor: string;
  dot: Accent;
}

/** A mailto link with a pre-filled subject, for a given topic. */
export interface ContactLink {
  label: string;
  subject: string;
}

/** One audience of the « Pour qui » section, read as today → after (like the Expertises cards of arlioz.be). */
export interface AudienceCard {
  accent: Accent;
  icon: 'cap' | 'school' | 'team';
  title: string;
  problem: string;
  result: string;
  points: string[];
  cta: ContactLink;
}

/** One step of the learning path, with what the learner can do at the end of it. */
export interface PathStep {
  title: string;
  text: string;
  outcome: string;
}

/** One way to work together (Formats section). */
export interface Format {
  title: string;
  /** Short facts next to the title (rhythm, audience). */
  meta?: string;
  text: string;
  points: string[];
  cta: ContactLink;
  /** The highlighted format: orange accents and the primary button. */
  primary?: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
  text: string;
  tags: string[];
  photo?: { src: string; width: number; height: number; alt: string };
  initials: string;
  /** What the member does today, shown under the text. */
  now?: string;
}

export interface SiteContent {
  locale: Locale;
  meta: {
    title: string;
    description: string;
    keywords: string[];
    ogAlt: string;
    ogTagline: string;
  };
  a11y: {
    skipToContent: string;
    homeLink: string;
    backToTop: string;
    languageGroup: string;
    openMenu: string;
    closeMenu: string;
    mainNav: string;
    siteMap: string;
    menuDialog: string;
  };
  nav: {
    menu: string;
    close: string;
    items: NavItem[];
    sectionLabel: string;
    write: string;
    follow: string;
    language: string;
    tagline: string;
    cta: string;
    linkedin: string;
  };
  hero: {
    /** One entry per line: `lead` in the display face, `em` in italic serif (green, then blue). */
    title: { lead: string; em: string; tail?: string }[];
    lead: string;
    /** Next to Guy's portrait, above the title; links to the teacher section. */
    team: string;
    /** Under the buttons. */
    proof: string;
    /** Pre-filled subject of the discovery-call e-mail (header and hero buttons). */
    callSubject: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  /** Key figures under the hero. */
  stats: {
    label: string;
    items: { value: string; label: string }[];
  };
  audience: {
    index: string;
    label: string;
    title: [string, string];
    intro: string;
    /** Today → after on each card, read by screen readers (shown as an arrow). */
    labels: { problem: string; result: string };
    items: AudienceCard[];
  };
  path: {
    index: string;
    label: string;
    title: [string, string];
    intro: string;
    outcome: string;
    steps: PathStep[];
  };
  formats: {
    index: string;
    label: string;
    title: [string, string];
    intro: string;
    items: Format[];
  };
  teacher: {
    index: string;
    label: string;
    title: string;
    intro: string;
    /** Label of the row of school logos under the card. */
    schools: string;
    member: TeamMember;
  };
  faq: {
    index: string;
    label: string;
    title: [string, string];
    items: { question: string; answer: string }[];
  };
  contact: {
    index: string;
    label: string;
    title: string;
    text: string;
    direct: {
      title: string;
      text: string;
      email: string;
      linkedin: string;
      subject: string;
      privacy: string;
      privacyLink: string;
    };
  };
  footer: {
    tagline: string;
    navigation: string;
    contact: string;
    legal: string;
    country: string;
    legalNotice: string;
    privacy: string;
    cookies: string;
    /** Link to the main site. */
    parent: string;
    copyright: string;
    madeIn: string;
    backToTop: string;
  };
  notFound: { title: string; text: string; cta: string };
}
