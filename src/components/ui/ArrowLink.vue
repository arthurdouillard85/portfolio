<script setup lang="ts">
import { RouterLink, type RouteLocationRaw } from 'vue-router'

/** Text link followed by an arrow ("Lire l'étude de cas →"). */
defineProps<{ to: RouteLocationRaw }>()
</script>

<template>
  <RouterLink
    :to="to"
    class="group inline-flex items-center gap-2 text-ui font-medium text-text underline-offset-4 hover:underline"
  >
    <slot />
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      class="size-4 fill-none stroke-current stroke-2 transition-transform motion-safe:group-hover:translate-x-0.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  </RouterLink>
</template>
