<template>
  <svg class="spark" viewBox="0 0 70 22" aria-hidden="true">
    <polyline :points="points" fill="none" :stroke="up ? 'var(--up)' : 'var(--down)'" stroke-width="1.5" stroke-linejoin="round" />
  </svg>
</template>

<script setup lang="ts">
const props = defineProps<{ values: number[] }>();

const up = computed(() => props.values.at(-1)! >= props.values[0]);

// scale the series into a 70 × 22 box with 1px padding
const points = computed(() => {
  const v = props.values;
  const min = Math.min(...v);
  const range = Math.max(...v) - min || 1;
  return v
    .map((n, i) => `${((i / (v.length - 1)) * 68 + 1).toFixed(1)},${(21 - ((n - min) / range) * 20).toFixed(1)}`)
    .join(' ');
});
</script>

<style scoped>
.spark {
  width: 70px;
  height: 22px;
  vertical-align: middle;
}
</style>
