<template>
  <div ref="el" class="glow" aria-hidden="true" />
</template>

<script setup lang="ts">
// A soft light that follows the pointer. Only on devices with a mouse.
const el = ref<HTMLElement | null>(null);
const enabled = useMotionOk();

const move = (e: PointerEvent) => {
  if (!enabled.value || !el.value) return;
  el.value.style.opacity = '1';
  el.value.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
};

onMounted(() => addEventListener('pointermove', move, { passive: true }));
onBeforeUnmount(() => removeEventListener('pointermove', move));
</script>

<style scoped lang="scss" src="./CursorGlow.scss"></style>
