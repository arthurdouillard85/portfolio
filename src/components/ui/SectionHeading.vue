<script setup lang="ts">
defineProps<{ title: string; id?: string; eyebrow?: string }>()
</script>

<template>
  <div class="flex flex-col gap-2">
    <p v-if="eyebrow" class="text-label text-olive uppercase">{{ eyebrow }}</p>
    <h2 :id="id" class="text-heading">{{ title }}</h2>
    <slot />
  </div>
</template>
