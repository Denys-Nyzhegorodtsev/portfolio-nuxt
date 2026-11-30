<template>
  <div class="chips">
    <TechChip v-for="item in items" :key="item" :label="item" />
  </div>
</template>

<script setup lang="ts">
defineProps<{ items: string[] }>();
</script>

<style scoped lang="scss" src="./ChipList.scss"></style>
