<script setup lang="ts">
/**
 * Neutral placeholder for a missing image. Pass `src` (webp) and `alt`
 * once the real file exists: it then renders a lazy-loaded image.
 */
withDefaults(
  defineProps<{
    caption: string
    src?: string
    alt?: string
    width?: number
    height?: number
    eager?: boolean
  }>(),
  { src: undefined, alt: '', width: 1200, height: 750, eager: false },
)
</script>

<template>
  <figure class="flex flex-col gap-2">
    <img
      v-if="src"
      :src="src"
      :alt="alt"
      :width="width"
      :height="height"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      class="h-auto w-full rounded-lg border-2 border-ink object-cover"
    />
    <div
      v-else
      role="img"
      :aria-label="caption"
      class="flex w-full items-center justify-center rounded-lg border-2 border-dashed border-line-strong bg-surface-200 p-6"
      :style="{ aspectRatio: `${width} / ${height}` }"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        class="size-12 fill-none stroke-ink-muted stroke-2"
      >
        <rect x="5" y="9" width="38" height="30" rx="4" />
        <circle cx="17" cy="20" r="4" />
        <path d="M5 33 L18 25 L28 31 L35 26 L43 31" />
      </svg>
    </div>
    <figcaption class="text-body-sm text-ink-muted">{{ caption }}</figcaption>
  </figure>
</template>
