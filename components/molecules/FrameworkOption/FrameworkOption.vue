<template>
  <component
    :is="href ? 'a' : 'span'"
    class="opt"
    :class="{ active, soon }"
    :href="href"
    :title="title"
    :aria-current="active ? 'page' : undefined"
    :aria-disabled="soon || undefined"
  >
    <FrameworkLogo :id="id" />{{ label }}<SoonBadge v-if="soon" :label="soonLabel" />
  </component>
</template>

<script setup lang="ts">
// Types
import type { FrameworkOptionProps } from './FrameworkOption.types';

/** One button of the framework switcher: this build, a link, or "soon". */
const props = defineProps<FrameworkOptionProps>();

const soon = computed(() => !props.active && !props.href);
</script>

<style scoped lang="scss" src="./FrameworkOption.scss"></style>
