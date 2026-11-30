<template>
  <div class="hint" :class="{ on: visible }">{{ text }}</div>
</template>

<script setup lang="ts">
defineProps<{ text: string; visible?: boolean }>();
</script>

<style scoped lang="scss" src="./HintToast.scss"></style>
