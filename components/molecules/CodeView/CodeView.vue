<template>
  <div ref="scroller" class="view">
    <div class="ln">{{ numbers }}</div>
    <!-- eslint-disable-next-line vue/no-v-html -- highlight() escapes the source -->
    <pre v-html="html" />
  </div>
</template>

<script setup lang="ts">
/** Highlighted source with line numbers. `html` is the output of highlight(). */
const props = defineProps<{ html: string; lines: number }>();

const scroller = ref<HTMLElement | null>(null);
const numbers = computed(() => Array.from({ length: props.lines }, (_, i) => i + 1).join('\n'));

defineExpose({ scrollToTop: () => scroller.value?.scrollTo({ top: 0 }) });
</script>

<style scoped lang="scss" src="./CodeView.scss"></style>
