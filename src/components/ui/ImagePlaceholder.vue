<script setup lang="ts">
/**
 * Neutral placeholder for a missing image (project visual, photo).
 * Pass `src` (webp) and `alt` once the real file exists: it then renders a lazy-loaded image.
 */
withDefaults(
  defineProps<{
    caption: string
    label?: string
    src?: string
    alt?: string
    width?: number
    height?: number
    eager?: boolean
    showCaption?: boolean
  }>(),
  {
    label: undefined,
    src: undefined,
    alt: '',
    width: 1200,
    height: 900,
    eager: false,
    showCaption: true,
  },
)
</script>

<template>
  <figure class="flex flex-col gap-3">
    <div class="overflow-hidden rounded-lg bg-surface">
      <img
        v-if="src"
        :src="src"
        :alt="alt"
        :width="width"
        :height="height"
        :loading="eager ? 'eager' : 'lazy'"
        decoding="async"
        class="h-auto w-full object-cover transition-transform duration-200 ease-out"
      />
      <div
        v-else
        role="img"
        :aria-label="caption"
        class="flex w-full items-center justify-center p-6 text-overline font-normal tracking-normal text-text-muted"
        :style="{ aspectRatio: `${width} / ${height}` }"
      >
        <span aria-hidden="true">{{ label ?? caption }}</span>
      </div>
    </div>
    <figcaption v-if="showCaption" class="text-small text-text-muted">{{ caption }}</figcaption>
  </figure>
</template>
