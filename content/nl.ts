import { media } from './media';
import { type SiteContent } from './types';

// Zoals op arlioz.be: « GDPR » (gebruik in Vlaanderen) en vousvoiement (« u »).

export const nl: SiteContent = {
  locale: 'nl',
  meta: {
    title: 'Lessen, mentoring en code reviews voor junior developers — Arlioz Education',
    description:
      'Lessen informatica, mentoring en code reviews door een IT-architect die al meer dan tien jaar lesgeeft. Voor junior developers, scholen en bedrijven, in België.',
    keywords: [
      'mentoring developers',
      'lessen informatica',
      'opleiding junior developer',
      'code review',
      'opleiding webontwikkeling',
      'GDPR-opleiding developers',
      'gastdocent informatica',
      'onboarding junior developers',
      'België',
      'Charleroi',
    ],
    ogAlt:
      'Arlioz Education — Van het eerste project tot de gewoonten van een professionele developer.',
    ogTagline: 'Lessen, mentoring & code reviews · België',
  },
  a11y: {
    skipToContent: 'Naar de inhoud',
    homeLink: 'Arlioz Education, home',
    backToTop: 'Arlioz Education, terug naar boven',
    languageGroup: 'Taal van de site',
    openMenu: 'Menu openen',
    closeMenu: 'Menu sluiten',
    mainNav: 'Hoofdnavigatie',
    siteMap: 'Sitemap',
    menuDialog: 'Hoofdmenu',
  },
  nav: {
    menu: 'Menu',
    close: 'Sluiten',
    sectionLabel: 'Navigatie',
    items: [
      { label: 'Voor wie', anchor: 'public', dot: 'green' },
      { label: 'Het traject', anchor: 'parcours', dot: 'green' },
      { label: 'De docent', anchor: 'enseignant', dot: 'blue' },
      { label: 'Formules', anchor: 'formats', dot: 'orange' },
      { label: 'Vragen', anchor: 'faq', dot: 'green' },
      { label: 'Contact', anchor: 'contact', dot: 'orange' },
    ],
    write: 'Schrijf ons',
    follow: 'Volgen',
    language: 'Taal',
    tagline: 'Lessen, mentoring en code reviews voor junior developers.',
    cta: 'Een gesprek boeken',
    linkedin: 'LinkedIn',
  },
  hero: {
    title: [
      { lead: 'Van het eerste project tot de ', em: 'gewoonten' },
      { lead: 'van een ', em: 'professionele developer', tail: '.' },
    ],
    lead: 'Lessen informatica, mentoring en code reviews voor junior developers, en voor de scholen en bedrijven die hen opleiden.',
    team: 'Guy Moins, docent en IT-architect',
    proof: 'De opleidingstak van Arlioz',
    callSubject: 'Arlioz Education — kennismakingsgesprek (30 min)',
    ctaPrimary: 'Een gesprek boeken',
    ctaSecondary: 'Het traject bekijken',
  },
  stats: {
    label: 'In cijfers',
    items: [
      { value: '10+', label: 'Jaar lesgeven in informatica' },
      { value: '30+', label: 'Jaar ervaring van Guy in IT en security' },
      { value: '5', label: 'Stappen, van de basis tot teamwerk' },
      { value: 'FR·EN·NL', label: 'Lessen in de drie talen' },
    ],
  },
  audience: {
    index: '01',
    label: 'Voor wie',
    title: ['Drie doelgroepen,', 'één doel.'],
    intro: 'Van code die werkt naar code die een team kan lezen, onderhouden en uitbreiden.',
    labels: { problem: 'Vandaag', result: 'Daarna' },
    items: [
      {
        accent: 'green',
        icon: 'cap',
        title: 'Studenten en juniors',
        problem:
          'U kunt programmeren, maar Git, tests, code reviews en de structuur van een echt project blijven vaag.',
        result: 'Een net eerste project dat u op een sollicitatiegesprek kunt tonen.',
        points: [
          'Mentoring op uw eigen project',
          'Code reviews, regel per regel',
          'Git, tests en projectstructuur',
        ],
        cta: {
          label: 'Over mijn project praten',
          subject: 'Arlioz Education — mentoring student / junior',
        },
      },
      {
        accent: 'blue',
        icon: 'school',
        title: 'Scholen en opleidingscentra',
        problem: 'U zoekt een docent die al jaren lesgeeft en weet wat bedrijven verwachten.',
        result: 'Lessen of modules die meteen in het curriculum passen.',
        points: [
          'Lessen opgebouwd met het onderwijsteam',
          'Oefeningen, evaluaties en lesmateriaal',
          'Begeleiding van eindwerken',
        ],
        cta: { label: 'Over een les praten', subject: 'Arlioz Education — lessen voor een school' },
      },
      {
        accent: 'orange',
        icon: 'team',
        title: 'Bedrijven die juniors aannemen',
        problem:
          'Uw nieuwe developers hebben maanden nodig om zelfstandig te werken, en uw seniors hebben geen tijd om hen te begeleiden.',
        result: 'Juniors die sneller meedraaien, zonder het team te overbelasten.',
        points: [
          'Codestandaarden en reviews',
          'GDPR toegepast op ontwikkeling',
          'Opvolging van juniors over meerdere weken',
        ],
        cta: { label: 'Over mijn team praten', subject: 'Arlioz Education — teamopleiding' },
      },
    ],
  },
  path: {
    index: '02',
    label: 'Het traject',
    title: ['Vijf stappen,', 'van de eerste commit tot het vak.'],
    intro: 'Elke stap eindigt met iets wat u zelfstandig kunt.',
    outcome: 'Op het einde',
    steps: [
      {
        title: 'Een stevige basis',
        text: 'Algoritmiek, datastructuren en bestaande code lezen: eerst begrijpen, dan schrijven.',
        outcome: 'U leest onbekende code zonder te verdwalen',
      },
      {
        title: 'Het eerste echte project',
        text: 'Een volledig project, van het idee tot de livegang, met Git vanaf de eerste dag.',
        outcome: 'Een project online, met een nette Git-geschiedenis',
      },
      {
        title: 'Code reviews',
        text: 'Nalezen en nagelezen worden: naamgeving, opbouw, tests. De opmerkingen van een senior, regel per regel.',
        outcome: 'Pull requests die een team aanvaardt',
      },
      {
        title: 'Security en GDPR',
        text: 'De gegevens van gebruikers beschermen vanaf het ontwerp, niet na de livegang.',
        outcome: 'De juiste reflexen met persoonsgegevens',
      },
      {
        title: 'Werken in een team',
        text: 'Tickets, schattingen, documentatie en demo’s: het dagelijkse werk van een ontwikkelteam.',
        outcome: 'Klaar om vanaf de eerste week in een team te starten',
      },
    ],
  },
  formats: {
    index: '04',
    label: 'Formules',
    title: ['Drie manieren', 'om samen te werken.'],
    intro: 'Ter plaatse in België of op afstand, in het Frans, Engels of Nederlands.',
    items: [
      {
        title: 'Individuele mentoring',
        meta: '1 u per week · op afstand',
        text: 'Voor een student of junior die wil groeien op een eigen project.',
        points: [
          'Elke week een code review',
          'Samen vastgelegde doelen',
          'Vragen per bericht tussen de sessies',
        ],
        cta: { label: 'Erover praten', subject: 'Arlioz Education — individuele mentoring' },
      },
      {
        title: 'Lessen en modules',
        meta: 'Scholen en opleidingscentra',
        text: 'Lessen informatica opgebouwd met uw onderwijsteam, met oefeningen en evaluaties.',
        points: [
          'Ontwikkeling, architectuur, security',
          'Begeleide eindwerken',
          'Lesmateriaal voor de school',
        ],
        cta: { label: 'Een gesprek boeken', subject: 'Arlioz Education — lessen en modules' },
        primary: true,
      },
      {
        title: 'Teamopleiding',
        meta: 'Op maat · in het bedrijf',
        text: 'Om uw juniors sneller in te werken, of een team op gemeenschappelijke standaarden af te stemmen.',
        points: [
          'Codestandaarden en Git',
          'GDPR toegepast op ontwikkeling',
          'Opvolging van juniors over meerdere weken',
        ],
        cta: { label: 'Erover praten', subject: 'Arlioz Education — teamopleiding' },
      },
    ],
  },
  teacher: {
    index: '03',
    label: 'De docent',
    title: 'Een senior die lesgeeft.',
    intro: 'U leert van iemand die dertig jaar in IT werkte, en er tien jaar over lesgaf.',
    schools: 'Scholen waar Guy lesgaf',
    member: {
      name: 'Guy Moins',
      role: 'IT-architect & GDPR-expert',
      text: 'Meer dan dertig jaar in IT, van systeembeveiliging tot architectuur, bij grote internationale groepen. Hij geeft al meer dan tien jaar les in informatica en begeleidt junior developers, van hun eerste project tot professionele gewoonten.',
      tags: ['Onderwijs', 'Mentoring', 'IT-architectuur', 'IT-security', 'GDPR-advies'],
      photo: { ...media.team.guy, alt: 'Portret van Guy Moins, docent en IT-architect bij Arlioz' },
      initials: 'GM',
    },
  },
  faq: {
    index: '05',
    label: 'Vragen',
    title: ['Veelgestelde', 'vragen.'],
    items: [
      {
        question: 'Moet ik al kunnen programmeren?',
        answer:
          'Voor mentoring wel: u kent minstens één programmeertaal. Voor lessen op school wordt het niveau met het onderwijsteam bepaald.',
      },
      {
        question: 'Worden de lessen ook in het Nederlands of Engels gegeven?',
        answer: 'Ja, in het Frans, Engels of Nederlands, ter plaatse in België of op afstand.',
      },
      {
        question: 'Hoelang duurt een mentoring?',
        answer:
          'Meestal drie maanden, met één sessie per week. U kunt aan het einde van elke maand stoppen.',
      },
      {
        question: 'Wat is de band met Arlioz?',
        answer:
          'Arlioz Education is de opleidingstak van Arlioz. Voor een audit, code reviews of een tech lead in uw team: zie arlioz.be.',
      },
    ],
  },
  contact: {
    index: '06',
    label: 'Contact',
    title: 'Laten we over uw project praten.',
    text: 'Een gratis gesprek van 30 minuten. U beschrijft uw situatie, wij zeggen u eerlijk of we kunnen helpen.',
    direct: {
      title: 'Een e-mail of een LinkedIn-bericht volstaat.',
      text: 'Vertel ons wie u bent (student, school, bedrijf) en wat u zoekt.',
      email: 'Schrijf naar contact@arlioz.be',
      linkedin: 'Contacteer ons op LinkedIn',
      subject: 'Arlioz Education — contactaanvraag',
      privacy: 'Uw gegevens dienen enkel om uw aanvraag te beantwoorden.',
      privacyLink: 'Privacybeleid',
    },
  },
  footer: {
    tagline: 'Lessen informatica, mentoring en code reviews. De opleidingstak van Arlioz.',
    navigation: 'Navigatie',
    contact: 'Contact',
    legal: 'Juridisch',
    country: 'België',
    legalNotice: 'Wettelijke vermeldingen',
    privacy: 'Privacybeleid',
    cookies: 'Cookiebeheer',
    parent: 'arlioz.be',
    copyright: '© {year} Arlioz · KBO {bce}',
    madeIn: 'Ontworpen en ontwikkeld in België',
    backToTop: 'Terug naar boven ↑',
  },
  notFound: {
    title: 'Pagina niet gevonden.',
    text: 'De pagina die u zoekt bestaat niet of is verplaatst.',
    cta: 'Terug naar home',
  },
};
