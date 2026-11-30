<template>
  <div class="head">
    <SectionEyebrow :text="eyebrow" />
    <h2>{{ title }}</h2>
    <p v-if="text">{{ text }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{ eyebrow: string; title: string; text?: string }>();
</script>

<style scoped lang="scss" src="./SectionHead.scss"></style>
