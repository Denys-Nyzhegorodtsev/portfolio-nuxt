<template>
  <div class="eyebrow">{{ text }}</div>
</template>

<script setup lang="ts">
/** Small "// label" above a section title. */
defineProps<{ text: string }>();
</script>

<style scoped lang="scss" src="./SectionEyebrow.scss"></style>
