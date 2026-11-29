// Note: vue-i18n reserves the characters { } @ $ |, so emails and URLs are kept out of messages.
const en = {
  meta: {
    siteName: 'Arthur Douillard',
    home: {
      title: 'Arthur Douillard, Java / Spring Boot & Vue developer',
      description:
        'Freelance developer near Nantes, France, and remote: custom web applications in Java, Spring Boot and Vue, with close attention to code quality.',
    },
    projects: {
      title: 'Projects',
      description:
        'Two detailed projects: Le Temps d’un Jeu, a rental application in production, and Spinach, a personal expense-tracking prototype.',
    },
    'project-ltdj': {
      title: 'Le Temps d’un Jeu, case study',
      description:
        'Storefront, catalogue, ordering and administration portal for a wooden game rental business. Vue, Spring and PostgreSQL.',
    },
    'project-spinach': {
      title: 'Spinach, case study',
      description:
        'Personal prototype to view subscriptions and categorise expenses. Spring Boot and Flutter.',
    },
    services: {
      title: 'Services',
      description:
        'Custom web applications, maintenance and evolution, redesign. Clean architecture, tests and maintainable code.',
    },
    about: {
      title: 'About',
      description:
        'Java developer at Sopra Steria for 5 years, now starting my own web application development business.',
    },
    contact: {
      title: 'Contact',
      description:
        'Tell me about your project by email. Available evenings and weekends, reply within 2 days.',
    },
    legal: {
      title: 'Legal notice and privacy',
      description: 'Legal notice for arthurdouillard.eu and privacy policy.',
    },
    notFound: {
      title: 'Page not found',
      description: 'The requested page does not exist.',
    },
  },
  a11y: {
    skip: 'Skip to content',
    mainNav: 'Main navigation',
    footerNav: 'Footer navigation',
    menu: 'Menu',
    newTab: '(new tab)',
  },
  nav: {
    home: 'Home',
    projects: 'Projects',
    services: 'Services',
    about: 'About',
    contact: 'Contact',
    legal: 'Legal notice',
  },
  common: {
    availability: 'Available evenings and weekends, reply within 2 days.',
    zone: 'Remote or near Nantes, France.',
    contactMe: 'Contact me',
    writeMe: 'Write to me',
    seeProjects: 'See the projects',
    availableTag: 'Available evenings and weekends',
  },
  hero: {
    eyebrow: 'Independent developer',
    title: 'Java / Spring Boot & Vue developer',
    value:
      'I build custom web applications for small businesses, associations and project founders: clean, tested code that is easy to evolve.',
  },
  home: {
    projectsTitle: 'Projects',
    projectsIntro: 'A client project in production and a personal prototype.',
    allProjects: 'All projects',
    servicesTitle: 'Services',
    servicesIntro: 'Build, evolve or redesign your web application.',
    allServices: 'Service details',
    aboutTitle: 'About',
    aboutText:
      'A Java developer at Sopra Steria for 5 years, I have worked on high-volume applications for large public-sector organisations. I bring the same quality standards to your projects.',
    aboutLink: 'My background',
    ctaTitle: 'Have a project in mind?',
    ctaText: 'Describe what you need in a few lines. I will reply within 2 days.',
  },
  projects: {
    title: 'Projects',
    intro:
      'Each project is presented as it is: its context, the technical choices and its current state.',
    kind: { client: 'Client project', personal: 'Personal project' },
    status: { production: 'In production', prototype: 'Prototype' },
    readCase: 'Read the case study',
    caseStudy: 'Case study',
    visual: 'Project visual coming soon',
    back: 'Back to projects',
    sections: {
      context: 'Context and problem',
      solution: 'Solution',
      features: 'Features',
      stack: 'Stack',
      challenge: 'Technical challenge',
      status: 'Project status',
      screenshots: 'Screenshots',
    },
    demo: 'Visit the site',
    privateRepo: 'Private source code.',
    noDemo: 'No public demo or published source code.',
  },
  services: {
    title: 'Services',
    intro:
      'I build web applications with Java, Spring Boot and Vue, with one priority: code that can evolve with confidence.',
    offerTitle: 'What I offer',
    qualityTitle: 'A focus on quality',
    audienceTitle: 'Who it is for',
    rateTitle: 'Rate',
    rate: 'Daily rate: €{rate}',
    onQuote: 'On quote',
    rateNote: 'A detailed quote is provided for each project.',
    availabilityTitle: 'Availability',
  },
  about: {
    title: 'About',
    intro: 'Arthur Douillard, Java / Spring Boot & Vue developer.',
    photo: 'Portrait of Arthur Douillard',
    careerTitle: 'Background',
    skillsTitle: 'Skills',
    workflowTitle: 'How I work',
  },
  contact: {
    title: 'Contact',
    intro: 'The simplest way is to send me an email describing your project in a few lines.',
    emailLabel: 'Email',
    elsewhere: 'Elsewhere',
  },
  legal: {
    title: 'Legal notice and privacy',
    publisherTitle: 'Publisher',
    publisherStatus: 'Sole trader (French micro-entrepreneur)',
    siret: 'SIRET',
    address: 'Address',
    email: 'Email',
    director: 'Publication director',
    vat: 'VAT not applicable, article 293 B of the French General Tax Code.',
    hostTitle: 'Hosting provider',
    ipTitle: 'Intellectual property',
    ipText:
      'The texts and graphic elements on this site belong to Arthur Douillard unless stated otherwise. Reproduction without permission is prohibited.',
    privacyTitle: 'Privacy',
    privacyData:
      'This site collects no personal data. There is no form, no user account and no cookie.',
    privacyStats:
      'Traffic is measured with Umami, a self-hosted, cookie-free analytics tool. It counts visits and their duration in aggregate, without identifying visitors. No consent banner is therefore needed.',
    privacyContact:
      'If you email me, your message is only used to reply to you and is not shared with anyone.',
  },
  notFound: {
    title: 'Page not found',
    text: 'The page you are looking for does not exist or has moved.',
    back: 'Back to home',
  },
  footer: {
    tagline: 'Java / Spring Boot & Vue developer',
  },
}

export default en
export type Messages = typeof en
