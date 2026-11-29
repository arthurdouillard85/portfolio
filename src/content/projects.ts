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
      fr: {
        summary:
          "Application de location de jeux en bois : une vitrine avec catalogue et commande pour les clients, et un portail d'administration pour l'entreprise.",
        context: [
          'Le Temps d’un Jeu loue des jeux en bois. Son stock grossissait et devenait difficile à suivre.',
          'Le site WordPress donnait une image peu professionnelle, et le catalogue se résumait à un diaporama.',
          'La gestion des factures prenait du temps et restait pénible.',
        ],
        solution: [
          'J’ai conçu et développé une application complète, pensée pour professionnaliser l’entreprise et gagner la confiance de ses clients.',
          'Côté public, une vitrine professionnelle présente le catalogue et permet de passer commande. Côté entreprise, un portail d’administration centralise la gestion au quotidien.',
        ],
        users:
          'Deux types d’utilisateurs : l’entreprise, qui administre l’application, et ses propres clients, qui consultent le catalogue et commandent.',
        features: [
          {
            title: 'Vitrine publique',
            items: ['Catalogue des jeux', 'Commande en ligne'],
          },
          {
            title: 'Portail d’administration',
            items: [
              'Gestion des commandes',
              'Gestion des stocks',
              'Génération des devis et des factures',
              'Gestion des notifications',
            ],
          },
        ],
        challenge: [
          'Mettre en place une architecture qui respecte la clean architecture et les principes du clean code, pour que l’application reste simple à faire évoluer.',
          'Mener seul un projet complet, de la conception à la mise en production.',
        ],
        status: 'En production, version 1.',
        screenshots: [
          {
            caption: 'Tunnel de réservation : sélection des jeux, formule et total',
            src: '/images/projects/ltdj-reservation.webp',
          },
          {
            caption: 'Catalogue des jeux avec filtres',
            src: '/images/projects/ltdj-catalogue.webp',
          },
          {
            caption: 'Portail artisan : tableau de bord',
            src: '/images/projects/ltdj-dashboard.webp',
          },
        ],
      },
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
      fr: {
        summary:
          'Outil personnel pour visualiser et gérer ses dépenses, et les catégoriser simplement.',
        context: [
          'Je voulais un moyen simple de visualiser et de gérer mes dépenses, et de les classer par catégorie sans effort.',
        ],
        solution: [
          'Spinach est une application que j’ai développée pour mon propre usage. Un back-end Spring Boot récupère les dépenses et les transforme en données exploitables, une application Flutter les affiche.',
        ],
        features: [
          {
            title: 'Fonctionnalités',
            items: [
              'Visualiser ses abonnements',
              'Trier ses dépenses en un clic',
              'Visualiser ses dépenses par catégorie',
            ],
          },
        ],
        challenge: [
          'Récupérer les dépenses et les transformer en entités de l’application, pour pouvoir ensuite les trier et les catégoriser.',
        ],
        status:
          'Prototype personnel, déployé chez moi. Ce n’est ni un projet client ni un produit en production.',
        screenshots: [
          {
            caption: 'Vue du mois : dépenses par catégorie et règle 50/30/20',
            src: '/images/projects/spinach-overview.webp',
          },
          {
            caption: 'Tri d’une dépense : Besoins, Épargne ou Envies',
            src: '/images/projects/spinach-sort.webp',
          },
          {
            caption: 'Abonnements du mois et calendrier des prélèvements',
            src: '/images/projects/spinach-subscriptions.webp',
          },
        ],
      },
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
