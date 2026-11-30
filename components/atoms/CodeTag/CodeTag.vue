<template>
  <code class="tag">{{ label }}</code>
</template>

<script setup lang="ts">
defineProps<{ label: string }>();
</script>

<style scoped lang="scss" src="./CodeTag.scss"></style>
