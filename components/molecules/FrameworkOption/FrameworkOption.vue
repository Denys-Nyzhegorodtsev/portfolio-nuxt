<template>
  <component
    :is="href ? 'a' : 'span'"
    class="opt"
    :class="{ active }"
    :href="href"
    :title="title"
    :aria-current="active ? 'page' : undefined"
  >
    <FrameworkLogo :id="id" />{{ label }}
  </component>
</template>

<script setup lang="ts">
// Types
import type { FrameworkOptionProps } from './FrameworkOption.types';

/** One button of the framework switcher: this build, or a link to another one. */
defineProps<FrameworkOptionProps>();
</script>

<style scoped lang="scss" src="./FrameworkOption.scss"></style>
