<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { CONTACT_EMAIL } from '@/config'

const { t } = useI18n()
</script>

<template>
  <section aria-labelledby="cta-title" class="mx-auto w-full max-w-page px-6">
    <div
      class="flex flex-col gap-8 rounded-lg bg-surface p-8 sm:p-12 lg:flex-row lg:items-end lg:justify-between lg:p-16"
    >
      <div class="flex max-w-prose flex-col gap-4">
        <BaseBadge tone="success" class="self-start">{{ t('common.availableTag') }}</BaseBadge>
        <h2 id="cta-title" class="text-h2">{{ t('home.ctaTitle') }}</h2>
        <p class="text-lead text-text-2">{{ t('home.ctaText') }}</p>
      </div>
      <BaseButton
        variant="accent"
        :href="`mailto:${CONTACT_EMAIL}`"
        class="self-start lg:self-auto"
      >
        {{ t('common.writeMe') }}
      </BaseButton>
    </div>
  </section>
</template>
