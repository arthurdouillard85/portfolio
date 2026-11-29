import type { Locale } from '@/i18n/locales'
import type { PageContent } from './types'

const SKILLS = ['Java 21', 'Spring Boot', 'Vue 3']

export const PAGE_CONTENT: Record<Locale, PageContent> = {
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
