import { media } from './media';
import { type SiteContent } from './types';

export const en: SiteContent = {
  locale: 'en',
  meta: {
    title: 'Courses, mentoring and code reviews for junior developers — Arlioz Education',
    description:
      'Computer science courses, mentoring and code reviews by an IT architect who has taught for over ten years. For junior developers, schools and companies, in Belgium.',
    keywords: [
      'developer mentoring',
      'computer science courses',
      'junior developer training',
      'code review',
      'web development training',
      'GDPR training for developers',
      'computer science lecturer',
      'junior developer onboarding',
      'Belgium',
      'Charleroi',
    ],
    ogAlt: 'Arlioz Education — From the first project to the habits of a professional developer.',
    ogTagline: 'Courses, mentoring & code reviews · Belgium',
  },
  a11y: {
    skipToContent: 'Skip to content',
    homeLink: 'Arlioz Education, home',
    backToTop: 'Arlioz Education, back to top',
    languageGroup: 'Site language',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mainNav: 'Main navigation',
    siteMap: 'Site map',
    menuDialog: 'Main menu',
  },
  nav: {
    menu: 'Menu',
    close: 'Close',
    sectionLabel: 'Navigation',
    items: [
      { label: 'Who it’s for', anchor: 'public', dot: 'green' },
      { label: 'The path', anchor: 'parcours', dot: 'green' },
      { label: 'The teacher', anchor: 'enseignant', dot: 'blue' },
      { label: 'Formats', anchor: 'formats', dot: 'orange' },
      { label: 'Questions', anchor: 'faq', dot: 'green' },
      { label: 'Contact', anchor: 'contact', dot: 'orange' },
    ],
    write: 'Write to us',
    follow: 'Follow',
    language: 'Language',
    tagline: 'Courses, mentoring and code reviews for junior developers.',
    cta: 'Book a call',
    linkedin: 'LinkedIn',
  },
  hero: {
    title: [
      { lead: 'From the first project to the ', em: 'habits' },
      { lead: 'of a ', em: 'professional developer', tail: '.' },
    ],
    lead: 'Computer science courses, mentoring and code reviews for junior developers, and for the schools and companies that train them.',
    team: 'Guy Moins, teacher and IT architect',
    proof: 'The training branch of Arlioz',
    callSubject: 'Arlioz Education — discovery call (30 min)',
    ctaPrimary: 'Book a call',
    ctaSecondary: 'See the path',
  },
  stats: {
    label: 'Key figures',
    items: [
      { value: '10+', label: 'Years teaching computer science' },
      { value: '30+', label: 'Years of Guy’s experience in IT and security' },
      { value: '5', label: 'Steps, from the basics to teamwork' },
      { value: 'FR·EN·NL', label: 'Courses in all three languages' },
    ],
  },
  audience: {
    index: '01',
    label: 'Who it’s for',
    title: ['Three audiences,', 'one goal.'],
    intro: 'Going from code that works to code a team can read, maintain and extend.',
    labels: { problem: 'Today', result: 'After' },
    items: [
      {
        accent: 'green',
        icon: 'cap',
        title: 'Students and juniors',
        problem:
          'You can code, but Git, tests, code reviews and the structure of a real project are still unclear.',
        result: 'A clean first project you can show in a job interview.',
        points: [
          'Mentoring on your own project',
          'Line-by-line code reviews',
          'Git, tests and project structure',
        ],
        cta: {
          label: 'Talk about my project',
          subject: 'Arlioz Education — student / junior mentoring',
        },
      },
      {
        accent: 'blue',
        icon: 'school',
        title: 'Schools and training centres',
        problem:
          'You are looking for a lecturer who has taught for years and knows what companies expect.',
        result: 'Courses or modules ready to fit into your curriculum.',
        points: [
          'Courses built with your teaching team',
          'Exercises, assessments and materials',
          'Supervision of final-year projects',
        ],
        cta: { label: 'Talk about a course', subject: 'Arlioz Education — course for a school' },
      },
      {
        accent: 'orange',
        icon: 'team',
        title: 'Companies hiring juniors',
        problem:
          'Your new developers take months to become autonomous, and your seniors have no time to coach them.',
        result: 'Juniors who contribute sooner, without overloading the team.',
        points: [
          'Code standards and reviews',
          'GDPR applied to development',
          'Follow-up of juniors over several weeks',
        ],
        cta: { label: 'Talk about my team', subject: 'Arlioz Education — team training' },
      },
    ],
  },
  path: {
    index: '02',
    label: 'The path',
    title: ['Five steps,', 'from the first commit to the job.'],
    intro: 'Each step ends with something you can do on your own.',
    outcome: 'By the end',
    steps: [
      {
        title: 'Solid foundations',
        text: 'Algorithms, data structures and reading existing code: understand before you write.',
        outcome: 'You can read unfamiliar code without getting lost',
      },
      {
        title: 'The first real project',
        text: 'A complete project, from the idea to going live, with Git from day one.',
        outcome: 'A live project with a clean Git history',
      },
      {
        title: 'Code reviews',
        text: 'Reviewing and being reviewed: naming, structure, tests. A senior’s comments, line by line.',
        outcome: 'Pull requests a team accepts',
      },
      {
        title: 'Security and GDPR',
        text: 'Protecting users’ data from the design stage, not after going live.',
        outcome: 'The right habits with personal data',
      },
      {
        title: 'Working in a team',
        text: 'Tickets, estimates, documentation and demos: the daily life of a development team.',
        outcome: 'Ready to join a team from the first week',
      },
    ],
  },
  formats: {
    index: '04',
    label: 'Formats',
    title: ['Three ways', 'to work together.'],
    intro: 'In person in Belgium or remotely, in French, English or Dutch.',
    items: [
      {
        title: 'One-to-one mentoring',
        meta: '1 h per week · remote',
        text: 'For a student or a junior who wants to grow on their own project.',
        points: [
          'A code review every week',
          'Goals set together',
          'Questions by message between sessions',
        ],
        cta: { label: 'Let’s talk', subject: 'Arlioz Education — one-to-one mentoring' },
      },
      {
        title: 'Courses and modules',
        meta: 'Schools and training centres',
        text: 'Computer science courses built with your teaching team, with exercises and assessments.',
        points: [
          'Development, architecture, security',
          'Supervised final-year projects',
          'Materials handed over to the school',
        ],
        cta: { label: 'Book a call', subject: 'Arlioz Education — courses and modules' },
        primary: true,
      },
      {
        title: 'Team training',
        meta: 'Tailored · on site',
        text: 'To bring your juniors up to speed faster, or align a team on shared standards.',
        points: [
          'Code standards and Git',
          'GDPR applied to development',
          'Follow-up of juniors over several weeks',
        ],
        cta: { label: 'Let’s talk', subject: 'Arlioz Education — team training' },
      },
    ],
  },
  teacher: {
    index: '03',
    label: 'The teacher',
    title: 'A senior who teaches.',
    intro: 'You learn with someone who spent thirty years in IT, and ten passing it on.',
    schools: 'Schools where Guy has taught',
    member: {
      name: 'Guy Moins',
      role: 'IT architect & GDPR expert',
      text: 'Over thirty years in IT, from systems security to architecture, in large international companies. He has taught computer science for over ten years and coaches junior developers, from their first project to professional habits.',
      tags: ['Teaching', 'Mentoring', 'IT architecture', 'IT security', 'GDPR consulting'],
      photo: {
        ...media.team.guy,
        alt: 'Portrait of Guy Moins, teacher and IT architect at Arlioz',
      },
      initials: 'GM',
    },
  },
  faq: {
    index: '05',
    label: 'Questions',
    title: ['Frequently asked', 'questions.'],
    items: [
      {
        question: 'Do I need to know how to code already?',
        answer:
          'For mentoring, yes: you should know at least one language. For school courses, the level is set with the teaching team.',
      },
      {
        question: 'Are courses available in Dutch or English?',
        answer: 'Yes, in French, English or Dutch, in person in Belgium or remotely.',
      },
      {
        question: 'How long does mentoring last?',
        answer:
          'Usually three months, with one session a week. You can stop at the end of each month.',
      },
      {
        question: 'How does this relate to Arlioz?',
        answer:
          'Arlioz Education is the training branch of Arlioz. For an audit, code reviews or a tech lead in your team, see arlioz.be.',
      },
    ],
  },
  contact: {
    index: '06',
    label: 'Contact',
    title: 'Let’s talk about your project.',
    text: 'A free 30-minute call. You describe your situation, we tell you honestly whether we can help.',
    direct: {
      title: 'An e-mail or a LinkedIn message is all it takes.',
      text: 'Tell us who you are (student, school, company) and what you are looking for.',
      email: 'Write to contact@arlioz.be',
      linkedin: 'Contact us on LinkedIn',
      subject: 'Arlioz Education — contact request',
      privacy: 'Your data is used only to answer your request.',
      privacyLink: 'Privacy policy',
    },
  },
  footer: {
    tagline: 'Computer science courses, mentoring and code reviews. The training branch of Arlioz.',
    navigation: 'Navigation',
    contact: 'Contact',
    legal: 'Legal',
    country: 'Belgium',
    legalNotice: 'Legal notice',
    privacy: 'Privacy policy',
    cookies: 'Cookie settings',
    parent: 'arlioz.be',
    copyright: '© {year} Arlioz · BCE {bce}',
    madeIn: 'Designed and built in Belgium',
    backToTop: 'Back to top ↑',
  },
  notFound: {
    title: 'Page not found.',
    text: 'The page you are looking for does not exist or has moved.',
    cta: 'Back to home',
  },
};
