<template>
  <div :class="$style.wrapper">
    <HeaderMobile :base-url="baseUrl" />
    <main :class="$style.main">
      <div :class="['content-wrapper']">
        <NuxtPage />
      </div>
      <Footer dir="col" />
    </main>
  </div>
</template>

<script lang="ts" setup>
  import { inject } from 'vue';
  import Footer from '../components/Footer/index.vue';

  const baseUrl = inject('baseUrl') as string;
</script>

<style module type="scss" src="./layout.module.scss"></style>
