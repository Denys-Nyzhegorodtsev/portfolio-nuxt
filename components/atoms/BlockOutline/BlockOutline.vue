<template>
  <div class="hl" :class="{ on: visible && box }" :style="style" aria-hidden="true">
    <div v-if="label" class="hl-label">{{ label }}</div>
  </div>
</template>

<script setup lang="ts">
/** Outline around a block on the page, with its name on top. */
const props = defineProps<{ box: DOMRect | null; label?: string; visible?: boolean }>();

const style = computed(() =>
  props.box
    ? {
        left: `${props.box.left - 4}px`,
        top: `${props.box.top - 4}px`,
        width: `${props.box.width + 8}px`,
        height: `${props.box.height + 8}px`,
      }
    : undefined,
);
</script>

<style scoped lang="scss" src="./BlockOutline.scss"></style>
