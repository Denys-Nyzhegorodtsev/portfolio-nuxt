<template>
  <button type="button" role="tab" class="file" :aria-selected="selected">
    <ExtBadge :ext="name.split('.').pop()!" />{{ name }}
  </button>
</template>

<script setup lang="ts">
defineProps<{ name: string; selected?: boolean }>();
</script>

<style scoped lang="scss" src="./FileTab.scss"></style>
