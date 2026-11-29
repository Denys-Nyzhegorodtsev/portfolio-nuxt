<template>
  <section id="skills" class="flush">
    <div class="wrap">
      <div class="sec-head reveal">
        <div class="eyebrow">{{ c.skills.eyebrow }}</div>
        <h2>{{ c.skills.title }}</h2>
      </div>
      <div class="skills" data-inspect="skills">
        <div v-for="g in c.skills.groups" :key="g.tag" class="skill reveal">
          <h3>{{ g.title }} <code>{{ g.tag }}</code></h3>
          <div class="stack">
            <span v-for="item in g.items" :key="item" class="chip">{{ item }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const c = useContent();
</script>

<style scoped lang="scss" src="./SkillsSection.scss"></style>
