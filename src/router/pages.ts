/** URL slug of every page. Used by the router and the sitemap. */
export const PAGES = {
  home: '',
  projects: 'projects',
  'project-ltdj': 'projects/le-temps-d-un-jeu',
  'project-spinach': 'projects/spinach',
  services: 'services',
  about: 'about',
  contact: 'contact',
  legal: 'legal-notice',
} as const

export type PageKey = keyof typeof PAGES

export const PAGE_KEYS = Object.keys(PAGES) as PageKey[]

export function pagePath(page: PageKey): string {
  return `/${PAGES[page]}`
}
