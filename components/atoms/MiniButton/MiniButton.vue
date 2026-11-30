<template>
  <component :is="href ? 'a' : 'button'" class="mini" :class="size" :type="href ? undefined : 'button'" :href="href">
    <slot />
  </component>
</template>

<script setup lang="ts">
/** A small bordered button, or a link when `href` is given. */
withDefaults(defineProps<{ href?: string; size?: 'sm' | 'md' }>(), { href: undefined, size: 'sm' });
</script>

<style scoped lang="scss" src="./MiniButton.scss"></style>
