<script setup lang="ts">
/** Light grey panel (surface), no border, no shadow. */
withDefaults(defineProps<{ as?: string }>(), { as: 'div' })
</script>

<template>
  <component :is="as" class="rounded-lg bg-surface p-7">
    <slot />
  </component>
</template>
