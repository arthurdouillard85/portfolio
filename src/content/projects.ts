import type { Project } from './types'

// TODO: obtenir l'accord écrit du client Le Temps d'un Jeu avant de publier cette étude de cas.

export const PROJECTS: Project[] = [
  {
    id: 'ltdj',
    page: 'project-ltdj',
    name: "Le Temps d'un Jeu",
    kind: 'client',
    status: 'production',
    stack: ['Vue', 'Spring', 'PostgreSQL'],
    demoUrl: 'https://letempsdunjeu.fr',
    cover: '/images/projects/ltdj-catalogue.webp',
    copy: {
      en: {
        summary:
          'Wooden game rental application: a storefront with a catalogue and ordering for customers, and an administration portal for the business.',
        context: [
          'Le Temps d’un Jeu rents out wooden games. Its stock kept growing and was becoming hard to keep track of.',
          'The WordPress site did not look professional, and the catalogue was a simple slideshow.',
          'Handling invoices was slow and tedious.',
        ],
        solution: [
          'I designed and built a complete application to make the business more professional and earn its customers’ trust.',
          'On the public side, a professional storefront presents the catalogue and lets customers place orders. On the business side, an administration portal brings day-to-day management together.',
        ],
        users:
          'Two kinds of users: the business, which runs the administration, and its own customers, who browse the catalogue and order.',
        features: [
          {
            title: 'Public storefront',
            items: ['Game catalogue', 'Online ordering'],
          },
          {
            title: 'Administration portal',
            items: [
              'Order management',
              'Stock management',
              'Quote and invoice generation',
              'Notification management',
            ],
          },
        ],
        challenge: [
          'Setting up an architecture that follows clean architecture and clean code principles, so the application stays easy to evolve.',
          'Running a complete project on my own, from design to production.',
        ],
        status: 'In production, version 1.',
        screenshots: [
          {
            caption: 'Booking flow: game selection, package and total',
            src: '/images/projects/ltdj-reservation.webp',
          },
          {
            caption: 'Game catalogue with filters',
            src: '/images/projects/ltdj-catalogue.webp',
          },
          {
            caption: 'Craftsman portal: dashboard',
            src: '/images/projects/ltdj-dashboard.webp',
          },
        ],
      },
    },
  },
  {
    id: 'spinach',
    page: 'project-spinach',
    name: 'Spinach',
    kind: 'personal',
    status: 'prototype',
    stack: ['Spring Boot', 'Flutter'],
    cover: '/images/projects/spinach-overview.webp',
    copy: {
      en: {
        summary: 'Personal tool to view and manage expenses, and categorise them simply.',
        context: [
          'I wanted a simple way to view and manage my expenses, and to sort them into categories without effort.',
        ],
        solution: [
          'Spinach is an application I built for my own use. A Spring Boot back end retrieves expenses and turns them into usable data; a Flutter application displays them.',
        ],
        features: [
          {
            title: 'Features',
            items: [
              'View your subscriptions',
              'Sort your expenses in one click',
              'View your expenses by category',
            ],
          },
        ],
        challenge: [
          'Retrieving expenses and turning them into application entities, so they can then be sorted and categorised.',
        ],
        status:
          'Personal prototype, self-hosted at home. It is neither a client project nor a product in production.',
        screenshots: [
          {
            caption: 'Monthly view: spending by category and the 50/30/20 rule',
            src: '/images/projects/spinach-overview.webp',
          },
          {
            caption: 'Sorting an expense: needs, savings or wants',
            src: '/images/projects/spinach-sort.webp',
          },
          {
            caption: 'Monthly subscriptions and direct-debit calendar',
            src: '/images/projects/spinach-subscriptions.webp',
          },
        ],
      },
    },
  },
]

export function findProject(id: Project['id']): Project {
  const project = PROJECTS.find((p) => p.id === id)
  if (!project) throw new Error(`Unknown project: ${id}`)
  return project
}
