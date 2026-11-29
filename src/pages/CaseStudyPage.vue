<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import PageHeader from '@/components/layout/PageHeader.vue'
import CtaBlock from '@/components/sections/CtaBlock.vue'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import ImagePlaceholder from '@/components/ui/ImagePlaceholder.vue'
import { findProject } from '@/content/projects'
import type { Project } from '@/content/types'
import { useLocale } from '@/composables/useLocale'
import { useSeo } from '@/composables/useSeo'

const props = defineProps<{ id: Project['id'] }>()

const { t } = useI18n()
const { locale, path } = useLocale()

const project = computed(() => findProject(props.id))
const copy = computed(() => project.value.copy[locale.value])

useSeo(project.value.page)
</script>

<template>
  <article class="flex flex-col gap-12">
    <PageHeader :title="project.name" :intro="copy.summary">
      <template #default>
        <div class="flex flex-wrap gap-2">
          <BaseBadge :tone="project.kind === 'client' ? 'olive' : 'neutral'">
            {{ t(`projects.kind.${project.kind}`) }}
          </BaseBadge>
          <BaseBadge :tone="project.status === 'production' ? 'olive' : 'orange'">
            {{ t(`projects.status.${project.status}`) }}
          </BaseBadge>
        </div>
        <RouterLink :to="path('projects')" class="self-start text-body-sm font-medium underline">
          ← {{ t('projects.back') }}
        </RouterLink>
      </template>
    </PageHeader>

    <div class="mx-auto grid w-full max-w-page gap-12 px-6 md:grid-cols-[2fr_1fr]">
      <div class="flex max-w-prose flex-col gap-12">
        <section aria-labelledby="context" class="flex flex-col gap-4">
          <h2 id="context" class="text-heading">{{ t('projects.sections.context') }}</h2>
          <p v-for="paragraph in copy.context" :key="paragraph">{{ paragraph }}</p>
        </section>

        <section aria-labelledby="solution" class="flex flex-col gap-4">
          <h2 id="solution" class="text-heading">{{ t('projects.sections.solution') }}</h2>
          <p v-for="paragraph in copy.solution" :key="paragraph">{{ paragraph }}</p>
          <p v-if="copy.users" class="text-ink-muted">{{ copy.users }}</p>
        </section>

        <section aria-labelledby="features" class="flex flex-col gap-4">
          <h2 id="features" class="text-heading">{{ t('projects.sections.features') }}</h2>
          <div class="grid gap-6 sm:grid-cols-2">
            <div v-for="group in copy.features" :key="group.title" class="flex flex-col gap-2">
              <h3 class="text-subheading">{{ group.title }}</h3>
              <ul class="flex flex-col gap-2">
                <li v-for="item in group.items" :key="item" class="flex gap-3">
                  <span
                    aria-hidden="true"
                    class="mt-2 size-2 flex-none rounded-pill bg-orange-deep"
                  />
                  {{ item }}
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="challenge" class="flex flex-col gap-4">
          <h2 id="challenge" class="text-heading">{{ t('projects.sections.challenge') }}</h2>
          <p v-for="paragraph in copy.challenge" :key="paragraph">{{ paragraph }}</p>
        </section>
      </div>

      <aside
        class="flex flex-col gap-6 self-start rounded-lg border-2 border-ink bg-surface-raised p-6"
      >
        <div class="flex flex-col gap-2">
          <h2 class="text-label uppercase">{{ t('projects.sections.stack') }}</h2>
          <ul class="flex flex-wrap gap-2">
            <li v-for="tech in project.stack" :key="tech">
              <BaseBadge>{{ tech }}</BaseBadge>
            </li>
          </ul>
        </div>
        <div class="flex flex-col gap-2">
          <h2 class="text-label uppercase">{{ t('projects.sections.status') }}</h2>
          <p>{{ copy.status }}</p>
        </div>
        <div class="flex flex-col gap-3">
          <BaseButton v-if="project.demoUrl" variant="secondary" :href="project.demoUrl" external>
            {{ t('projects.demo') }}<span class="sr-only"> {{ t('a11y.newTab') }}</span>
          </BaseButton>
          <p class="text-body-sm text-ink-muted">
            {{ project.demoUrl ? t('projects.privateRepo') : t('projects.noDemo') }}
          </p>
        </div>
      </aside>
    </div>

    <section
      aria-labelledby="screenshots"
      class="mx-auto flex w-full max-w-page flex-col gap-6 px-6"
    >
      <h2 id="screenshots" class="text-heading">{{ t('projects.sections.screenshots') }}</h2>
      <div class="grid gap-6 md:grid-cols-2">
        <ImagePlaceholder v-for="caption in copy.screenshots" :key="caption" :caption="caption" />
      </div>
    </section>

    <CtaBlock />
  </article>
</template>
