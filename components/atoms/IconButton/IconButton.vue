<template>
  <NuxtLink v-if="to" class="icon-btn" :to="to"><slot /></NuxtLink>
  <button v-else class="icon-btn" type="button"><slot /></button>
</template>

<script setup lang="ts">
/** A square button of the top bar, or a link when `to` is given. */
defineProps<{ to?: string }>();
</script>

<style scoped lang="scss" src="./IconButton.scss"></style>
