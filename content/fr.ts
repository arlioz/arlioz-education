import { media } from './media';
import { type SiteContent } from './types';

// Contenu de la première passe : publics, formats, parcours et FAQ sont à valider avec Guy.
// Tout changement de texte se fait dans les trois fichiers (fr, en, nl).

export const fr: SiteContent = {
  locale: 'fr',
  meta: {
    title: 'Cours, mentorat et revues de code pour jeunes développeurs — Arlioz Education',
    description:
      'Cours d’informatique, mentorat et revues de code par un architecte IT qui enseigne depuis plus de dix ans. Pour les jeunes développeurs, les écoles et les entreprises, en Belgique.',
    keywords: [
      'mentorat développeur',
      'cours informatique',
      'formation développeur junior',
      'revue de code',
      'formation développement web',
      'formation RGPD développeurs',
      'intervenant école informatique',
      'onboarding développeurs juniors',
      'Belgique',
      'Charleroi',
    ],
    ogAlt: 'Arlioz Education — Du premier projet aux bonnes pratiques d’un développeur pro.',
    ogTagline: 'Cours, mentorat & revues de code · Belgique',
  },
  a11y: {
    skipToContent: 'Aller au contenu',
    homeLink: 'Arlioz Education, accueil',
    backToTop: 'Arlioz Education, retour en haut de page',
    languageGroup: 'Langue du site',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    mainNav: 'Navigation principale',
    siteMap: 'Plan du site',
    menuDialog: 'Menu principal',
  },
  nav: {
    menu: 'Menu',
    close: 'Fermer',
    sectionLabel: 'Navigation',
    items: [
      { label: 'Pour qui', anchor: 'public', dot: 'green' },
      { label: 'Le parcours', anchor: 'parcours', dot: 'green' },
      { label: 'L’enseignant', anchor: 'enseignant', dot: 'blue' },
      { label: 'Formats', anchor: 'formats', dot: 'orange' },
      { label: 'Questions', anchor: 'faq', dot: 'green' },
      { label: 'Contact', anchor: 'contact', dot: 'orange' },
    ],
    write: 'Nous écrire',
    follow: 'Suivre',
    language: 'Langue',
    tagline: 'Cours, mentorat et revues de code pour les jeunes développeurs.',
    cta: 'Réserver un appel',
    linkedin: 'LinkedIn',
  },
  hero: {
    title: [
      { lead: 'Du premier projet aux ', em: 'bonnes pratiques' },
      { lead: 'd’un ', em: 'développeur pro', tail: '.' },
    ],
    lead: 'Cours d’informatique, mentorat et revues de code pour les jeunes développeurs, et pour les écoles et entreprises qui les forment.',
    team: 'Guy Moins, enseignant et architecte IT',
    proof: 'La branche formation d’Arlioz',
    callSubject: 'Arlioz Education — appel découverte (30 min)',
    ctaPrimary: 'Réserver un appel',
    ctaSecondary: 'Voir le parcours',
  },
  stats: {
    label: 'En chiffres',
    items: [
      { value: '10+', label: 'Années d’enseignement de l’informatique' },
      { value: '30+', label: 'Années d’expérience de Guy en IT et sécurité' },
      { value: '5', label: 'Étapes, des bases au travail en équipe' },
      { value: 'FR·EN·NL', label: 'Cours dans les trois langues' },
    ],
  },
  audience: {
    index: '01',
    label: 'Pour qui',
    title: ['Trois publics,', 'un même objectif.'],
    intro:
      'Passer du code qui marche au code qu’une équipe peut relire, maintenir et faire évoluer.',
    labels: { problem: 'Aujourd’hui', result: 'Après' },
    items: [
      {
        accent: 'green',
        icon: 'cap',
        title: 'Étudiants et juniors',
        problem:
          'Vous savez coder, mais Git, les tests, les revues de code et la structure d’un vrai projet restent flous.',
        result: 'Un premier projet propre, que vous pouvez montrer en entretien.',
        points: [
          'Mentorat sur votre propre projet',
          'Revues de code ligne par ligne',
          'Git, tests et structure de projet',
        ],
        cta: {
          label: 'Parler de mon projet',
          subject: 'Arlioz Education — mentorat étudiant / junior',
        },
      },
      {
        accent: 'blue',
        icon: 'school',
        title: 'Écoles et centres de formation',
        problem:
          'Vous cherchez un intervenant qui enseigne depuis des années et connaît les attentes des entreprises.',
        result: 'Des cours ou des modules prêts à intégrer au cursus.',
        points: [
          'Cours construits avec l’équipe pédagogique',
          'Exercices, évaluations et supports',
          'Encadrement des projets de fin d’année',
        ],
        cta: { label: 'Parler d’un cours', subject: 'Arlioz Education — cours pour une école' },
      },
      {
        accent: 'orange',
        icon: 'team',
        title: 'Entreprises qui accueillent des juniors',
        problem:
          'Vos nouveaux développeurs mettent des mois à être autonomes, et vos seniors n’ont pas le temps de les encadrer.',
        result: 'Des juniors opérationnels plus vite, sans surcharger l’équipe.',
        points: [
          'Standards de code et revues',
          'RGPD appliqué au développement',
          'Suivi des juniors sur plusieurs semaines',
        ],
        cta: { label: 'Parler de mon équipe', subject: 'Arlioz Education — formation d’équipe' },
      },
    ],
  },
  path: {
    index: '02',
    label: 'Le parcours',
    title: ['Cinq étapes,', 'du premier commit au métier.'],
    intro: 'Chaque étape se termine par quelque chose que vous savez faire seul.',
    outcome: 'À la fin',
    steps: [
      {
        title: 'Les bases solides',
        text: 'Algorithmique, structures de données et lecture de code existant : comprendre avant d’écrire.',
        outcome: 'Vous lisez un code inconnu sans vous perdre',
      },
      {
        title: 'Le premier vrai projet',
        text: 'Un projet complet, de l’idée à la mise en ligne, avec Git dès le premier jour.',
        outcome: 'Un projet en ligne, avec un historique Git propre',
      },
      {
        title: 'Les revues de code',
        text: 'Relire et être relu : nommage, découpage, tests. Les commentaires d’un senior, ligne par ligne.',
        outcome: 'Des pull requests qu’une équipe accepte',
      },
      {
        title: 'Sécurité et RGPD',
        text: 'Protéger les données des utilisateurs dès la conception, pas après la mise en ligne.',
        outcome: 'Les bons réflexes sur les données personnelles',
      },
      {
        title: 'Travailler en équipe',
        text: 'Tickets, estimations, documentation et démonstrations : le quotidien d’une équipe de développement.',
        outcome: 'Prêt à rejoindre une équipe dès la première semaine',
      },
    ],
  },
  formats: {
    index: '04',
    label: 'Formats',
    title: ['Trois façons', 'de travailler ensemble.'],
    intro: 'En présentiel en Belgique ou à distance, en français, en anglais ou en néerlandais.',
    items: [
      {
        title: 'Mentorat individuel',
        meta: '1 h par semaine · à distance',
        text: 'Pour un étudiant ou un junior qui veut progresser sur son propre projet.',
        points: [
          'Une revue de code chaque semaine',
          'Des objectifs fixés ensemble',
          'Vos questions par message entre les séances',
        ],
        cta: { label: 'En parler', subject: 'Arlioz Education — mentorat individuel' },
      },
      {
        title: 'Cours et modules',
        meta: 'Écoles et centres de formation',
        text: 'Des cours d’informatique construits avec votre équipe pédagogique, avec exercices et évaluations.',
        points: [
          'Développement, architecture, sécurité',
          'Projets encadrés de fin d’année',
          'Supports remis à l’école',
        ],
        cta: { label: 'Réserver un appel', subject: 'Arlioz Education — cours et modules' },
        primary: true,
      },
      {
        title: 'Formation d’équipe',
        meta: 'Sur mesure · en entreprise',
        text: 'Pour intégrer vos juniors plus vite, ou aligner une équipe sur des standards communs.',
        points: [
          'Standards de code et Git',
          'RGPD appliqué au développement',
          'Suivi des juniors sur plusieurs semaines',
        ],
        cta: { label: 'En parler', subject: 'Arlioz Education — formation d’équipe' },
      },
    ],
  },
  teacher: {
    index: '03',
    label: 'L’enseignant',
    title: 'Un senior qui enseigne.',
    intro:
      'Vous apprenez avec quelqu’un qui a passé trente ans dans l’IT, et dix à le transmettre.',
    schools: 'Écoles où Guy a enseigné',
    member: {
      name: 'Guy Moins',
      role: 'Architecte IT & expert RGPD',
      text: 'Plus de trente ans dans l’IT, de la sécurité des systèmes à l’architecture, au sein de grands groupes internationaux. Il enseigne l’informatique depuis plus de dix ans et accompagne de jeunes développeurs, du premier projet aux bonnes pratiques professionnelles.',
      tags: ['Enseignement', 'Mentorat', 'Architecture IT', 'Sécurité IT', 'Conseil RGPD'],
      photo: {
        ...media.team.guy,
        alt: 'Portrait de Guy Moins, enseignant et architecte IT chez Arlioz',
      },
      initials: 'GM',
    },
  },
  faq: {
    index: '05',
    label: 'Questions',
    title: ['Questions', 'fréquentes.'],
    items: [
      {
        question: 'Faut-il déjà savoir coder ?',
        answer:
          'Pour le mentorat, oui : il faut connaître au moins un langage. Pour les cours en école, le niveau est fixé avec l’équipe pédagogique.',
      },
      {
        question: 'Les cours se donnent-ils en néerlandais ou en anglais ?',
        answer:
          'Oui, en français, en anglais ou en néerlandais, en présentiel en Belgique ou à distance.',
      },
      {
        question: 'Combien de temps dure un mentorat ?',
        answer:
          'Trois mois en général, à raison d’une séance par semaine. Vous pouvez arrêter à la fin de chaque mois.',
      },
      {
        question: 'Quel est le lien avec Arlioz ?',
        answer:
          'Arlioz Education est la branche formation d’Arlioz. Pour un audit, des revues de code ou un lead technique dans votre équipe, voyez arlioz.be.',
      },
    ],
  },
  contact: {
    index: '06',
    label: 'Contact',
    title: 'Parlons de votre projet.',
    text: 'Un appel de 30 minutes, gratuit. Vous décrivez votre situation, nous vous disons honnêtement si nous pouvons aider.',
    direct: {
      title: 'Un e-mail ou un message LinkedIn suffit.',
      text: 'Dites-nous qui vous êtes (étudiant, école, entreprise) et ce que vous cherchez.',
      email: 'Écrire à contact@arlioz.be',
      linkedin: 'Nous contacter sur LinkedIn',
      subject: 'Arlioz Education — demande de contact',
      privacy: 'Vos données servent uniquement à répondre à votre demande.',
      privacyLink: 'Politique de confidentialité',
    },
  },
  footer: {
    tagline: 'Cours d’informatique, mentorat et revues de code. La branche formation d’Arlioz.',
    navigation: 'Navigation',
    contact: 'Contact',
    legal: 'Légal',
    country: 'Belgique',
    legalNotice: 'Mentions légales',
    privacy: 'Politique de confidentialité',
    cookies: 'Gestion des cookies',
    parent: 'arlioz.be',
    copyright: '© {year} Arlioz · BCE {bce}',
    madeIn: 'Conçu et développé en Belgique',
    backToTop: 'Retour en haut ↑',
  },
  notFound: {
    title: 'Page introuvable.',
    text: 'La page que vous cherchez n’existe pas ou a été déplacée.',
    cta: 'Retour à l’accueil',
  },
};
