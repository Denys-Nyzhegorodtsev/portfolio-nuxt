<template>
  <figure class="portrait" data-inspect="portrait">
    <div class="frame">
      <picture>
        <source type="image/avif" :srcset="srcset('avif')" :sizes="SIZES" >
        <source type="image/webp" :srcset="srcset('webp')" :sizes="SIZES" >
        <img
          src="/images/me/me-720.webp"
          :alt="alt"
          width="720"
          height="900"
          decoding="async"
        >
      </picture>
    </div>
    <figcaption class="tag" aria-hidden="true"><ColorDot color="var(--accent-3)" :size="6" pulse="var(--up)" />~/me.avif</figcaption>
  </figure>
</template>

<script setup lang="ts">
/**
 * The owner's portrait: a 4:5 crop in a gradient frame that matches the name,
 * with a soft glow behind it. AVIF with a WebP fallback, two widths each.
 */
defineProps<{ alt: string }>();

/** ~330 px next to the name. Hidden on narrow screens, where "1px" makes it pick
 * the small file the avatar uses anyway, so nothing extra is downloaded. */
const SIZES = '(max-width: 1080px) 1px, 330px';
const srcset = (ext: 'avif' | 'webp') => `/images/me/me-360.${ext} 360w, /images/me/me-720.${ext} 720w`;
</script>

<style scoped lang="scss" src="./HeroPortrait.scss"></style>
