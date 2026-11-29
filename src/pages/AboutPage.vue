<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PageHeader from '@/components/layout/PageHeader.vue'
import CtaBlock from '@/components/sections/CtaBlock.vue'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import ImagePlaceholder from '@/components/ui/ImagePlaceholder.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { usePageContent } from '@/composables/usePageContent'
import { useSeo } from '@/composables/useSeo'

const { t } = useI18n()
const content = usePageContent()
useSeo('about')
</script>

<template>
  <div class="flex flex-col gap-16 lg:gap-24">
    <PageHeader :title="t('about.title')" :intro="t('about.intro')" />

    <div class="mx-auto grid w-full max-w-page gap-12 px-6 lg:grid-cols-12 lg:gap-6">
      <ImagePlaceholder
        src="/images/arthur-douillard.webp"
        :alt="t('about.photo')"
        :caption="t('about.photo')"
        :width="800"
        :height="1000"
        :show-caption="false"
        eager
        class="max-w-sm lg:col-span-4"
      />

      <div class="flex flex-col gap-16 lg:col-span-7 lg:col-start-6">
        <section aria-labelledby="career" class="flex flex-col gap-4">
          <h2 id="career" class="text-h3">{{ t('about.careerTitle') }}</h2>
          <p v-for="paragraph in content.about.career" :key="paragraph" class="text-text-2">
            {{ paragraph }}
          </p>
        </section>

        <section aria-labelledby="skills" class="flex flex-col gap-4">
          <h2 id="skills" class="text-h3">{{ t('about.skillsTitle') }}</h2>
          <ul class="flex flex-wrap gap-2.5">
            <li v-for="skill in content.about.skills" :key="skill">
              <BaseBadge>{{ skill }}</BaseBadge>
            </li>
          </ul>
        </section>
      </div>
    </div>

    <section aria-labelledby="workflow" class="mx-auto flex w-full max-w-page flex-col gap-8 px-6">
      <SectionHeading id="workflow" :title="t('about.workflowTitle')" />
      <ol class="grid gap-10 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        <li
          v-for="(step, index) in content.about.workflow"
          :key="step.title"
          class="flex flex-col gap-2"
        >
          <span aria-hidden="true" class="text-overline text-text-muted">
            {{ String(index + 1).padStart(2, '0') }}
          </span>
          <h3 class="text-h3">{{ step.title }}</h3>
          <p class="text-ui text-text-2">{{ step.text }}</p>
        </li>
      </ol>
    </section>

    <CtaBlock />
  </div>
</template>
