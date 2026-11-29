<script setup lang="ts">
defineProps<{ title: string; intro?: string; eyebrow?: string }>()
</script>

<template>
  <div class="mx-auto flex w-full max-w-page flex-col gap-4 px-6 pt-12 pb-8 md:pt-16">
    <p v-if="eyebrow" class="text-label text-olive uppercase">{{ eyebrow }}</p>
    <h1 class="text-display-lg">{{ title }}</h1>
    <p v-if="intro" class="max-w-prose text-subheading font-normal text-ink-muted">{{ intro }}</p>
    <slot />
  </div>
</template>
