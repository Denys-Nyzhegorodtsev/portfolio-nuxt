<template>
  <component
    :is="tag"
    ref="el"
    class="btn"
    :class="{ primary: variant === 'primary' }"
    :href="href"
    :type="href ? undefined : 'button'"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener' : undefined"
    :download="download || undefined"
    data-inspect="button"
    v-on="magnet"
  >
    <slot />
    <AppIcon v-if="variant === 'primary'" name="arrowRight" />
  </component>
</template>

<script setup lang="ts">
const props = defineProps<{
  href?: string;
  variant?: 'primary' | 'ghost';
  external?: boolean;
  /** Save the linked file instead of opening it; a string sets the file name */
  download?: boolean | string;
}>();

const tag = computed(() => (props.href ? 'a' : 'button'));
const el = ref<HTMLElement | null>(null);
const magnet = useMagnetic(el);
</script>

<style scoped lang="scss" src="./MagneticButton.scss"></style>
