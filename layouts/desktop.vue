<template>
  <div :class="$style.wrapper">
    <Header :base-url="baseUrl" />
    <main :class="$style.main">
      <NuxtPage />
      <Footer />
    </main>
    <ScrollToTop />
  </div>
</template>

<script lang="ts" setup>
  import Header from '../components/Header/index.vue';
  import Footer from '../components/Footer/index.vue';
  import { baseUrl } from '../__mocks__/baseUrlMock';
</script>

<style module type="scss" src="./layout.module.scss"></style>
