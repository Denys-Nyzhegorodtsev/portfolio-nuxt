<template>
  <section id="work" class="flush">
    <div class="wrap">
      <SectionHead class="reveal" :eyebrow="c.work.eyebrow" :title="c.work.title" :text="c.work.text" />

      <div class="grid" data-inspect="work">
        <ProjectCard v-for="p in c.work.projects" :key="p.name" :project="p" />
      </div>

      <div class="earlier reveal">
        <EarlierJob v-for="e in c.work.earlier" :key="e.name" :when="e.when" :name="e.name" :text="e.text" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const c = useContent();
</script>

<style scoped lang="scss" src="./WorkSection.scss"></style>
