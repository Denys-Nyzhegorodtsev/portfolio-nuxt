<template>
  <div class="steps">
    <ArrowButton direction="prev" label="Previous" :disabled="first" @click="$emit('prev')" />
    <span class="caption">{{ caption }}</span>
    <ArrowButton direction="next" label="Next" @click="$emit('next')" />
  </div>
</template>

<script setup lang="ts">
/** ‹ caption › under a preview. */
defineProps<{ caption: string; first?: boolean }>();
defineEmits<{ prev: []; next: [] }>();
</script>

<style scoped lang="scss" src="./StepNav.scss"></style>
