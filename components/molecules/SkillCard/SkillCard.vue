<template>
  <div class="skill">
    <h3>{{ title }} <CodeTag :label="tag" /></h3>
    <ChipList :items="items" />
  </div>
</template>

<script setup lang="ts">
defineProps<{ title: string; tag: string; items: string[] }>();
</script>

<style scoped lang="scss" src="./SkillCard.scss"></style>
