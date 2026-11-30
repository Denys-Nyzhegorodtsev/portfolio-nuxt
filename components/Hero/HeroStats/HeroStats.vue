<template>
  <div class="stats" data-inspect="stats">
    <div v-for="(s, i) in stats" :key="s.label" class="stat">
      <b>{{ counters[i]?.value }}<em v-if="s.suffix">{{ s.suffix }}</em></b>
      <span class="lbl">{{ s.label }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ stats: { value: number; suffix?: string; label: string }[] }>();

// one counter per stat; values never change after load
const counters = props.stats.map((s) => useCountUp(s.value));
</script>

<style scoped lang="scss" src="./HeroStats.scss"></style>
