<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PageHeader from '@/components/layout/PageHeader.vue'
import BulletList from '@/components/sections/BulletList.vue'
import CtaBlock from '@/components/sections/CtaBlock.vue'
import RateInfo from '@/components/sections/RateInfo.vue'
import InfoPanel from '@/components/ui/InfoPanel.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { usePageContent } from '@/composables/usePageContent'
import { useSeo } from '@/composables/useSeo'

const { t } = useI18n()
const content = usePageContent()
useSeo('services')
</script>

<template>
  <div class="flex flex-col gap-16 lg:gap-24">
    <PageHeader :title="t('services.title')" :intro="t('services.intro')" />

    <section aria-labelledby="offer" class="mx-auto flex w-full max-w-page flex-col gap-8 px-6">
      <SectionHeading id="offer" :title="t('services.offerTitle')" />
      <ul class="grid gap-6 lg:grid-cols-3">
        <li v-for="item in content.services.items" :key="item.title">
          <InfoPanel class="flex h-full flex-col gap-2">
            <h3 class="text-h3">{{ item.title }}</h3>
            <p class="text-ui text-text-2">{{ item.text }}</p>
          </InfoPanel>
        </li>
      </ul>
    </section>

    <section aria-labelledby="quality" class="mx-auto flex w-full max-w-page flex-col gap-8 px-6">
      <SectionHeading id="quality" :title="t('services.qualityTitle')" />
      <ol class="grid gap-10 border-t border-border pt-10 lg:grid-cols-3 lg:gap-6">
        <li
          v-for="(item, index) in content.services.quality"
          :key="item.title"
          class="flex flex-col gap-2"
        >
          <span aria-hidden="true" class="text-overline text-text-muted">
            {{ String(index + 1).padStart(2, '0') }}
          </span>
          <h3 class="text-h3">{{ item.title }}</h3>
          <p class="text-ui text-text-2">{{ item.text }}</p>
        </li>
      </ol>
    </section>

    <div class="mx-auto grid w-full max-w-page gap-6 px-6 lg:grid-cols-3">
      <section aria-labelledby="audience" class="flex flex-col gap-4 p-7 lg:pl-0">
        <h2 id="audience" class="text-overline text-text-muted uppercase">
          {{ t('services.audienceTitle') }}
        </h2>
        <BulletList :items="content.services.audiences" />
      </section>
      <InfoPanel as="section" aria-labelledby="rate" class="flex flex-col gap-3">
        <h2 id="rate" class="text-overline text-text-muted uppercase">
          {{ t('services.rateTitle') }}
        </h2>
        <RateInfo />
        <p class="text-small text-text-2">{{ t('services.rateNote') }}</p>
      </InfoPanel>
      <InfoPanel as="section" aria-labelledby="availability" class="flex flex-col gap-3">
        <h2 id="availability" class="text-overline text-text-muted uppercase">
          {{ t('services.availabilityTitle') }}
        </h2>
        <p class="text-ui">{{ t('common.availability') }}</p>
        <p class="text-small text-text-2">{{ t('common.zone') }}</p>
      </InfoPanel>
    </div>

    <CtaBlock />
  </div>
</template>
