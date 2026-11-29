<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { DAILY_RATE_EUR, SHOW_RATE } from '@/config'

const { t } = useI18n()
</script>

<template>
  <p class="text-subheading">
    {{ SHOW_RATE ? t('services.rate', { rate: DAILY_RATE_EUR }) : t('services.onQuote') }}
  </p>
</template>
