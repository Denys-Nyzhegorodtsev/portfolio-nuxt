<template>
  <div class="lights">
    <WindowButton action="close" :label="closeLabel" @click="$emit('close')" />
    <WindowButton action="min" :label="minLabel" @click="$emit('min')" />
    <WindowButton action="max" :label="maxLabel" @click="$emit('max')" />
  </div>
</template>

<script setup lang="ts">
/** Window buttons, like macOS: close, minimise, zoom. */
defineProps<{ closeLabel: string; minLabel: string; maxLabel: string }>();
defineEmits<{ close: []; min: []; max: [] }>();
</script>

<style scoped lang="scss" src="./WindowControls.scss"></style>
