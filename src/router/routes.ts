import type { RouteRecordRaw, RouteRecordSingleView } from 'vue-router'
import { DEFAULT_LOCALE, LOCALES } from '@/i18n/locales'
import { PAGE_KEYS, pagePath, routeName, type PageKey } from './pages'

const components: Record<PageKey, RouteRecordSingleView['component']> = {
  home: () => import('@/pages/HomePage.vue'),
  projects: () => import('@/pages/ProjectsPage.vue'),
  'project-ltdj': () => import('@/pages/CaseStudyPage.vue'),
  'project-spinach': () => import('@/pages/CaseStudyPage.vue'),
  services: () => import('@/pages/ServicesPage.vue'),
  about: () => import('@/pages/AboutPage.vue'),
  contact: () => import('@/pages/ContactPage.vue'),
  legal: () => import('@/pages/LegalPage.vue'),
}

const props: Partial<Record<PageKey, Record<string, string>>> = {
  'project-ltdj': { id: 'ltdj' },
  'project-spinach': { id: 'spinach' },
}

const NotFoundPage = () => import('@/pages/NotFoundPage.vue')

const localisedRoutes: RouteRecordRaw[] = LOCALES.flatMap((locale) =>
  PAGE_KEYS.map((page): RouteRecordRaw => ({
    path: pagePath(page, locale),
    name: routeName(page, locale),
    component: components[page],
    props: props[page] ?? false,
    meta: { locale, page },
  })),
)

export const routes: RouteRecordRaw[] = [
  { path: '/', redirect: `/${DEFAULT_LOCALE}` },
  ...localisedRoutes,
  // Pre-rendered as dist/404.html, which Vercel serves for unknown URLs.
  { path: '/404', name: 'not-found', component: NotFoundPage },
  { path: '/:pathMatch(.*)*', component: NotFoundPage },
]
