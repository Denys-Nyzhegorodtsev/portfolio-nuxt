<template>
  <picture>
    <source type="image/avif" :srcset="srcset('avif')" :sizes="sizes" >
    <img
      :src="`/images/me/me-${sizes ? 720 : 360}.webp`"
      :srcset="srcset('webp')"
      :sizes="sizes"
      :alt="alt"
      :width="sizes ? 720 : 360"
      :height="sizes ? 900 : 450"
      :loading="lazy ? 'lazy' : undefined"
      decoding="async"
    >
  </picture>
</template>

<script setup lang="ts">
/** The owner's photo, 4:5. AVIF with a WebP fallback, two widths each. */
const props = defineProps<{
  alt: string;
  /** `sizes` of the image; without it only the small file is used */
  sizes?: string;
  lazy?: boolean;
}>();

const srcset = (ext: 'avif' | 'webp') =>
  props.sizes ? `/images/me/me-360.${ext} 360w, /images/me/me-720.${ext} 720w` : `/images/me/me-360.${ext}`;
</script>
