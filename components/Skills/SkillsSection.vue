<template>
  <section id="skills" class="flush">
    <div class="wrap">
      <div class="sec-head reveal">
        <div class="eyebrow">{{ c.skills.eyebrow }}</div>
        <h2>{{ c.skills.title }}</h2>
      </div>
      <div class="skills" data-inspect="skills">
        <div v-for="g in c.skills.groups" :key="g.tag" class="skill reveal">
          <h3>{{ g.title }} <code>{{ g.tag }}</code></h3>
          <div class="stack">
            <span v-for="item in g.items" :key="item" class="chip">{{ item }}</span>
          </div>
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

.skills {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.skill {
  padding: 1.3rem;
  border-radius: var(--r);
  border: 1px solid var(--line);
  background: linear-gradient(180deg, var(--surface), var(--bg-2));
  display: grid;
  gap: 0.9rem;
  align-content: start;
  transition: transform 0.3s, border-color 0.3s;

  &:hover {
    transform: translateY(-4px);
    border-color: var(--accent-3);
  }

  h3 {
    font: 600 1.05rem var(--font-display);
    display: flex;
    align-items: center;
    gap: 0.6rem;
  }

  code {
    font: 500 0.72rem var(--font-mono);
    color: var(--accent-3);
    background: color-mix(in oklab, var(--accent-3) 12%, transparent);
    padding: 0.15rem 0.4rem;
    border-radius: 5px;
  }
}

@media (max-width: 900px) {
  .skills {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 560px) {
  .skills {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
