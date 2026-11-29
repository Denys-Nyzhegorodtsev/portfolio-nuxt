<template>
  <section class="flush">
    <div class="wrap rt">
      <div class="reveal">
        <div class="eyebrow">{{ c.realtime.eyebrow }}</div>
        <h2>{{ c.realtime.title }}</h2>
        <p>{{ c.realtime.text }}</p>
      </div>
      <LiveTicker class="reveal" :connected="c.realtime.connected" :head="c.realtime.head" :note="c.realtime.note" />
    </div>
  </section>
</template>

<script setup lang="ts">
const c = useContent();
</script>

<style scoped lang="scss" src="./RealtimeSection.scss"></style>
