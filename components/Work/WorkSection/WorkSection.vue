<template>
  <section id="work" class="flush">
    <div class="wrap">
      <div class="sec-head reveal">
        <div class="eyebrow">{{ c.work.eyebrow }}</div>
        <h2>{{ c.work.title }}</h2>
        <p>{{ c.work.text }}</p>
      </div>

      <div class="grid" data-inspect="work">
        <ProjectCard v-for="p in c.work.projects" :key="p.name" :project="p" />
      </div>

      <div class="earlier reveal">
        <div v-for="e in c.work.earlier" :key="e.name">
          <span class="when">{{ e.when }}</span>
          <b>{{ e.name }}</b>
          <span>{{ e.text }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const c = useContent();
</script>

<style scoped lang="scss" src="./WorkSection.scss"></style>
