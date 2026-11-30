<template>
  <div class="stat">
    <StatValue :value="value" :suffix="suffix" />
    <span class="lbl">{{ label }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{ value: number; suffix?: string; label: string }>();
</script>

<style scoped lang="scss" src="./StatCard.scss"></style>
