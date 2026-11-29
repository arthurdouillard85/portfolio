<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PageHeader from '@/components/layout/PageHeader.vue'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import InfoPanel from '@/components/ui/InfoPanel.vue'
import SocialLinks from '@/components/ui/SocialLinks.vue'
import { CONTACT_EMAIL } from '@/config'
import { useSeo } from '@/composables/useSeo'

const { t } = useI18n()
useSeo('contact')
</script>

<template>
  <div class="flex flex-col gap-16 lg:gap-24">
    <PageHeader :title="t('contact.title')" :intro="t('contact.intro')" />

    <div class="mx-auto grid w-full max-w-page gap-6 px-6 lg:grid-cols-12">
      <InfoPanel as="section" aria-labelledby="email" class="flex flex-col gap-5 lg:col-span-8">
        <h2 id="email" class="text-overline text-text-muted uppercase">
          {{ t('contact.emailLabel') }}
        </h2>
        <p class="text-h3 break-all">{{ CONTACT_EMAIL }}</p>
        <div>
          <BaseButton variant="accent" :href="`mailto:${CONTACT_EMAIL}`">
            {{ t('common.writeMe') }}
          </BaseButton>
        </div>
        <BaseBadge tone="success" class="self-start">{{ t('common.availableTag') }}</BaseBadge>
        <p class="text-ui text-text-2">{{ t('common.availability') }}</p>
        <p class="text-small text-text-2">{{ t('common.zone') }}</p>
      </InfoPanel>

      <section aria-labelledby="elsewhere" class="flex flex-col gap-4 p-7 lg:col-span-4">
        <h2 id="elsewhere" class="text-overline text-text-muted uppercase">
          {{ t('contact.elsewhere') }}
        </h2>
        <SocialLinks />
      </section>
    </div>
  </div>
</template>
