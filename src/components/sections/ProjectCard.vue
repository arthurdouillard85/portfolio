<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import ImagePlaceholder from '@/components/ui/ImagePlaceholder.vue'
import type { Project } from '@/content/types'
import { useLocale } from '@/composables/useLocale'

/** Project card: 4:3 visual, metadata, title, one-line summary. The whole card is clickable. */
const props = defineProps<{ project: Project; headingLevel?: 'h2' | 'h3' }>()

const { t } = useI18n()
const { locale, path } = useLocale()
const copy = computed(() => props.project.copy[locale.value])
const meta = computed(() =>
  [t(`projects.kind.${props.project.kind}`), t(`projects.status.${props.project.status}`)].join(
    ' · ',
  ),
)
</script>

<template>
  <article class="group relative flex flex-col gap-5">
    <div
      class="rounded-lg transition-shadow group-hover:shadow-sm [&_img]:motion-safe:group-hover:scale-[1.02]"
    >
      <ImagePlaceholder
        :src="project.cover"
        :caption="`${project.name} : ${t('projects.visual')}`"
        :label="t('projects.visual')"
        :show-caption="false"
      />
    </div>
    <div class="flex flex-col gap-1.5">
      <p class="text-overline font-normal tracking-normal text-text-muted">{{ meta }}</p>
      <component :is="headingLevel ?? 'h3'" class="text-title">
        <RouterLink
          :to="path(project.page)"
          class="underline-offset-4 group-hover:underline after:absolute after:inset-0 after:rounded-lg"
        >
          {{ project.name }}
        </RouterLink>
      </component>
      <p class="text-ui text-text-2">{{ copy.summary }}</p>
      <p class="text-small text-text-muted">{{ project.stack.join(' · ') }}</p>
    </div>
  </article>
</template>
