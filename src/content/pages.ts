import type { Locale } from '@/i18n/locales'
import type { PageContent } from './types'

const SKILLS = ['Java 21', 'Spring Boot', 'Vue 3']

export const PAGE_CONTENT: Record<Locale, PageContent> = {
  fr: {
    services: {
      items: [
        {
          title: 'Applications web sur mesure',
          text: 'Une application conçue pour votre activité : vitrine avec catalogue et commande, outil de gestion interne, portail client. Front-end en Vue, back-end en Java et Spring Boot.',
        },
        {
          title: 'Maintenance et évolution',
          text: 'Reprise d’un site ou d’une application existante pour corriger les anomalies, mettre à jour les dépendances et ajouter des fonctionnalités, sans tout réécrire.',
        },
        {
          title: 'Refonte',
          text: 'Remplacement d’un site ou d’une application devenue difficile à maintenir, en conservant vos contenus et vos usages.',
        },
      ],
      quality: [
        {
          title: 'Clean architecture',
          text: 'Les règles métier sont séparées des détails techniques. L’application peut évoluer sans tout remettre en cause.',
        },
        {
          title: 'Tests automatisés',
          text: 'Les fonctionnalités importantes sont couvertes par des tests, ce qui limite les régressions à chaque évolution.',
        },
        {
          title: 'Code maintenable',
          text: 'Un code lisible et structuré, qu’un autre développeur peut reprendre facilement.',
        },
      ],
      audiences: [
        'TPE et PME locales',
        'Associations et événements',
        'Startups et porteurs de projet',
      ],
    },
    about: {
      career: [
        'Je suis développeur Java chez Sopra Steria depuis 5 ans. J’y travaille sur des missions pour de grands comptes du secteur public : des applications à forte volumétrie, avec des exigences élevées de sécurité et de qualité.',
        'En parallèle, j’ai créé ma micro-entreprise pour accompagner des TPE, des PME, des associations et des porteurs de projet dans la création de leurs applications web.',
      ],
      skills: [
        ...SKILLS,
        'Architecture hexagonale',
        'Tests automatisés',
        'Travail en équipe agile',
      ],
      workflow: [
        {
          title: 'Comprendre le besoin',
          text: 'Un premier échange pour cerner votre activité, vos utilisateurs et vos priorités.',
        },
        {
          title: 'Proposer un devis clair',
          text: 'Un périmètre écrit et un chiffrage détaillé, avant tout engagement.',
        },
        {
          title: 'Livrer par étapes',
          text: 'Des versions intermédiaires régulières, pour valider au fur et à mesure.',
        },
        {
          title: 'Mettre en ligne et suivre',
          text: 'Une mise en production accompagnée, puis la maintenance si vous le souhaitez.',
        },
      ],
    },
  },
  en: {
    services: {
      items: [
        {
          title: 'Custom web applications',
          text: 'An application built for your business: a storefront with a catalogue and ordering, an internal management tool, a customer portal. Vue front end, Java and Spring Boot back end.',
        },
        {
          title: 'Maintenance and evolution',
          text: 'Taking over an existing site or application to fix issues, update dependencies and add features, without rewriting everything.',
        },
        {
          title: 'Redesign',
          text: 'Replacing a site or application that has become hard to maintain, while keeping your content and the way you use it.',
        },
      ],
      quality: [
        {
          title: 'Clean architecture',
          text: 'Business rules are kept apart from technical details. The application can evolve without starting over.',
        },
        {
          title: 'Automated tests',
          text: 'Key features are covered by tests, which limits regressions with each change.',
        },
        {
          title: 'Maintainable code',
          text: 'Readable, well-structured code that another developer can easily take over.',
        },
      ],
      audiences: [
        'Local small and medium businesses',
        'Associations and events',
        'Startups and project founders',
      ],
    },
    about: {
      career: [
        'I have been a Java developer at Sopra Steria for 5 years. I work on assignments for large public-sector organisations: high-volume applications with strict security and quality requirements.',
        'Alongside this, I set up my own sole-trader business to help small businesses, associations and project founders build their web applications.',
      ],
      skills: [...SKILLS, 'Hexagonal architecture', 'Automated testing', 'Agile teamwork'],
      workflow: [
        {
          title: 'Understand the need',
          text: 'A first conversation to understand your business, your users and your priorities.',
        },
        {
          title: 'Send a clear quote',
          text: 'A written scope and a detailed estimate, before any commitment.',
        },
        {
          title: 'Deliver in stages',
          text: 'Regular intermediate versions, so you can validate as we go.',
        },
        {
          title: 'Go live and follow up',
          text: 'A supported launch, then maintenance if you wish.',
        },
      ],
    },
  },
}
