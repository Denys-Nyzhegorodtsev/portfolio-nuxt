<template>
  <sup class="badge">{{ label }}</sup>
</template>

<script setup lang="ts">
defineProps<{ label: string }>();
</script>

<style scoped lang="scss" src="./SoonBadge.scss"></style>
