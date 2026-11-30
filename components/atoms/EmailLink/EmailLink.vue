<template>
  <!-- if it must wrap (very narrow phones), wrap after the @ -->
  <a class="email" :href="`mailto:${email}`">{{ user }}@<wbr>{{ domain }}</a>
</template>

<script setup lang="ts">
const props = defineProps<{ email: string }>();

const user = computed(() => props.email.split('@')[0]);
const domain = computed(() => props.email.split('@')[1]);
</script>

<style scoped lang="scss" src="./EmailLink.scss"></style>
