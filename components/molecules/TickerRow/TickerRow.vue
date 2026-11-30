<template>
  <tr :class="flash && `flash-${flash}`">
    <td>{{ pair }}</td>
    <td>{{ formatted }}</td>
    <td><PriceChange :percent="(price / open - 1) * 100" /></td>
    <td><SparkLine :values="history" /></td>
  </tr>
</template>

<script setup lang="ts">
const props = defineProps<{
  pair: string;
  price: number;
  /** Price the 24h change is counted from */
  open: number;
  history: number[];
  flash: 'up' | 'down' | null;
}>();

const formatted = computed(() =>
  props.price >= 1000
    ? props.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : props.price.toFixed(props.price < 10 ? 4 : 2),
);
</script>

<style scoped lang="scss" src="./TickerRow.scss"></style>
