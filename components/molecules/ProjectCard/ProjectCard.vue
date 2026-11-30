<template>
  <article ref="el" class="card reveal" :class="{ wide: project.wide }" data-inspect="card" v-on="tilt">
    <div class="top">
      <h3>{{ project.name }}</h3>
      <PeriodLabel :text="project.when" />
    </div>
    <div class="role">{{ project.role }}</div>
    <p>{{ project.text }}</p>
    <ChipList class="tech" :items="project.stack" />
  </article>
</template>

<script setup lang="ts">
import type { Project } from '~/content/types';

defineProps<{ project: Project }>();

const el = ref<HTMLElement | null>(null);
const tilt = useTilt(el, { max: 6 });
</script>

<style scoped lang="scss" src="./ProjectCard.scss"></style>
