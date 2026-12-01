<template>
  <section id="svgforce">
    <div class="wrap feature">
      <div class="reveal" data-inspect="svgforce">
        <SectionEyebrow :text="c.svgforce.eyebrow" />
        <h2>{{ c.svgforce.title }}</h2>
        <p>{{ c.svgforce.text }}</p>
        <ul class="checks">
          <CheckItem v-for="item in c.svgforce.checks" :key="item">{{ item }}</CheckItem>
        </ul>
        <ChipList class="tech" :items="c.svgforce.stack" />
      </div>
      <ConverterDemo class="reveal" :preview-label="c.svgforce.previewLabel" />
    </div>
  </section>
</template>

<script setup lang="ts">
const c = useContent();
</script>

<style scoped lang="scss" src="./SvgForceSection.scss"></style>
