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
    <ColorDot :color="color" :size="7" />{{ label }}<SoonBadge v-if="soon" :label="soonLabel" />
  </component>
</template>

<script setup lang="ts">
/** One button of the framework switcher: this build, a link, or "soon". */
const props = defineProps<{
  label: string;
  /** Brand colour of the dot */
  color: string;
  /** This build */
  active?: boolean;
  /** Where the other build lives; without it the button says "soon" */
  href?: string;
  soonLabel: string;
  title?: string;
}>();

const soon = computed(() => !props.active && !props.href);
</script>

<style scoped lang="scss" src="./FrameworkOption.scss"></style>
