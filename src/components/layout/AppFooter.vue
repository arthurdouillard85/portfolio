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
  <footer class="mt-12 bg-surface-200">
    <div class="mx-auto flex max-w-page flex-col gap-8 px-6 py-12 md:flex-row md:justify-between">
      <div class="flex flex-col gap-2">
        <p class="text-subheading">Arthur Douillard</p>
        <p class="text-body-sm text-ink-muted">{{ t('footer.tagline') }}</p>
        <p class="text-body-sm text-ink-muted">{{ t('common.zone') }}</p>
        <a :href="`mailto:${CONTACT_EMAIL}`" class="text-body-sm font-medium underline">
          {{ CONTACT_EMAIL }}
        </a>
      </div>
      <nav :aria-label="t('a11y.footerNav')">
        <ul class="flex flex-col gap-2">
          <li v-for="item in items" :key="item">
            <RouterLink :to="path(item)" class="text-body-sm hover:underline">
              {{ t(`nav.${item}`) }}
            </RouterLink>
          </li>
        </ul>
      </nav>
      <SocialLinks />
    </div>
    <div class="border-t-2 border-line">
      <p class="mx-auto max-w-page px-6 py-4 text-caption text-ink-muted">
        © {{ year }} Arthur Douillard · {{ t('legal.vat') }}
      </p>
    </div>
  </footer>
</template>
