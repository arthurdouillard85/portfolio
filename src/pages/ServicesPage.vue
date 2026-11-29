<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PageHeader from '@/components/layout/PageHeader.vue'
import CtaBlock from '@/components/sections/CtaBlock.vue'
import RateInfo from '@/components/sections/RateInfo.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import { usePageContent } from '@/composables/usePageContent'
import { useSeo } from '@/composables/useSeo'

const { t } = useI18n()
const content = usePageContent()
useSeo('services')
</script>

<template>
  <div class="flex flex-col gap-12">
    <PageHeader :title="t('services.title')" :intro="t('services.intro')" />

    <section aria-labelledby="offer" class="mx-auto flex w-full max-w-page flex-col gap-6 px-6">
      <h2 id="offer" class="text-heading">{{ t('services.offerTitle') }}</h2>
      <ul class="grid gap-6 md:grid-cols-3">
        <li v-for="item in content.services.items" :key="item.title">
          <BaseCard as="div" class="h-full">
            <h3 class="mb-2 text-subheading">{{ item.title }}</h3>
            <p class="text-ink-muted">{{ item.text }}</p>
          </BaseCard>
        </li>
      </ul>
    </section>

    <section aria-labelledby="quality" class="bg-surface-200 py-12">
      <div class="mx-auto flex max-w-page flex-col gap-6 px-6">
        <h2 id="quality" class="text-heading">{{ t('services.qualityTitle') }}</h2>
        <ul class="grid gap-8 md:grid-cols-3">
          <li
            v-for="item in content.services.quality"
            :key="item.title"
            class="flex flex-col gap-2"
          >
            <span aria-hidden="true" class="h-2 w-12 rounded-pill bg-olive-deep" />
            <h3 class="text-subheading">{{ item.title }}</h3>
            <p class="text-ink-muted">{{ item.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <div class="mx-auto grid w-full max-w-page gap-6 px-6 md:grid-cols-3">
      <section aria-labelledby="audience" class="flex flex-col gap-4">
        <h2 id="audience" class="text-subheading">{{ t('services.audienceTitle') }}</h2>
        <ul class="flex flex-col gap-2">
          <li v-for="audience in content.services.audiences" :key="audience" class="flex gap-3">
            <span aria-hidden="true" class="mt-2 size-2 flex-none rounded-pill bg-orange-deep" />
            {{ audience }}
          </li>
        </ul>
      </section>
      <BaseCard as="section" aria-labelledby="rate" class="flex flex-col gap-2">
        <h2 id="rate" class="text-label uppercase">{{ t('services.rateTitle') }}</h2>
        <RateInfo />
        <p class="text-body-sm text-ink-muted">{{ t('services.rateNote') }}</p>
      </BaseCard>
      <BaseCard as="section" aria-labelledby="availability" class="flex flex-col gap-2">
        <h2 id="availability" class="text-label uppercase">
          {{ t('services.availabilityTitle') }}
        </h2>
        <p>{{ t('common.availability') }}</p>
        <p class="text-body-sm text-ink-muted">{{ t('common.zone') }}</p>
      </BaseCard>
    </div>

    <CtaBlock />
  </div>
</template>
