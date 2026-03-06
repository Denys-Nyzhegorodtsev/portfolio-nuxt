<template>
  <div :class="[$style.logo, $style[resolvedTheme]]" />
</template>

<script lang="ts" setup>
  import { computed, onMounted, ref } from 'vue';
  import { useColorMode } from '@vueuse/core';

  const colorMode = useColorMode();
  const isMounted = ref(false);

  const resolvedTheme = computed(() => (isMounted.value ? colorMode.value : 'light'));

  onMounted(() => {
    isMounted.value = true;
  });
</script>

<style module type="scss" src="./Logo.module.scss"></style>
