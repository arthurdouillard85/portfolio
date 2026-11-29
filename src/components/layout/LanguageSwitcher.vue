<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute } from 'vue-router'
import { useLocale } from '@/composables/useLocale'
import { LOCALES, type Locale } from '@/i18n/locales'

const { t } = useI18n()
const route = useRoute()
const { locale, path } = useLocale()

const labels: Record<Locale, string> = { fr: 'Français', en: 'English' }

/** Same page in the other language; home when the page is unknown (404). */
const links = computed(() =>
  LOCALES.map((target) => ({
    locale: target,
    to: path(route.meta.page ?? 'home', target),
    current: target === locale.value,
  })),
)
</script>

<template>
  <nav :aria-label="t('a11y.language')">
    <ul class="flex h-11 items-center gap-1 rounded-full border border-border-strong p-1">
      <li v-for="link in links" :key="link.locale">
        <RouterLink
          :to="link.to"
          :hreflang="link.locale"
          :lang="link.locale"
          :aria-current="link.current ? 'true' : undefined"
          class="flex h-8 items-center rounded-full px-3 text-small uppercase transition-colors"
          :class="
            link.current ? 'bg-surface font-semibold text-text' : 'text-text-2 hover:text-text'
          "
        >
          <span aria-hidden="true">{{ link.locale }}</span>
          <span class="sr-only">{{ labels[link.locale] }}</span>
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>
