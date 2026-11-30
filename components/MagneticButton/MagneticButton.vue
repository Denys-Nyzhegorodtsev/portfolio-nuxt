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
    <svg v-if="variant === 'primary'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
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
