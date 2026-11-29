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

<style scoped lang="scss">
.stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  margin-top: 3.5rem;
  border: 1px solid var(--line);
  border-radius: var(--r);
  overflow: hidden;
  background: var(--line);
}

.stat {
  background: color-mix(in oklab, var(--surface) 88%, transparent);
  padding: 1.2rem 1.3rem;
  display: grid;
  gap: 0.2rem;

  b {
    font: 800 var(--step-3) / 1 var(--font-display);
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.03em;
  }

  em {
    font-style: normal;
    color: var(--accent);
  }
}

.lbl {
  color: var(--muted);
  font-size: 0.88rem;
}

@media (max-width: 760px) {
  .stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
