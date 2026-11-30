<template>
  <button class="btn-icon" type="button" :aria-label="label" :title="label" @click="toggle">
    <!-- the icon shows the theme you will switch to; CSS picks one, so SSR and client agree -->
    <AppIcon class="sun" name="sun" />
    <AppIcon class="moon" name="moon" />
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

<style scoped lang="scss" src="./ThemeSwitcher.scss"></style>
