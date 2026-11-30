<template>
  <section id="skills" class="flush">
    <div class="wrap">
      <SectionHead class="reveal" :eyebrow="c.skills.eyebrow" :title="c.skills.title" />
      <div class="skills" data-inspect="skills">
        <SkillCard v-for="g in c.skills.groups" :key="g.tag" class="reveal" :title="g.title" :tag="g.tag" :items="g.items" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const c = useContent();
</script>

<style scoped lang="scss" src="./SkillsSection.scss"></style>
