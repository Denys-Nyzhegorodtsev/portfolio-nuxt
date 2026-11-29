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

<style scoped>
.glow {
  position: fixed;
  left: 0;
  top: 0;
  width: 520px;
  height: 520px;
  margin: -260px 0 0 -260px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
  background: radial-gradient(circle, color-mix(in oklab, var(--accent-2) 10%, transparent), transparent 60%);
  transition: opacity 0.3s;
  opacity: 0;
}
</style>
