<template>
  <figure class="portrait" data-inspect="portrait">
    <div class="frame">
      <PhotoPicture class="pic" :alt="alt" :sizes="SIZES" />
    </div>
    <figcaption class="tag" aria-hidden="true"><ColorDot color="var(--accent-3)" :size="6" pulse="var(--up)" />~/me.avif</figcaption>
  </figure>
</template>

<script setup lang="ts">
/**
 * The owner's portrait: a 4:5 crop in a gradient frame that matches the name,
 * with a soft glow behind it.
 */
defineProps<{ alt: string }>();

/** ~330 px next to the name. Hidden on narrow screens, where "1px" makes it pick
 * the small file the avatar uses anyway, so nothing extra is downloaded. */
const SIZES = '(max-width: 1080px) 1px, 330px';
</script>

<style scoped lang="scss" src="./HeroPortrait.scss"></style>
