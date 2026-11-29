<script setup lang="ts">
/** Mid-Century `mc-badge`: small pill qualifying an item with one word. */
withDefaults(defineProps<{ tone?: 'neutral' | 'olive' | 'orange' }>(), { tone: 'neutral' })

const tones = {
  neutral: 'bg-surface-200 text-ink',
  olive: 'bg-olive-tint text-olive-deep',
  orange: 'bg-orange-tint text-ink',
} as const
</script>

<template>
  <span
    class="inline-flex items-center gap-1 rounded-pill px-3 py-1 text-caption"
    :class="tones[tone]"
  >
    <slot />
  </span>
</template>
