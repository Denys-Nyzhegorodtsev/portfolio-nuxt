<template>
  <span class="dot" :class="{ pulse }" :style="style" aria-hidden="true" />
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    /** Any CSS colour: '#00dc82', 'var(--up)' */
    color: string;
    /** Diameter in px */
    size?: number;
    /** Colour of the pulsing ring; no ring without it */
    pulse?: string;
  }>(),
  { size: 8, pulse: undefined },
);

const style = computed(() => ({
  '--dot-color': props.color,
  '--dot-size': `${props.size}px`,
  '--dot-pulse': props.pulse,
}));
</script>

<style scoped lang="scss" src="./ColorDot.scss"></style>
