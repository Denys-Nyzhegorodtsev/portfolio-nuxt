<template>
  <component :is="as">
    <h2>{{ title }}</h2>
    <slot />
  </component>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ title: string; as?: 'div' | 'nav' }>(), { as: 'div' });
</script>

<style scoped lang="scss" src="./FooterColumn.scss"></style>
