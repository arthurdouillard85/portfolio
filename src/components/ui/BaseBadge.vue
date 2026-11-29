<script setup lang="ts">
/** Tag / badge, 32 px pill. `success` shows a status dot. */
withDefaults(defineProps<{ tone?: 'neutral' | 'outline' | 'accent' | 'success' }>(), {
  tone: 'neutral',
})

const tones = {
  neutral: 'bg-surface text-text-2',
  outline: 'border border-border text-text-2',
  accent: 'bg-accent-soft font-medium text-accent-hover',
  success: 'bg-success-soft font-medium text-success',
} as const
</script>

<template>
  <span
    class="inline-flex h-8 items-center gap-2 rounded-full px-3.5 text-overline tracking-normal"
    :class="tones[tone]"
  >
    <span v-if="tone === 'success'" aria-hidden="true" class="size-2 rounded-full bg-success" />
    <slot />
  </span>
</template>
