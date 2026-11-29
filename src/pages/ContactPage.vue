<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PageHeader from '@/components/layout/PageHeader.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import SocialLinks from '@/components/ui/SocialLinks.vue'
import { CONTACT_EMAIL } from '@/config'
import { useSeo } from '@/composables/useSeo'

const { t } = useI18n()
useSeo('contact')
</script>

<template>
  <div class="flex flex-col gap-12">
    <PageHeader :title="t('contact.title')" :intro="t('contact.intro')" />

    <div class="mx-auto grid w-full max-w-page gap-6 px-6 md:grid-cols-[2fr_1fr]">
      <BaseCard as="section" aria-labelledby="email" class="flex flex-col gap-4">
        <h2 id="email" class="text-label uppercase">{{ t('contact.emailLabel') }}</h2>
        <p class="text-subheading break-all">{{ CONTACT_EMAIL }}</p>
        <div>
          <BaseButton variant="primary" :href="`mailto:${CONTACT_EMAIL}`">
            {{ t('common.writeMe') }}
          </BaseButton>
        </div>
        <p>{{ t('common.availability') }}</p>
        <p class="text-body-sm text-ink-muted">{{ t('common.zone') }}</p>
      </BaseCard>

      <section aria-labelledby="elsewhere" class="flex flex-col gap-4 p-6">
        <h2 id="elsewhere" class="text-label uppercase">{{ t('contact.elsewhere') }}</h2>
        <SocialLinks />
      </section>
    </div>
  </div>
</template>
