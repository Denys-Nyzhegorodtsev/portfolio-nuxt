<template>
  <button type="button" class="round" :aria-label="label">
    <AppIcon name="close" />
  </button>
</template>

<script setup lang="ts">
defineProps<{ label: string }>();
</script>

<style scoped lang="scss" src="./CloseButton.scss"></style>
