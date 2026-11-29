<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import BaseButton from '@/components/ui/BaseButton.vue'
import { CONTACT_EMAIL } from '@/config'

const { t } = useI18n()
</script>

<template>
  <section aria-labelledby="cta-title" class="mx-auto max-w-page px-6">
    <div
      class="relative overflow-hidden rounded-lg border-2 border-ink bg-olive p-6 text-on-olive md:p-12"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        class="absolute -right-12 -bottom-12 size-48 fill-none stroke-on-olive stroke-8 opacity-30 md:size-64"
      >
        <path
          d="M40 200 A160 160 0 0 1 200 40 M80 200 A120 120 0 0 1 200 80 M120 200 A80 80 0 0 1 200 120"
        />
      </svg>
      <div class="relative flex max-w-prose flex-col gap-4">
        <h2 id="cta-title" class="text-heading md:text-display-lg">{{ t('home.ctaTitle') }}</h2>
        <p>{{ t('home.ctaText') }}</p>
        <p class="text-body-sm">{{ t('common.availability') }}</p>
        <div>
          <BaseButton variant="primary" :href="`mailto:${CONTACT_EMAIL}`">
            {{ t('common.writeMe') }}
          </BaseButton>
        </div>
      </div>
    </div>
  </section>
</template>
