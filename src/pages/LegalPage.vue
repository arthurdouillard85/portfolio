<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PageHeader from '@/components/layout/PageHeader.vue'
import { CONTACT_EMAIL, LEGAL } from '@/config'
import { useSeo } from '@/composables/useSeo'

const { t } = useI18n()
useSeo('legal')

const link = 'text-accent underline underline-offset-4 hover:text-accent-hover'
</script>

<template>
  <div class="flex flex-col gap-16">
    <PageHeader :title="t('legal.title')" />

    <div class="mx-auto flex w-full max-w-page flex-col gap-16 px-6">
      <section aria-labelledby="publisher" class="flex max-w-prose flex-col gap-4">
        <h2 id="publisher" class="text-h3">{{ t('legal.publisherTitle') }}</h2>
        <dl class="grid gap-x-8 gap-y-3 border-t border-border pt-4 sm:grid-cols-[auto_1fr]">
          <dt class="font-medium">{{ LEGAL.name }}</dt>
          <dd class="text-text-2">{{ t('legal.publisherStatus') }}</dd>
          <dt class="font-medium">{{ t('legal.siret') }}</dt>
          <dd class="text-text-2">{{ LEGAL.siret }}</dd>
          <dt class="font-medium">{{ t('legal.address') }}</dt>
          <dd class="text-text-2">
            {{ LEGAL.address.street }}, {{ LEGAL.address.postalCode }} {{ LEGAL.address.city }},
            {{ LEGAL.address.country }}
          </dd>
          <dt class="font-medium">{{ t('legal.email') }}</dt>
          <dd>
            <a :href="`mailto:${CONTACT_EMAIL}`" class="break-all" :class="link">
              {{ CONTACT_EMAIL }}
            </a>
          </dd>
          <dt class="font-medium">{{ t('legal.director') }}</dt>
          <dd class="text-text-2">{{ LEGAL.name }}</dd>
        </dl>
        <p class="text-text-2">{{ t('legal.vat') }}</p>
      </section>

      <section aria-labelledby="host" class="flex max-w-prose flex-col gap-4">
        <h2 id="host" class="text-h3">{{ t('legal.hostTitle') }}</h2>
        <p class="text-text-2">
          {{ LEGAL.host.name }}, {{ LEGAL.host.address }}.
          <a :href="LEGAL.host.url" :class="link" rel="noopener noreferrer">vercel.com</a>
        </p>
      </section>

      <section aria-labelledby="ip" class="flex max-w-prose flex-col gap-4">
        <h2 id="ip" class="text-h3">{{ t('legal.ipTitle') }}</h2>
        <p class="text-text-2">{{ t('legal.ipText') }}</p>
      </section>

      <section aria-labelledby="privacy" class="flex max-w-prose flex-col gap-4">
        <h2 id="privacy" class="text-h3">{{ t('legal.privacyTitle') }}</h2>
        <p class="text-text-2">{{ t('legal.privacyData') }}</p>
        <p class="text-text-2">{{ t('legal.privacyStats') }}</p>
        <p class="text-text-2">{{ t('legal.privacyContact') }}</p>
      </section>
    </div>
  </div>
</template>
