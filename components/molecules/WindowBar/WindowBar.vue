<template>
  <div class="bar">
    <ColorDot v-for="color in WINDOW_COLORS" :key="color" :color="color" :size="11" />
    <span class="title">{{ title }}</span>
  </div>
</template>

<script setup lang="ts">
/** Title bar of a drawn window. Its dots are only decoration. */
defineProps<{ title: string }>();
</script>

<style scoped lang="scss" src="./WindowBar.scss"></style>
