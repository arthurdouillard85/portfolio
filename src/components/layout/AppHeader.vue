<script setup lang="ts">
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute } from 'vue-router'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'
import { useLocale } from '@/composables/useLocale'
import type { PageKey } from '@/router/pages'
import LanguageSwitcher from './LanguageSwitcher.vue'

const { t } = useI18n()
const { path } = useLocale()
const route = useRoute()

const items: PageKey[] = ['projects', 'services', 'about', 'contact']
const open = ref(false)

watch(
  () => route.fullPath,
  () => {
    open.value = false
  },
)

function isActive(page: PageKey): boolean {
  const current = route.meta.page
  return current === page || (page === 'projects' && !!current?.startsWith('project-'))
}
</script>

<template>
  <header class="border-b-2 border-ink bg-surface-100">
    <div class="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 px-6 py-4">
      <RouterLink
        :to="path('home')"
        class="flex items-center gap-3 text-subheading hover:underline"
      >
        <svg aria-hidden="true" viewBox="0 0 32 32" class="size-8 flex-none">
          <circle class="fill-orange" cx="12" cy="12" r="10" />
          <path class="fill-olive" d="M14 32 V22 A9 9 0 0 1 32 22 V32 Z" />
        </svg>
        Arthur Douillard
      </RouterLink>

      <button
        type="button"
        class="inline-flex items-center gap-2 rounded-pill border-2 border-ink bg-surface-raised px-4 py-2 text-body-sm font-medium md:hidden"
        :aria-expanded="open"
        aria-controls="main-nav"
        @click="open = !open"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" class="size-5 fill-none stroke-ink stroke-2">
          <path v-if="open" d="M6 6 L18 18 M18 6 L6 18" />
          <path v-else d="M4 7 H20 M4 12 H20 M4 17 H20" />
        </svg>
        {{ t('a11y.menu') }}
      </button>

      <div
        id="main-nav"
        class="w-full flex-col gap-4 md:flex md:w-auto md:flex-row md:items-center"
        :class="open ? 'flex' : 'hidden'"
      >
        <nav :aria-label="t('a11y.mainNav')">
          <ul class="flex flex-col gap-1 md:flex-row md:gap-2">
            <li v-for="item in items" :key="item">
              <RouterLink
                :to="path(item)"
                :aria-current="isActive(item) ? 'page' : undefined"
                class="block rounded-pill px-4 py-2 font-medium hover:underline"
                :class="isActive(item) ? 'bg-orange-tint text-ink' : 'text-ink'"
              >
                {{ t(`nav.${item}`) }}
              </RouterLink>
            </li>
          </ul>
        </nav>
        <div class="flex flex-wrap items-center gap-3">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </div>
  </header>
</template>
