<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { SOCIAL_LINKS } from '@/config'

const { t } = useI18n()

const links = [
  { label: 'LinkedIn', href: SOCIAL_LINKS.linkedin },
  { label: 'GitHub', href: SOCIAL_LINKS.github },
  { label: 'GitLab', href: SOCIAL_LINKS.gitlab },
]
</script>

<template>
  <ul class="flex flex-col gap-2">
    <li v-for="link in links" :key="link.label">
      <a
        :href="link.href"
        target="_blank"
        rel="noopener noreferrer me"
        class="inline-flex items-center gap-2 text-body-sm font-medium hover:underline"
      >
        {{ link.label }}
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          class="size-3 fill-none stroke-current stroke-2"
        >
          <path d="M5 3 H13 V11 M13 3 L3 13" />
        </svg>
        <span class="sr-only">{{ t('a11y.newTab') }}</span>
      </a>
    </li>
  </ul>
</template>
