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
  <ul class="flex flex-col gap-3">
    <li v-for="link in links" :key="link.label">
      <a
        :href="link.href"
        target="_blank"
        rel="noopener noreferrer me"
        class="inline-flex items-center gap-2 text-ui text-text-2 underline-offset-4 hover:text-text hover:underline"
      >
        {{ link.label }}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          class="size-4 fill-none stroke-current stroke-2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M7 17L17 7M8 7h9v9" />
        </svg>
        <span class="sr-only">{{ t('a11y.newTab') }}</span>
      </a>
    </li>
  </ul>
</template>
