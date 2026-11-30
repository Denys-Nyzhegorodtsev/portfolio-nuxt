<template>
  <a class="nav-link" :href="href">{{ label }}</a>
</template>

<script setup lang="ts">
defineProps<{ href: string; label: string }>();
</script>

<style scoped lang="scss" src="./NavLink.scss"></style>
