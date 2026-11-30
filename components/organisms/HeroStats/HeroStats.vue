<template>
  <div class="stats" data-inspect="stats">
    <StatCard v-for="s in stats" :key="s.label" :value="s.value" :suffix="s.suffix" :label="s.label" />
  </div>
</template>

<script setup lang="ts">
defineProps<{ stats: { value: number; suffix?: string; label: string }[] }>();
</script>

<style scoped lang="scss" src="./HeroStats.scss"></style>
