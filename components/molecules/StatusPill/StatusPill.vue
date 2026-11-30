<template>
  <div class="status"><ColorDot :color="color" :pulse="color" /><slot /></div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ color?: string }>(), { color: 'var(--up)' });
</script>

<style scoped lang="scss" src="./StatusPill.scss"></style>
