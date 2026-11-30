<template>
  <button class="tab" role="tab" type="button" :aria-selected="selected">{{ label }}</button>
</template>

<script setup lang="ts">
defineProps<{ label: string; selected?: boolean }>();
</script>

<style scoped lang="scss" src="./CodeTab.scss"></style>
