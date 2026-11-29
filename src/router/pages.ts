import type { Locale } from '../i18n/locales'

/** Localised slugs for every page. Used by the router, the language switcher and the sitemap. */
export const PAGES = {
  home: { fr: '', en: '' },
  projects: { fr: 'projets', en: 'projects' },
  'project-ltdj': { fr: 'projets/le-temps-d-un-jeu', en: 'projects/le-temps-d-un-jeu' },
  'project-spinach': { fr: 'projets/spinach', en: 'projects/spinach' },
  services: { fr: 'services', en: 'services' },
  about: { fr: 'a-propos', en: 'about' },
  contact: { fr: 'contact', en: 'contact' },
  legal: { fr: 'mentions-legales', en: 'legal-notice' },
} as const satisfies Record<string, Record<Locale, string>>

export type PageKey = keyof typeof PAGES

export const PAGE_KEYS = Object.keys(PAGES) as PageKey[]

export function pagePath(page: PageKey, locale: Locale): string {
  const slug = PAGES[page][locale]
  return slug ? `/${locale}/${slug}` : `/${locale}`
}

export function routeName(page: PageKey, locale: Locale): string {
  return `${page}-${locale}`
}
