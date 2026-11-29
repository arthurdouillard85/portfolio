import type { RouteRecordRaw, RouteRecordSingleView } from 'vue-router'
import { PAGE_KEYS, pagePath, type PageKey } from './pages'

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

const pageRoutes: RouteRecordRaw[] = PAGE_KEYS.map((page) => ({
  path: pagePath(page),
  name: page,
  component: components[page],
  props: props[page] ?? false,
  meta: { page },
}))

export const routes: RouteRecordRaw[] = [
  ...pageRoutes,
  // Pre-rendered as dist/404.html, which Vercel serves for unknown URLs.
  { path: '/404', name: 'not-found', component: NotFoundPage },
  { path: '/:pathMatch(.*)*', component: NotFoundPage },
]
