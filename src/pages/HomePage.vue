<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import CtaBlock from '@/components/sections/CtaBlock.vue'
import ProjectCard from '@/components/sections/ProjectCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import DecorShapes from '@/components/ui/DecorShapes.vue'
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
  <div class="flex flex-col gap-12 md:gap-16">
    <!-- Hero -->
    <section
      aria-labelledby="hero-title"
      class="mx-auto grid w-full max-w-page items-center gap-8 px-6 pt-12 md:grid-cols-2 md:pt-16"
    >
      <div class="flex flex-col gap-6">
        <p class="text-label text-olive uppercase">
          {{ t('hero.eyebrow') }} · {{ t('common.zone') }}
        </p>
        <h1 id="hero-title" class="flex flex-col gap-2">
          <span class="text-display-lg md:text-display-xl">Arthur Douillard</span>
          <span class="text-subheading text-orange-deep md:text-heading">{{
            t('hero.title')
          }}</span>
        </h1>
        <p class="max-w-prose text-ink-muted">{{ t('hero.value') }}</p>
        <div class="flex flex-wrap gap-4">
          <BaseButton variant="primary" :href="`mailto:${CONTACT_EMAIL}`">
            {{ t('common.contactMe') }}
          </BaseButton>
          <BaseButton :to="path('projects')">{{ t('common.seeProjects') }}</BaseButton>
        </div>
        <p class="text-body-sm text-ink-muted">{{ t('common.availability') }}</p>
      </div>
      <div class="hidden md:block">
        <DecorShapes />
      </div>
    </section>

    <!-- Projects preview -->
    <section
      aria-labelledby="projects-title"
      class="mx-auto flex w-full max-w-page flex-col gap-6 px-6"
    >
      <SectionHeading id="projects-title" :title="t('home.projectsTitle')">
        <p class="text-ink-muted">{{ t('home.projectsIntro') }}</p>
      </SectionHeading>
      <div class="grid gap-6 md:grid-cols-2">
        <ProjectCard v-for="project in PROJECTS" :key="project.id" :project="project" />
      </div>
      <RouterLink :to="path('projects')" class="self-start font-medium text-orange-deep underline">
        {{ t('home.allProjects') }}
      </RouterLink>
    </section>

    <!-- Services preview -->
    <section aria-labelledby="services-title" class="bg-surface-200 py-12">
      <div class="mx-auto flex max-w-page flex-col gap-6 px-6">
        <div class="flex flex-col gap-2">
          <h2 id="services-title" class="text-heading">{{ t('home.servicesTitle') }}</h2>
          <p class="text-ink-muted">{{ t('home.servicesIntro') }}</p>
        </div>
        <ul class="grid gap-6 md:grid-cols-3">
          <li v-for="item in content.services.items" :key="item.title">
            <BaseCard as="div" class="h-full">
              <h3 class="mb-2 text-subheading">{{ item.title }}</h3>
              <p class="text-ink-muted">{{ item.text }}</p>
            </BaseCard>
          </li>
        </ul>
        <RouterLink :to="path('services')" class="self-start font-medium text-ink underline">
          {{ t('home.allServices') }}
        </RouterLink>
      </div>
    </section>

    <!-- About short -->
    <section
      aria-labelledby="about-title"
      class="mx-auto grid w-full max-w-page items-center gap-6 px-6 md:grid-cols-[auto_1fr]"
    >
      <svg aria-hidden="true" viewBox="0 0 120 120" class="hidden size-28 md:block">
        <path class="fill-orange" d="M0 120 V60 A60 60 0 0 1 120 60 V120 Z" />
        <circle class="fill-olive" cx="60" cy="60" r="22" />
      </svg>
      <div class="flex max-w-prose flex-col gap-4">
        <h2 id="about-title" class="text-heading">{{ t('home.aboutTitle') }}</h2>
        <p>{{ t('home.aboutText') }}</p>
        <RouterLink :to="path('about')" class="self-start font-medium text-orange-deep underline">
          {{ t('home.aboutLink') }}
        </RouterLink>
      </div>
    </section>

    <CtaBlock />
  </div>
</template>
