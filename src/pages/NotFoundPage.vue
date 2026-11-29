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
  <div class="mx-auto flex w-full max-w-page flex-col items-start gap-6 px-6 pt-16 lg:pt-32">
    <p class="text-overline text-text-muted uppercase">404</p>
    <h1 class="text-[2.5rem] leading-[1.15] font-semibold tracking-[-0.02em] sm:text-h1">
      {{ t('notFound.title') }}
    </h1>
    <p class="max-w-prose text-lead text-text-2">{{ t('notFound.text') }}</p>
    <BaseButton variant="dark" :to="path('home')">{{ t('notFound.back') }}</BaseButton>
  </div>
</template>
