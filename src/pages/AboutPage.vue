<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PageHeader from '@/components/layout/PageHeader.vue'
import CtaBlock from '@/components/sections/CtaBlock.vue'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import ImagePlaceholder from '@/components/ui/ImagePlaceholder.vue'
import { usePageContent } from '@/composables/usePageContent'
import { useSeo } from '@/composables/useSeo'

const { t } = useI18n()
const content = usePageContent()
useSeo('about')
</script>

<template>
  <div class="flex flex-col gap-12">
    <PageHeader :title="t('about.title')" :intro="t('about.intro')" />

    <div class="mx-auto grid w-full max-w-page gap-12 px-6 md:grid-cols-[1fr_2fr]">
      <!-- TODO: remplacer par la photo (webp) : <ImagePlaceholder src="/images/arthur.webp" alt="…" /> -->
      <ImagePlaceholder :caption="t('about.photo')" :width="600" :height="750" class="max-w-sm" />

      <div class="flex max-w-prose flex-col gap-12">
        <section aria-labelledby="career" class="flex flex-col gap-4">
          <h2 id="career" class="text-heading">{{ t('about.careerTitle') }}</h2>
          <p v-for="paragraph in content.about.career" :key="paragraph">{{ paragraph }}</p>
        </section>

        <section aria-labelledby="skills" class="flex flex-col gap-4">
          <h2 id="skills" class="text-heading">{{ t('about.skillsTitle') }}</h2>
          <ul class="flex flex-wrap gap-2">
            <li v-for="skill in content.about.skills" :key="skill">
              <BaseBadge tone="olive">{{ skill }}</BaseBadge>
            </li>
          </ul>
        </section>
      </div>
    </div>

    <section aria-labelledby="workflow" class="bg-surface-200 py-12">
      <div class="mx-auto flex max-w-page flex-col gap-6 px-6">
        <h2 id="workflow" class="text-heading">{{ t('about.workflowTitle') }}</h2>
        <ol class="grid gap-8 md:grid-cols-4">
          <li
            v-for="(step, index) in content.about.workflow"
            :key="step.title"
            class="flex flex-col gap-2"
          >
            <span
              aria-hidden="true"
              class="flex size-10 items-center justify-center rounded-pill bg-olive-deep text-body font-semibold text-surface-200"
            >
              {{ index + 1 }}
            </span>
            <h3 class="text-subheading">{{ step.title }}</h3>
            <p class="text-ink-muted">{{ step.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <CtaBlock />
  </div>
</template>
