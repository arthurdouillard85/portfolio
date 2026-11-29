<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, type RouteLocationRaw } from 'vue-router'

/**
 * Pill button, 48 px high.
 * accent: main call to action (use sparingly) · dark: strong secondary · outline: secondary.
 */
const props = withDefaults(
  defineProps<{
    variant?: 'accent' | 'dark' | 'outline'
    size?: 'md' | 'sm'
    to?: RouteLocationRaw
    href?: string
    external?: boolean
  }>(),
  { variant: 'outline', size: 'md', to: undefined, href: undefined, external: false },
)

const variants = {
  accent: 'bg-accent text-white hover:bg-accent-hover',
  dark: 'bg-text text-white hover:bg-text-2',
  outline: 'border border-border-strong bg-bg text-text hover:bg-surface',
} as const

const sizes = {
  md: 'h-12 px-6 text-ui',
  sm: 'h-11 px-5 text-small',
} as const

const classes = computed(() => [
  'inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-colors',
  variants[props.variant],
  sizes[props.size],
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
