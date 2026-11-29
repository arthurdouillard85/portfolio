<script setup lang="ts">
defineProps<{ title: string; id?: string; overline?: string; intro?: string }>()
</script>

<template>
  <div class="flex flex-col gap-3">
    <p v-if="overline" class="text-overline text-text-muted uppercase">{{ overline }}</p>
    <h2 :id="id" class="text-h2 max-sm:text-[1.75rem]">{{ title }}</h2>
    <p v-if="intro" class="max-w-prose text-text-2">{{ intro }}</p>
  </div>
</template>
