<template>
  <article ref="el" class="card reveal" :class="{ wide: project.wide }" data-inspect="card" v-on="tilt">
    <div class="top">
      <h3>{{ project.name }}</h3>
      <span class="when">{{ project.when }}</span>
    </div>
    <div class="role">{{ project.role }}</div>
    <p>{{ project.text }}</p>
    <div class="stack">
      <span v-for="t in project.stack" :key="t" class="chip">{{ t }}</span>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Project } from '~/content/types';

defineProps<{ project: Project }>();

const el = ref<HTMLElement | null>(null);
const tilt = useTilt(el, { max: 6 });
</script>

<style scoped lang="scss">
.card {
  position: relative;
  padding: 1.5rem;
  border: 1px solid var(--line);
  border-radius: var(--r);
  background: var(--surface);
  transform-style: preserve-3d;
  transition: transform 0.35s var(--ease-out), border-color 0.3s;
  overflow: hidden;
  display: grid;
  gap: 0.7rem;
  align-content: start;

  // spotlight that follows the pointer (--mx / --my come from useTilt)
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklab, var(--accent-2) 16%, transparent), transparent 45%);
    opacity: 0;
    transition: opacity 0.3s;
    pointer-events: none;
  }

  &:hover {
    border-color: color-mix(in oklab, var(--accent-2) 50%, var(--line));
    &::before {
      opacity: 1;
    }
  }
}

.wide {
  grid-column: 1 / -1;
}

.top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  flex-wrap: wrap;
}

h3 {
  font-size: var(--step-2);
  font-weight: 700;
}

.when {
  font: 500 0.78rem var(--font-mono);
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}

.role {
  font: 500 0.85rem var(--font-mono);
  color: var(--accent);
}

p {
  margin: 0;
  color: var(--muted);
  font-size: 0.95rem;
}

.stack {
  margin-top: 0.3rem;
}
</style>
