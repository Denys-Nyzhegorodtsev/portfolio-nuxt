<template>
  <section 
    ref="sectionRef"
    :class="[$style.section, { [$style.visible]: isVisible }]"
  >
    <slot />
  </section>
</template>

<script setup lang="ts">
const { elementRef: sectionRef, isVisible } = useScrollAnimation();
</script>

<style module lang="scss">
.section {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);

  &.visible {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
