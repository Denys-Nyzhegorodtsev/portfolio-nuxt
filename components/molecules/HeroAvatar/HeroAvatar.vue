<template>
  <span class="avatar-wrap" data-inspect="avatar">
    <button type="button" class="avatar" :aria-label="show" @click="dialog?.open()">
      <span class="face"><PhotoPicture alt="" lazy /></span>
    </button>

    <PhotoDialog ref="dialog" :alt="alt" :close="close" />
  </span>
</template>

<script setup lang="ts">
/**
 * On narrow screens the big portrait would push the name down, so the hero
 * shows a small round avatar next to the first name instead. Tapping it opens
 * the photo.
 */
defineProps<{ alt: string; show: string; close: string }>();

const dialog = ref<{ open: () => void } | null>(null);
</script>

<style scoped lang="scss" src="./HeroAvatar.scss"></style>
