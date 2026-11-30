<template>
  <span class="period" :class="{ faint }">{{ text }}</span>
</template>

<script setup lang="ts">
/** Years of a job or a project, e.g. "2016 – 2020". */
defineProps<{ text: string; faint?: boolean }>();
</script>

<style scoped lang="scss" src="./PeriodLabel.scss"></style>
