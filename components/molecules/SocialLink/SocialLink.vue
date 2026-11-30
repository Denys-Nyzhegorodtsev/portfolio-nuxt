<template>
  <a class="social" :href="href" :target="external ? '_blank' : undefined" :rel="external ? 'noopener' : undefined">
    <AppIcon class="icon" :name="icon" />
    <span class="text">{{ label }}</span>
  </a>
</template>

<script setup lang="ts">
import type { IconName } from '~/utils/icons';

defineProps<{ icon: IconName; label: string; href: string; external?: boolean }>();
</script>

<style scoped lang="scss" src="./SocialLink.scss"></style>
