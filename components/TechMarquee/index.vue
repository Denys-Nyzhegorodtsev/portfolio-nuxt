<template>
  <div class="marquee" :aria-label="label" data-inspect="marquee">
    <!-- the list is rendered twice; the track scrolls by half its width and loops -->
    <div class="track">
      <span v-for="(t, i) in [...items, ...items]" :key="i" :aria-hidden="i >= items.length || undefined">{{ t }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ items: string[]; label?: string }>();
</script>

<style scoped lang="scss">
.marquee {
  border-block: 1px solid var(--line);
  overflow: hidden;
  padding-block: 1rem;
  background: var(--bg-2);
  mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);

  &:hover .track {
    animation-play-state: paused;
  }
}

.track {
  display: flex;
  gap: 2.6rem;
  width: max-content;
  animation: scroll 40s linear infinite;
  font: 500 1.05rem var(--font-mono);
  color: var(--muted);

  span {
    display: inline-flex;
    align-items: center;
    gap: 2.6rem;
    white-space: nowrap;

    &::after {
      content: '◆';
      color: var(--accent);
      font-size: 0.6rem;
    }
  }
}

@keyframes scroll {
  to {
    transform: translateX(-50%);
  }
}
</style>
