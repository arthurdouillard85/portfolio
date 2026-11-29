<script setup lang="ts">
defineProps<{ items: string[] }>()
</script>

<template>
  <ul class="flex flex-col gap-2">
    <li v-for="item in items" :key="item" class="flex gap-3 text-text-2">
      <span aria-hidden="true" class="mt-3 size-1.5 flex-none rounded-full bg-text-muted" />
      {{ item }}
    </li>
  </ul>
</template>
