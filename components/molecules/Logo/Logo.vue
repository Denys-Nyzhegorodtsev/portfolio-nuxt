<template>
  <NuxtLink class="logo" :to="localePath('/')" aria-label="Denys Nyzhehorodtsev, home">
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <!--
        D and N drawn as one stroke: the right side of D is the first stem of N.
        The stroke uses the hero name's gradient; the node at the end pops in
        after the line is drawn, like an active point in a vector editor.
      -->
      <defs>
        <linearGradient :id="gradId" x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0" class="stop-1" />
          <stop offset="0.5" class="stop-2" />
          <stop offset="1" class="stop-3" />
        </linearGradient>
      </defs>
      <path class="stroke" :stroke="`url(#${gradId})`" pathLength="1" d="M17 6H5v20h4a8 8 0 0 0 8-8V6l9 20V9.5" />
      <circle class="node" cx="26" cy="6" r="2.4" />
    </svg>
    <span>denys<span class="tld">.dev</span></span>
  </NuxtLink>
</template>

<script setup lang="ts">
const localePath = useLocalePath();
const gradId = `logo-grad-${useId()}`;
</script>

<style scoped lang="scss" src="./Logo.scss"></style>
