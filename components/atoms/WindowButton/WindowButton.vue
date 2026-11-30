<template>
  <button type="button" class="light" :style="{ background: WINDOW_COLORS[action] }" :aria-label="label" :title="label">
    <svg viewBox="0 0 10 10" aria-hidden="true"><path :d="GLYPHS[action]" /></svg>
  </button>
</template>

<script setup lang="ts">
import type { WindowAction } from '~/utils/windowColors';

defineProps<{ action: WindowAction; label: string }>();

const GLYPHS: Record<WindowAction, string> = {
  close: 'M3 3l4 4M7 3 3 7',
  min: 'M2.5 5h5',
  max: 'M5 2.5v5M2.5 5h5',
};
</script>

<style scoped lang="scss" src="./WindowButton.scss"></style>
