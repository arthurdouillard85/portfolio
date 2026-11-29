<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PageHeader from '@/components/layout/PageHeader.vue'
import { CONTACT_EMAIL, LEGAL } from '@/config'
import { useSeo } from '@/composables/useSeo'

const { t } = useI18n()
useSeo('legal')
</script>

<template>
  <div class="flex flex-col gap-12">
    <PageHeader :title="t('legal.title')" />

    <div class="mx-auto flex w-full max-w-page flex-col gap-12 px-6">
      <section aria-labelledby="publisher" class="flex max-w-prose flex-col gap-4">
        <h2 id="publisher" class="text-heading">{{ t('legal.publisherTitle') }}</h2>
        <dl class="grid gap-x-6 gap-y-2 sm:grid-cols-[auto_1fr]">
          <dt class="font-medium">{{ LEGAL.name }}</dt>
          <dd>{{ t('legal.publisherStatus') }}</dd>
          <dt class="font-medium">{{ t('legal.siret') }}</dt>
          <dd>{{ LEGAL.siret }}</dd>
          <dt class="font-medium">{{ t('legal.address') }}</dt>
          <dd>
            {{ LEGAL.address.street }}, {{ LEGAL.address.postalCode }} {{ LEGAL.address.city }},
            {{ LEGAL.address.country }}
          </dd>
          <dt class="font-medium">{{ t('legal.email') }}</dt>
          <dd>
            <a :href="`mailto:${CONTACT_EMAIL}`" class="break-all underline">{{ CONTACT_EMAIL }}</a>
          </dd>
          <dt class="font-medium">{{ t('legal.director') }}</dt>
          <dd>{{ LEGAL.name }}</dd>
        </dl>
        <p class="text-ink-muted">{{ t('legal.vat') }}</p>
      </section>

      <section aria-labelledby="host" class="flex max-w-prose flex-col gap-4">
        <h2 id="host" class="text-heading">{{ t('legal.hostTitle') }}</h2>
        <p>
          {{ LEGAL.host.name }}, {{ LEGAL.host.address }}.
          <a :href="LEGAL.host.url" class="underline" rel="noopener noreferrer">vercel.com</a>
        </p>
      </section>

      <section aria-labelledby="ip" class="flex max-w-prose flex-col gap-4">
        <h2 id="ip" class="text-heading">{{ t('legal.ipTitle') }}</h2>
        <p>{{ t('legal.ipText') }}</p>
      </section>

      <section aria-labelledby="privacy" class="flex max-w-prose flex-col gap-4">
        <h2 id="privacy" class="text-heading">{{ t('legal.privacyTitle') }}</h2>
        <p>{{ t('legal.privacyData') }}</p>
        <p>{{ t('legal.privacyStats') }}</p>
        <p>{{ t('legal.privacyContact') }}</p>
      </section>
    </div>
  </div>
</template>
