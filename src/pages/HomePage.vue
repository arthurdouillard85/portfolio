<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import CtaBlock from '@/components/sections/CtaBlock.vue'
import ProjectCard from '@/components/sections/ProjectCard.vue'
import ArrowLink from '@/components/ui/ArrowLink.vue'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import InfoPanel from '@/components/ui/InfoPanel.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { CONTACT_EMAIL } from '@/config'
import { PROJECTS } from '@/content/projects'
import { useLocale } from '@/composables/useLocale'
import { usePageContent } from '@/composables/usePageContent'
import { useSeo } from '@/composables/useSeo'
import { buildJsonLd } from '@/seo/jsonLd'

const { t } = useI18n()
const { locale, path } = useLocale()
const content = usePageContent()

useSeo('home', { jsonLd: buildJsonLd(locale.value) })
</script>

<template>
  <div class="flex flex-col gap-24 lg:gap-32">
    <!-- Hero -->
    <section
      aria-labelledby="hero-title"
      class="mx-auto flex w-full max-w-page flex-col gap-8 px-6 pt-16 lg:pt-32"
    >
      <p class="text-overline text-text-muted uppercase">
        {{ t('hero.eyebrow') }} · {{ t('common.zone') }}
      </p>
      <h1 id="hero-title" class="flex flex-col gap-4">
        <span
          class="text-[2.75rem] leading-[1.1] font-semibold tracking-[-0.02em] sm:text-h1 lg:text-display"
        >
          Arthur Douillard
        </span>
        <span class="text-h3 text-text-2 sm:text-h2 sm:font-medium">{{ t('hero.title') }}</span>
      </h1>
      <p class="max-w-prose text-lead text-text-2">{{ t('hero.value') }}</p>
      <div class="flex flex-wrap items-center gap-4">
        <BaseButton variant="accent" :href="`mailto:${CONTACT_EMAIL}`">
          {{ t('common.contactMe') }}
        </BaseButton>
        <BaseButton :to="path('projects')">{{ t('common.seeProjects') }}</BaseButton>
      </div>
      <BaseBadge tone="success" class="self-start">{{ t('common.availableTag') }}</BaseBadge>
    </section>

    <!-- Projects preview -->
    <section
      aria-labelledby="projects-title"
      class="mx-auto flex w-full max-w-page flex-col gap-12 px-6"
    >
      <div class="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          id="projects-title"
          :title="t('home.projectsTitle')"
          :intro="t('home.projectsIntro')"
        />
        <ArrowLink :to="path('projects')">{{ t('home.allProjects') }}</ArrowLink>
      </div>
      <div class="grid gap-x-6 gap-y-12 sm:grid-cols-2">
        <ProjectCard v-for="project in PROJECTS" :key="project.id" :project="project" />
      </div>
    </section>

    <!-- Services preview -->
    <section
      aria-labelledby="services-title"
      class="mx-auto flex w-full max-w-page flex-col gap-12 px-6"
    >
      <div class="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          id="services-title"
          :title="t('home.servicesTitle')"
          :intro="t('home.servicesIntro')"
        />
        <ArrowLink :to="path('services')">{{ t('home.allServices') }}</ArrowLink>
      </div>
      <ul class="grid gap-6 lg:grid-cols-3">
        <li v-for="item in content.services.items" :key="item.title">
          <InfoPanel class="flex h-full flex-col gap-2">
            <h3 class="text-h3">{{ item.title }}</h3>
            <p class="text-ui text-text-2">{{ item.text }}</p>
          </InfoPanel>
        </li>
      </ul>
    </section>

    <!-- About short -->
    <section
      aria-labelledby="about-title"
      class="mx-auto grid w-full max-w-page gap-6 px-6 lg:grid-cols-12"
    >
      <h2 id="about-title" class="text-h2 lg:col-span-4">{{ t('home.aboutTitle') }}</h2>
      <div class="flex flex-col gap-6 lg:col-span-8">
        <p class="text-lead text-text-2">{{ t('home.aboutText') }}</p>
        <ArrowLink :to="path('about')">{{ t('home.aboutLink') }}</ArrowLink>
      </div>
    </section>

    <CtaBlock />
  </div>
</template>
