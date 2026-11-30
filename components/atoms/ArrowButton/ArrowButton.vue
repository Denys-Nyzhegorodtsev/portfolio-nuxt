<template>
  <button type="button" class="arrow" :aria-label="label">{{ direction === 'prev' ? '‹' : '›' }}</button>
</template>

<script setup lang="ts">
defineProps<{ direction: 'prev' | 'next'; label: string }>();
</script>

<style scoped lang="scss" src="./ArrowButton.scss"></style>
