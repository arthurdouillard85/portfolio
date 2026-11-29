// Note: vue-i18n reserves the characters { } @ $ |, so emails and URLs are kept out of messages.
const fr = {
  meta: {
    siteName: 'Arthur Douillard',
    home: {
      title: 'Arthur Douillard, développeur Java / Spring Boot & Vue',
      description:
        'Développeur freelance près de Nantes et à distance : applications web sur mesure en Java, Spring Boot et Vue, avec une attention particulière à la qualité du code.',
    },
    projects: {
      title: 'Projets',
      description:
        'Deux projets détaillés : Le Temps d’un Jeu, application de location en production, et Spinach, prototype personnel de suivi des dépenses.',
    },
    'project-ltdj': {
      title: 'Le Temps d’un Jeu, étude de cas',
      description:
        'Vitrine, catalogue, commande et portail d’administration pour une entreprise de location de jeux en bois. Vue, Spring et PostgreSQL.',
    },
    'project-spinach': {
      title: 'Spinach, étude de cas',
      description:
        'Prototype personnel pour visualiser ses abonnements et catégoriser ses dépenses. Spring Boot et Flutter.',
    },
    services: {
      title: 'Services',
      description:
        'Applications web sur mesure, maintenance et évolution, refonte. Clean architecture, tests et code maintenable.',
    },
    about: {
      title: 'À propos',
      description:
        'Développeur Java chez Sopra Steria depuis 5 ans, je lance ma micro-entreprise de développement d’applications web.',
    },
    contact: {
      title: 'Contact',
      description:
        'Parlez-moi de votre projet par e-mail. Disponible les soirs et week-ends, réponse sous 2 jours.',
    },
    legal: {
      title: 'Mentions légales et confidentialité',
      description: 'Mentions légales du site arthurdouillard.eu et politique de confidentialité.',
    },
    notFound: {
      title: 'Page introuvable',
      description: 'La page demandée n’existe pas.',
    },
  },
  a11y: {
    skip: 'Aller au contenu',
    mainNav: 'Navigation principale',
    footerNav: 'Navigation du pied de page',
    menu: 'Menu',
    language: 'Langue',
    newTab: '(nouvel onglet)',
  },
  nav: {
    home: 'Accueil',
    projects: 'Projets',
    services: 'Services',
    about: 'À propos',
    contact: 'Contact',
    legal: 'Mentions légales',
  },
  common: {
    availability: 'Disponible les soirs et week-ends, réponse sous 2 jours.',
    zone: 'À distance ou près de Nantes.',
    contactMe: 'Me contacter',
    writeMe: 'M’écrire',
    seeProjects: 'Voir les projets',
    availableTag: 'Disponible soirs et week-ends',
  },
  hero: {
    eyebrow: 'Développeur indépendant',
    title: 'Développeur Java / Spring Boot & Vue',
    value:
      'Je conçois des applications web sur mesure pour les TPE, les PME, les associations et les porteurs de projet : un code propre, testé et facile à faire évoluer.',
  },
  home: {
    projectsTitle: 'Projets',
    projectsIntro: 'Un projet client en production et un prototype personnel.',
    allProjects: 'Tous les projets',
    servicesTitle: 'Services',
    servicesIntro: 'Créer, faire évoluer ou refondre votre application web.',
    allServices: 'Détail des services',
    aboutTitle: 'À propos',
    aboutText:
      'Développeur Java chez Sopra Steria depuis 5 ans, j’ai travaillé sur des applications à forte volumétrie pour de grands comptes du secteur public. J’apporte la même exigence de qualité à vos projets.',
    aboutLink: 'Mon parcours',
    ctaTitle: 'Un projet en tête ?',
    ctaText: 'Décrivez-moi votre besoin en quelques lignes. Je vous réponds sous 2 jours.',
  },
  projects: {
    title: 'Projets',
    intro:
      'Chaque projet est présenté tel qu’il est : son contexte, les choix techniques et son état actuel.',
    kind: { client: 'Projet client', personal: 'Projet personnel' },
    status: { production: 'En production', prototype: 'Prototype' },
    readCase: 'Lire l’étude de cas',
    caseStudy: 'Étude de cas',
    visual: 'Visuel du projet à venir',
    back: 'Retour aux projets',
    sections: {
      context: 'Contexte et problème',
      solution: 'Solution',
      features: 'Fonctionnalités',
      stack: 'Stack',
      challenge: 'Défi technique',
      status: 'État du projet',
      screenshots: 'Captures',
    },
    demo: 'Voir le site',
    privateRepo: 'Code source privé.',
    noDemo: 'Pas de démo publique ni de code source publié.',
  },
  services: {
    title: 'Services',
    intro:
      'Je développe des applications web en Java, Spring Boot et Vue, avec une priorité : un code que l’on peut faire évoluer sereinement.',
    offerTitle: 'Ce que je propose',
    qualityTitle: 'Une attention à la qualité',
    audienceTitle: 'Pour qui',
    rateTitle: 'Tarif',
    rate: 'TJM : {rate} €',
    onQuote: 'Sur devis',
    rateNote: 'Un devis détaillé est établi pour chaque projet.',
    availabilityTitle: 'Disponibilité',
  },
  about: {
    title: 'À propos',
    intro: 'Arthur Douillard, développeur Java / Spring Boot & Vue.',
    photo: 'Photo à venir : portrait d’Arthur Douillard',
    careerTitle: 'Parcours',
    skillsTitle: 'Compétences',
    workflowTitle: 'Ma façon de travailler',
  },
  contact: {
    title: 'Contact',
    intro: 'Le plus simple est de m’écrire un e-mail en décrivant votre projet en quelques lignes.',
    emailLabel: 'E-mail',
    elsewhere: 'Ailleurs',
  },
  legal: {
    title: 'Mentions légales et confidentialité',
    publisherTitle: 'Éditeur du site',
    publisherStatus: 'Entrepreneur individuel (micro-entrepreneur)',
    siret: 'SIRET',
    address: 'Adresse',
    email: 'E-mail',
    director: 'Directeur de la publication',
    vat: 'TVA non applicable, article 293 B du CGI.',
    hostTitle: 'Hébergeur',
    ipTitle: 'Propriété intellectuelle',
    ipText:
      'Les textes et éléments graphiques de ce site sont la propriété d’Arthur Douillard, sauf mention contraire. Toute reproduction sans autorisation est interdite.',
    privacyTitle: 'Confidentialité',
    privacyData:
      'Ce site ne collecte aucune donnée personnelle. Il n’y a ni formulaire, ni compte utilisateur, ni cookie.',
    privacyStats:
      'La fréquentation est mesurée avec Umami, un outil de statistiques auto-hébergé et sans cookie. Il compte les visites et leur durée de façon agrégée, sans identifier les visiteurs. Aucun bandeau de consentement n’est donc nécessaire.',
    privacyContact:
      'Si vous m’écrivez par e-mail, votre message sert uniquement à vous répondre et n’est transmis à personne.',
  },
  notFound: {
    title: 'Page introuvable',
    text: 'La page que vous cherchez n’existe pas ou a été déplacée.',
    back: 'Retour à l’accueil',
  },
  footer: {
    tagline: 'Développeur Java / Spring Boot & Vue',
  },
}

export default fr
export type Messages = typeof fr
