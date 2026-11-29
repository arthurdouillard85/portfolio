<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useLocale } from '@/composables/useLocale'
import { useSeo } from '@/composables/useSeo'

const { t } = useI18n()
const { path } = useLocale()
useSeo('notFound')
</script>

<template>
  <div class="mx-auto flex w-full max-w-page flex-col items-start gap-6 px-6 py-16">
    <svg aria-hidden="true" viewBox="0 0 160 80" class="h-20 w-40">
      <path class="fill-orange" d="M0 80 A80 80 0 0 1 160 80 Z" />
      <path class="fill-olive" d="M40 80 A40 40 0 0 1 120 80 Z" />
    </svg>
    <p class="text-label text-olive uppercase">404</p>
    <h1 class="text-display-lg">{{ t('notFound.title') }}</h1>
    <p class="max-w-prose text-ink-muted">{{ t('notFound.text') }}</p>
    <BaseButton variant="primary" :to="path('home')">{{ t('notFound.back') }}</BaseButton>
  </div>
</template>
