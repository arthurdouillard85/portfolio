<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <a
    href="#main"
    class="sr-only rounded-pill border-2 border-ink bg-surface-raised px-6 py-3 font-medium focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
  >
    {{ t('a11y.skip') }}
  </a>
</template>
