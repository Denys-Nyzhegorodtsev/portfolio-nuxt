<template>
  <kbd class="key">{{ label }}</kbd>
</template>

<script setup lang="ts">
defineProps<{ label: string }>();
</script>

<style scoped lang="scss" src="./KbdKey.scss"></style>
