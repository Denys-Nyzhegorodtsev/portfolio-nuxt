<template>
  <section class="flush">
    <div class="wrap rt">
      <div class="reveal">
        <div class="eyebrow">{{ c.realtime.eyebrow }}</div>
        <h2>{{ c.realtime.title }}</h2>
        <p>{{ c.realtime.text }}</p>
      </div>
      <LiveTicker class="reveal" :connected="c.realtime.connected" :head="c.realtime.head" :note="c.realtime.note" />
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

.rt {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 2.5rem;
  align-items: center;

  h2 {
    font-size: var(--step-3);
    line-height: 1.08;
    font-weight: 800;
    margin-top: 1rem;
  }

  p {
    color: var(--muted);
    max-width: 52ch;
  }
}

@media (max-width: 900px) {
  .rt {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
