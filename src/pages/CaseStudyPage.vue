<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import PageHeader from '@/components/layout/PageHeader.vue'
import BulletList from '@/components/sections/BulletList.vue'
import CtaBlock from '@/components/sections/CtaBlock.vue'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import ImagePlaceholder from '@/components/ui/ImagePlaceholder.vue'
import InfoPanel from '@/components/ui/InfoPanel.vue'
import { findProject, PROJECTS } from '@/content/projects'
import type { Project } from '@/content/types'
import { useLocale } from '@/composables/useLocale'
import { useSeo } from '@/composables/useSeo'

const props = defineProps<{ id: Project['id'] }>()

const { t } = useI18n()
const { locale, path } = useLocale()

const project = computed(() => findProject(props.id))
const copy = computed(() => project.value.copy[locale.value])
const number = computed(() =>
  String(PROJECTS.findIndex((p) => p.id === props.id) + 1).padStart(2, '0'),
)

useSeo(project.value.page)
</script>

<template>
  <article class="flex flex-col gap-16 lg:gap-24">
    <PageHeader
      :overline="`${t('projects.caseStudy')} · ${number}`"
      :title="project.name"
      :intro="copy.summary"
    >
      <div class="flex flex-wrap gap-2">
        <BaseBadge :tone="project.kind === 'client' ? 'accent' : 'outline'">
          {{ t(`projects.kind.${project.kind}`) }}
        </BaseBadge>
        <BaseBadge :tone="project.status === 'production' ? 'success' : 'outline'">
          {{ t(`projects.status.${project.status}`) }}
        </BaseBadge>
      </div>
      <RouterLink
        :to="path('projects')"
        class="inline-flex items-center gap-2 self-start text-small text-text-2 underline-offset-4 hover:text-text hover:underline"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          class="size-4 fill-none stroke-current stroke-2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        {{ t('projects.back') }}
      </RouterLink>
    </PageHeader>

    <div class="mx-auto grid w-full max-w-page gap-16 px-6 lg:grid-cols-12 lg:gap-6">
      <div class="flex flex-col gap-16 lg:col-span-8 lg:pr-12">
        <section aria-labelledby="context" class="flex flex-col gap-4">
          <h2 id="context" class="text-h3">{{ t('projects.sections.context') }}</h2>
          <p v-for="paragraph in copy.context" :key="paragraph" class="text-text-2">
            {{ paragraph }}
          </p>
        </section>

        <section aria-labelledby="solution" class="flex flex-col gap-4">
          <h2 id="solution" class="text-h3">{{ t('projects.sections.solution') }}</h2>
          <p v-for="paragraph in copy.solution" :key="paragraph" class="text-text-2">
            {{ paragraph }}
          </p>
          <p v-if="copy.users" class="text-text-2">{{ copy.users }}</p>
        </section>

        <section aria-labelledby="features" class="flex flex-col gap-6">
          <h2 id="features" class="text-h3">{{ t('projects.sections.features') }}</h2>
          <div class="grid gap-8 sm:grid-cols-2">
            <div v-for="group in copy.features" :key="group.title" class="flex flex-col gap-3">
              <h3 class="text-ui font-medium">{{ group.title }}</h3>
              <BulletList :items="group.items" />
            </div>
          </div>
        </section>

        <section aria-labelledby="challenge" class="flex flex-col gap-4">
          <h2 id="challenge" class="text-h3">{{ t('projects.sections.challenge') }}</h2>
          <p v-for="paragraph in copy.challenge" :key="paragraph" class="text-text-2">
            {{ paragraph }}
          </p>
        </section>
      </div>

      <aside class="lg:col-span-4">
        <InfoPanel class="flex flex-col gap-6 lg:sticky lg:top-28">
          <div class="flex flex-col gap-3">
            <h2 class="text-overline text-text-muted uppercase">
              {{ t('projects.sections.stack') }}
            </h2>
            <ul class="flex flex-wrap gap-2">
              <li v-for="tech in project.stack" :key="tech">
                <BaseBadge tone="outline" class="bg-bg">{{ tech }}</BaseBadge>
              </li>
            </ul>
          </div>
          <div class="flex flex-col gap-2">
            <h2 class="text-overline text-text-muted uppercase">
              {{ t('projects.sections.status') }}
            </h2>
            <p class="text-ui">{{ copy.status }}</p>
          </div>
          <div class="flex flex-col gap-3">
            <BaseButton
              v-if="project.demoUrl"
              variant="dark"
              :href="project.demoUrl"
              external
              class="self-start"
            >
              {{ t('projects.demo') }}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                class="size-4 fill-none stroke-current stroke-2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
              <span class="sr-only">{{ t('a11y.newTab') }}</span>
            </BaseButton>
            <p class="text-small text-text-muted">
              {{ project.demoUrl ? t('projects.privateRepo') : t('projects.noDemo') }}
            </p>
          </div>
        </InfoPanel>
      </aside>
    </div>

    <section
      aria-labelledby="screenshots"
      class="mx-auto flex w-full max-w-page flex-col gap-8 px-6"
    >
      <h2 id="screenshots" class="text-h3">{{ t('projects.sections.screenshots') }}</h2>
      <div class="grid gap-x-6 gap-y-10 sm:grid-cols-2">
        <ImagePlaceholder
          v-for="shot in copy.screenshots"
          :key="shot.caption"
          :src="shot.src"
          :alt="shot.caption"
          :caption="shot.caption"
        />
      </div>
    </section>

    <CtaBlock />
  </article>
</template>
