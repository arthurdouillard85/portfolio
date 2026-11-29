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
  screenshots: string[]
}

export interface Project {
  id: 'ltdj' | 'spinach'
  page: PageKey
  name: string
  kind: 'client' | 'personal'
  status: 'production' | 'prototype'
  stack: string[]
  demoUrl?: string
  copy: Record<'fr' | 'en', ProjectCopy>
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
