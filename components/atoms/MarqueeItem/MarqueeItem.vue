<template>
  <span class="item">{{ label }}</span>
</template>

<script setup lang="ts">
defineProps<{ label: string }>();
</script>

<style scoped lang="scss" src="./MarqueeItem.scss"></style>
