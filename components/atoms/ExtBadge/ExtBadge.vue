<template>
  <span class="ext" :class="ext">{{ ext }}</span>
</template>

<script setup lang="ts">
/** File extension: vue, scss or anything else. */
defineProps<{ ext: string }>();
</script>

<style scoped lang="scss" src="./ExtBadge.scss"></style>
