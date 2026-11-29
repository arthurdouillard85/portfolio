<script setup lang="ts">
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute } from 'vue-router'
import BaseButton from '@/components/ui/BaseButton.vue'
import { CONTACT_EMAIL } from '@/config'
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
  <header class="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur-sm">
    <div
      class="mx-auto flex min-h-18 max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-3"
    >
      <RouterLink :to="path('home')" class="text-brand text-text"> Arthur Douillard </RouterLink>

      <button
        type="button"
        class="inline-flex h-11 items-center gap-2 rounded-full border border-border-strong px-4 text-small font-medium lg:hidden"
        :aria-expanded="open"
        aria-controls="main-nav"
        @click="open = !open"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          class="size-5 fill-none stroke-current stroke-2"
          stroke-linecap="round"
        >
          <path v-if="open" d="M6 6 L18 18 M18 6 L6 18" />
          <path v-else d="M4 7 H20 M4 12 H20 M4 17 H20" />
        </svg>
        {{ t('a11y.menu') }}
      </button>

      <div
        id="main-nav"
        class="w-full flex-col gap-6 pb-4 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-9 lg:pb-0"
        :class="open ? 'flex' : 'hidden'"
      >
        <nav :aria-label="t('a11y.mainNav')">
          <ul class="flex flex-col gap-4 lg:flex-row lg:gap-9">
            <li v-for="item in items" :key="item">
              <RouterLink
                :to="path(item)"
                :aria-current="isActive(item) ? 'page' : undefined"
                class="text-ui underline-offset-8 hover:text-text"
                :class="
                  isActive(item)
                    ? 'font-medium text-text underline decoration-2'
                    : 'text-text-2 hover:underline'
                "
              >
                {{ t(`nav.${item}`) }}
              </RouterLink>
            </li>
          </ul>
        </nav>
        <div class="flex flex-wrap items-center gap-4">
          <LanguageSwitcher />
          <BaseButton variant="dark" size="sm" :href="`mailto:${CONTACT_EMAIL}`">
            {{ t('common.contactMe') }}
          </BaseButton>
        </div>
      </div>
    </div>
  </header>
</template>
