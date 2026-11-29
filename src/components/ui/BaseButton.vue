<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, type RouteLocationRaw } from 'vue-router'

/** Mid-Century `mc-btn`: flat pill, 2px ink outline, no shadow. */
const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'neutral'
    to?: RouteLocationRaw
    href?: string
    external?: boolean
  }>(),
  { variant: 'neutral', to: undefined, href: undefined, external: false },
)

const variants = {
  primary: 'bg-orange-deep text-on-orange',
  secondary: 'bg-olive text-on-olive',
  neutral: 'bg-surface-raised text-ink',
} as const

const classes = computed(() => [
  'inline-flex items-center justify-center gap-2 rounded-pill border-2 border-ink px-6 py-3',
  'text-body font-medium underline-offset-3 hover:underline motion-safe:active:translate-y-0.5',
  variants[props.variant],
])
</script>

<template>
  <RouterLink v-if="to" :to="to" :class="classes"><slot /></RouterLink>
  <a
    v-else-if="href"
    :href="href"
    :class="classes"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
  >
    <slot />
  </a>
  <button v-else type="button" :class="classes"><slot /></button>
</template>
