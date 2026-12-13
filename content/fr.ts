// Tous les textes du site. Contenu provisoire de la première passe : à valider avec Guy.
// Pour ajouter EN / NL, dupliquer ce fichier avec la même forme (type `Content`).

export const SITE_URL = "https://education.arlioz.be";
export const CONTACT_EMAIL = "contact@arlioz.be";
export const BOOKING_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  "Arlioz Education : appel découverte (30 min)",
)}`;

export type Tone = "green" | "blue" | "orange";

export const fr = {
  meta: {
    title: "Arlioz Education · cours, mentorat et revues de code pour jeunes développeurs",
    description:
      "Cours d'informatique, mentorat et revues de code par un architecte IT qui enseigne depuis plus de dix ans. Pour les jeunes développeurs, les écoles et les entreprises en Belgique.",
  },

  nav: {
    home: "Arlioz Education, accueil",
    badge: "Education",
    cta: "Réserver un appel",
    menu: "Menu",
    close: "Fermer",
    skip: "Aller au contenu",
    links: [
      { href: "#public", label: "Pour qui" },
      { href: "#parcours", label: "Le parcours" },
      { href: "#formats", label: "Formats" },
      { href: "#enseignant", label: "L'enseignant" },
      { href: "#faq", label: "Questions" },
      { href: "#contact", label: "Contact" },
    ],
    langs: [
      { code: "FR", label: "Français", current: true },
      { code: "EN", label: "English (bientôt)", current: false },
      { code: "NL", label: "Nederlands (binnenkort)", current: false },
    ],
  },

  hero: {
    who: "Guy Moins, enseignant et architecte IT",
    initials: "GM",
    // Deux lignes ; les segments `hl` sont mis en avant (serif italique en dégradé).
    lines: [
      [{ text: "Du premier projet aux " }, { text: "bonnes pratiques", hl: "green" as Tone }],
      [{ text: "d'un " }, { text: "développeur pro", hl: "blue" as Tone }, { text: "." }],
    ],
    sub: "Cours d'informatique, mentorat et revues de code pour les jeunes développeurs, et pour les écoles et entreprises qui les forment.",
    primary: "Réserver un appel",
    secondary: { label: "Voir le parcours", href: "#parcours" },
    proof: "Une branche d'Arlioz",
  },

  stats: [
    { value: "10+", label: "ans d'enseignement de l'informatique" },
    { value: "30", label: "ans d'expérience IT en grands groupes" },
    { value: "FR·EN·NL", label: "cours dans les trois langues" },
  ],

  audience: {
    eyebrow: "Pour qui",
    title: ["Trois publics,", "un même objectif."],
    lead: "Passer du code qui marche au code qu'une équipe peut relire, maintenir et faire évoluer.",
    items: [
      {
        tone: "green" as Tone,
        icon: "cap",
        title: "Étudiants et juniors",
        text: "Vous savez coder, mais Git, les tests, les revues de code et la structure d'un vrai projet restent flous.",
        outcome: "Un premier projet propre à montrer en entretien.",
      },
      {
        tone: "blue" as Tone,
        icon: "school",
        title: "Écoles et centres de formation",
        text: "Vous cherchez un intervenant qui enseigne depuis des années et connaît les attentes des entreprises.",
        outcome: "Des cours ou modules prêts à intégrer au cursus.",
      },
      {
        tone: "orange" as Tone,
        icon: "briefcase",
        title: "Entreprises qui accueillent des juniors",
        text: "Vos nouveaux développeurs mettent des mois à être autonomes, et vos seniors n'ont pas le temps de les encadrer.",
        outcome: "Des juniors opérationnels plus vite, sans surcharger l'équipe.",
      },
    ],
  },

  journey: {
    eyebrow: "Le parcours",
    title: ["Cinq étapes,", "du premier commit au métier."],
    lead: "Chaque étape se termine par quelque chose que vous savez faire seul.",
    outcomeLabel: "À la fin",
    steps: [
      {
        title: "Les bases solides",
        text: "Algorithmique, structures de données, lecture de code existant.",
        outcome: "Vous lisez un code inconnu sans vous perdre",
      },
      {
        title: "Le premier vrai projet",
        text: "Un projet complet, de l'idée à la mise en ligne, avec Git dès le premier jour.",
        outcome: "Un projet en ligne, avec un historique Git propre",
      },
      {
        title: "Les revues de code",
        text: "Relire et être relu : nommage, découpage, tests. Les commentaires d'un senior, ligne par ligne.",
        outcome: "Des pull requests qu'une équipe accepte",
      },
      {
        title: "Sécurité et RGPD",
        text: "Protéger les données des utilisateurs dès la conception, pas après la mise en ligne.",
        outcome: "Les bons réflexes sur les données personnelles",
      },
      {
        title: "Travailler en équipe",
        text: "Tickets, estimations, documentation, démonstrations : le quotidien d'une équipe de développement.",
        outcome: "Prêt à rejoindre une équipe dès la première semaine",
      },
    ],
  },

  formats: {
    eyebrow: "Formats",
    title: ["Trois façons", "de travailler ensemble."],
    lead: "En présentiel en Belgique ou à distance, en français, anglais ou néerlandais.",
    items: [
      {
        title: "Mentorat individuel",
        meta: "1 h par semaine · à distance",
        text: "Pour un étudiant ou un junior qui veut progresser sur son propre projet.",
        points: ["Revue de code hebdomadaire", "Objectifs fixés ensemble", "Questions par message entre les séances"],
        cta: "En parler",
        featured: false,
      },
      {
        title: "Cours et modules",
        meta: "Pour écoles et centres de formation",
        text: "Des cours d'informatique construits avec votre équipe pédagogique, avec exercices et évaluations.",
        points: ["Développement, architecture, sécurité", "Projets encadrés de fin d'année", "Supports remis à l'école"],
        cta: "Réserver un appel",
        featured: true,
      },
      {
        title: "Formation d'équipe",
        meta: "Sur mesure · en entreprise",
        text: "Pour intégrer vos juniors plus vite ou aligner une équipe sur des standards communs.",
        points: ["Standards de code et Git", "RGPD appliqué au développement", "Suivi des juniors sur plusieurs semaines"],
        cta: "En parler",
        featured: false,
      },
    ],
  },

  teacher: {
    eyebrow: "L'enseignant",
    role: "Architecte IT & expert RGPD",
    name: "Guy Moins",
    photoAlt: "Photo de Guy Moins à venir",
    bio: "Plus de trente ans dans l'IT, de la sécurité des systèmes à l'architecture, au sein de grands groupes internationaux. Il enseigne l'informatique depuis plus de dix ans et accompagne de jeunes développeurs jusqu'à leur premier poste.",
    tags: ["Enseignement", "Architecture IT", "Sécurité IT", "Conseil RGPD", "Mentorat"],
  },

  faq: {
    eyebrow: "Questions",
    title: ["Questions", "fréquentes."],
    items: [
      {
        q: "Faut-il déjà savoir coder ?",
        a: "Pour le mentorat, oui : il faut connaître au moins un langage. Pour les cours en école, le niveau est fixé avec l'équipe pédagogique.",
      },
      {
        q: "Les cours se donnent-ils en néerlandais ?",
        a: "Oui, en français, en anglais ou en néerlandais, en présentiel en Belgique ou à distance.",
      },
      {
        q: "Combien de temps dure un mentorat ?",
        a: "Trois mois en général, à raison d'une séance par semaine. Vous pouvez arrêter à la fin de chaque mois.",
      },
      {
        q: "Quel est le lien avec Arlioz ?",
        a: "Arlioz Education est la branche formation d'Arlioz. Pour un audit, des revues de code ou un lead technique dans votre équipe, voyez arlioz.be.",
      },
    ],
  },

  contact: {
    title: "Parlons de votre projet.",
    text: "Un appel de 30 minutes, gratuit. Vous décrivez votre situation, nous vous disons honnêtement si nous pouvons aider.",
    cta: "Réserver un appel",
    or: "ou écrivez à",
  },

  footer: {
    line: "Arlioz Education · une branche d'Arlioz",
    parent: { label: "arlioz.be", href: "https://arlioz.be/fr" },
  },
};

export type Content = typeof fr;
