<template>
  <div class="job">
    <PeriodLabel :text="when" faint />
    <b>{{ name }}</b>
    <span class="text">{{ text }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{ when: string; name: string; text: string }>();
</script>

<style scoped lang="scss" src="./EarlierJob.scss"></style>
