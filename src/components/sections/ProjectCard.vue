<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import type { Project } from '@/content/types'
import { useLocale } from '@/composables/useLocale'

const props = defineProps<{ project: Project; headingLevel?: 'h2' | 'h3' }>()

const { t } = useI18n()
const { locale, path } = useLocale()
const copy = computed(() => props.project.copy[locale.value])
</script>

<template>
  <BaseCard class="relative flex flex-col gap-4">
    <div class="flex flex-wrap gap-2">
      <BaseBadge :tone="project.kind === 'client' ? 'olive' : 'neutral'">
        {{ t(`projects.kind.${project.kind}`) }}
      </BaseBadge>
      <BaseBadge :tone="project.status === 'production' ? 'olive' : 'orange'">
        {{ t(`projects.status.${project.status}`) }}
      </BaseBadge>
    </div>
    <component :is="headingLevel ?? 'h3'" class="text-heading">{{ project.name }}</component>
    <p class="text-ink-muted">{{ copy.summary }}</p>
    <p class="text-body-sm font-medium text-olive">{{ project.stack.join(' · ') }}</p>
    <RouterLink
      :to="path(project.page)"
      class="mt-auto font-medium text-orange-deep underline underline-offset-3 after:absolute after:inset-0 after:rounded-lg"
    >
      {{ t('projects.readCase') }}<span class="sr-only">, {{ project.name }}</span>
    </RouterLink>
  </BaseCard>
</template>
