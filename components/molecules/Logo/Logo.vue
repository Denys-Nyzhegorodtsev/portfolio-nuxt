<template>
  <NuxtLink class="logo" :to="localePath('/')" aria-label="Denys Nyzhehorodtsev, home">
    <LogoMark />
    <span>denys<span class="tld">.dev</span></span>
  </NuxtLink>
</template>

<script setup lang="ts">
const localePath = useLocalePath();
</script>

<style scoped lang="scss" src="./Logo.scss"></style>
