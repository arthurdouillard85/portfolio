<script setup lang="ts">
defineProps<{ title: string; intro?: string; overline?: string }>()
</script>

<template>
  <div
    class="mx-auto flex w-full max-w-page flex-col gap-6 border-b border-border px-6 pt-16 pb-12 lg:pt-24 lg:pb-16"
  >
    <p v-if="overline" class="text-overline text-text-muted uppercase">{{ overline }}</p>
    <h1 class="text-[2.5rem] leading-[1.15] font-semibold tracking-[-0.02em] sm:text-h1">
      {{ title }}
    </h1>
    <p v-if="intro" class="max-w-prose text-lead text-text-2">{{ intro }}</p>
    <slot />
  </div>
</template>
