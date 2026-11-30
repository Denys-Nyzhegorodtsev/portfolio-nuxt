<template>
  <span :class="percent >= 0 ? 'up' : 'down'">{{ percent >= 0 ? '+' : '' }}{{ percent.toFixed(2) }}%</span>
</template>

<script setup lang="ts">
/** Signed percentage: green when it grew, red when it fell. */
defineProps<{ percent: number }>();
</script>

<style scoped lang="scss" src="./PriceChange.scss"></style>
