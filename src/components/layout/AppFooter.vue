<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import SocialLinks from '@/components/ui/SocialLinks.vue'
import { CONTACT_EMAIL } from '@/config'
import { useLocale } from '@/composables/useLocale'
import type { PageKey } from '@/router/pages'

const { t } = useI18n()
const { path } = useLocale()

const items: PageKey[] = ['projects', 'services', 'about', 'contact', 'legal']
const year = new Date().getFullYear()
</script>

<template>
  <footer class="mt-24 border-t border-border lg:mt-32">
    <div class="mx-auto grid max-w-page gap-12 px-6 py-16 sm:grid-cols-3">
      <div class="flex flex-col gap-2">
        <p class="text-brand">Arthur Douillard</p>
        <p class="text-small text-text-2">{{ t('footer.tagline') }}</p>
        <p class="text-small text-text-muted">{{ t('common.zone') }}</p>
        <a
          :href="`mailto:${CONTACT_EMAIL}`"
          class="mt-2 text-small break-all text-accent underline underline-offset-4 hover:text-accent-hover"
        >
          {{ CONTACT_EMAIL }}
        </a>
      </div>
      <nav :aria-label="t('a11y.footerNav')">
        <ul class="flex flex-col gap-3">
          <li v-for="item in items" :key="item">
            <RouterLink
              :to="path(item)"
              class="text-ui text-text-2 underline-offset-4 hover:text-text hover:underline"
            >
              {{ t(`nav.${item}`) }}
            </RouterLink>
          </li>
        </ul>
      </nav>
      <SocialLinks />
    </div>
    <div class="border-t border-border">
      <p class="mx-auto max-w-page px-6 py-6 text-small text-text-muted">
        © {{ year }} Arthur Douillard · {{ t('legal.vat') }}
      </p>
    </div>
  </footer>
</template>
