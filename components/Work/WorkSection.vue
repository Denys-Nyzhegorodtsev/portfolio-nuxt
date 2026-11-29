<template>
  <section id="work" class="flush">
    <div class="wrap">
      <div class="sec-head reveal">
        <div class="eyebrow">{{ c.work.eyebrow }}</div>
        <h2>{{ c.work.title }}</h2>
        <p>{{ c.work.text }}</p>
      </div>

      <div class="grid" data-inspect="work">
        <ProjectCard v-for="p in c.work.projects" :key="p.name" :project="p" />
      </div>

      <div class="earlier reveal">
        <div v-for="e in c.work.earlier" :key="e.name">
          <span class="when">{{ e.when }}</span>
          <b>{{ e.name }}</b>
          <span>{{ e.text }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const c = useContent();
</script>

<style scoped lang="scss">
.flush {
  padding-top: 0;
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.earlier {
  margin-top: 2.5rem;
  border-top: 1px dashed var(--line);
  padding-top: 2rem;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;

  div {
    display: grid;
    gap: 0.25rem;
  }

  b {
    font: 600 1.05rem var(--font-display);
  }

  span {
    color: var(--muted);
    font-size: 0.9rem;
  }

  .when {
    font: 500 0.78rem var(--font-mono);
    color: var(--faint);
  }
}

@media (max-width: 760px) {
  .grid,
  .earlier {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
