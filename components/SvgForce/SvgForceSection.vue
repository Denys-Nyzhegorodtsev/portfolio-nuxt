<template>
  <section id="svgforce">
    <div class="wrap feature">
      <div class="reveal" data-inspect="svgforce">
        <div class="eyebrow">{{ c.svgforce.eyebrow }}</div>
        <h3>{{ c.svgforce.title }}</h3>
        <p>{{ c.svgforce.text }}</p>
        <ul class="checks">
          <li v-for="item in c.svgforce.checks" :key="item">{{ item }}</li>
        </ul>
        <div class="stack">
          <span v-for="t in c.svgforce.stack" :key="t" class="chip">{{ t }}</span>
        </div>
      </div>
      <ConverterDemo class="reveal" :preview-label="c.svgforce.previewLabel" />
    </div>
  </section>
</template>

<script setup lang="ts">
const c = useContent();
</script>

<style scoped lang="scss">
.feature {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: 2.5rem;
  align-items: center;

  h3 {
    font-size: var(--step-3);
    font-weight: 800;
    line-height: 1.05;
    margin-top: 1rem;
  }

  p {
    color: var(--muted);
    margin: 1rem 0 0;
    max-width: 56ch;
  }
}

.checks {
  list-style: none;
  padding: 0;
  margin: 1.4rem 0 0;
  display: grid;
  gap: 0.55rem;

  li {
    display: grid;
    grid-template-columns: 20px minmax(0, 1fr);
    gap: 0.6rem;
    font-size: 0.95rem;

    &::before {
      content: '';
      width: 16px;
      height: 16px;
      margin-top: 0.25rem;
      border-radius: 5px;
      background: color-mix(in oklab, var(--accent-3) 22%, transparent);
      border: 1px solid var(--accent-3);
    }
  }
}

.stack {
  margin-top: 1.4rem;
}

@media (max-width: 900px) {
  .feature {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
