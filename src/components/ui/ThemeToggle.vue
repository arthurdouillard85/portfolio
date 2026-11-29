<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useTheme } from '@/composables/useTheme'

/** Mid-Century `mc-toggle`: switch with a visible label naming the current mode. */
const { t } = useI18n()
const { isDark, toggle } = useTheme()
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-checked="isDark"
    class="inline-flex items-center gap-3 rounded-pill border-2 border-ink bg-surface-raised py-2 pr-4 pl-2 text-body-sm font-medium text-ink"
    @click="toggle"
  >
    <span
      class="relative h-7 w-12 flex-none rounded-pill"
      :class="isDark ? 'bg-orange-deep' : 'bg-olive'"
    >
      <span
        class="absolute top-1 size-5 rounded-pill motion-safe:transition-[left]"
        :class="isDark ? 'left-6 bg-on-orange' : 'left-1 bg-on-olive'"
      />
    </span>
    <span>{{ isDark ? t('theme.dark') : t('theme.light') }}</span>
  </button>
</template>
