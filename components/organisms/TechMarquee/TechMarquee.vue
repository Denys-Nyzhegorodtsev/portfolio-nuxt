<template>
  <div class="marquee" :aria-label="label" data-inspect="marquee">
    <!-- the list is rendered twice; the track scrolls by half its width and loops -->
    <div class="track">
      <MarqueeItem v-for="(t, i) in [...items, ...items]" :key="i" :label="t" :aria-hidden="i >= items.length || undefined" />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ items: string[]; label?: string }>();
</script>

<style scoped lang="scss" src="./TechMarquee.scss"></style>
