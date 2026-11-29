<template>
  <section id="svgforce">
    <div class="wrap feature">
      <div class="reveal" data-inspect="svgforce">
        <div class="eyebrow">{{ c.svgforce.eyebrow }}</div>
        <h3>{{ c.svgforce.title }}</h3>
        <p>{{ c.svgforce.text }}</p>
        <ul class="checks">
          <li v-for="item in c.svgforce.checks" :key="item">{{ item }}</li>
        </ul>
        <div class="stack">
          <span v-for="t in c.svgforce.stack" :key="t" class="chip">{{ t }}</span>
        </div>
      </div>
      <ConverterDemo class="reveal" :preview-label="c.svgforce.previewLabel" />
    </div>
  </section>
</template>

<script setup lang="ts">
const c = useContent();
</script>

<style scoped lang="scss" src="./SvgForceSection.scss"></style>
