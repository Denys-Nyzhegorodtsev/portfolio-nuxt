<template>
  <button class="btn-icon" type="button" :aria-label="label" :title="label" @click="toggle">
    <!-- the icon shows the theme you will switch to; CSS picks one, so SSR and client agree -->
    <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
    </svg>
    <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
    </svg>
  </button>
</template>

<script setup lang="ts">
defineProps<{ label: string }>();

// @nuxtjs/color-mode writes `dark` / `light` on <html> and remembers the choice
const colorMode = useColorMode();

const toggle = () => {
  colorMode.preference = colorMode.value === 'light' ? 'dark' : 'light';
};
</script>

<style scoped lang="scss">
.moon,
html.light .sun {
  display: none;
}
html.light .moon {
  display: block;
}
</style>
