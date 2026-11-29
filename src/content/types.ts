import type { Locale } from '@/i18n/locales'
import type { PageKey } from '@/router/pages'

export interface FeatureGroup {
  title: string
  items: string[]
}

export interface ProjectCopy {
  summary: string
  context: string[]
  solution: string[]
  users?: string
  features: FeatureGroup[]
  challenge: string[]
  status: string
  screenshots: Screenshot[]
}

/** A case-study screenshot: 1200 × 900 webp in public/images/projects/, or a placeholder without `src`. */
export interface Screenshot {
  caption: string
  src?: string
}

export interface Project {
  id: 'ltdj' | 'spinach'
  page: PageKey
  name: string
  kind: 'client' | 'personal'
  status: 'production' | 'prototype'
  stack: string[]
  demoUrl?: string
  /** Card visual (4:3 webp). */
  cover?: string
  copy: Record<Locale, ProjectCopy>
}

export interface TitledText {
  title: string
  text: string
}

export interface PageContent {
  services: {
    items: TitledText[]
    quality: TitledText[]
    audiences: string[]
  }
  about: {
    career: string[]
    skills: string[]
    workflow: TitledText[]
  }
}
