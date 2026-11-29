<script setup lang="ts">
/** Mid-Century `mc-card`: flat panel, large radius, 2px ink outline. */
withDefaults(
  defineProps<{
    tone?: 'neutral' | 'olive' | 'orange'
    as?: string
  }>(),
  { tone: 'neutral', as: 'article' },
)

const tones = {
  neutral: 'bg-surface-raised text-ink',
  olive: 'bg-olive text-on-olive',
  orange: 'bg-orange-deep text-on-orange',
} as const
</script>

<template>
  <component :is="as" class="rounded-lg border-2 border-ink p-6" :class="tones[tone]">
    <slot />
  </component>
</template>
