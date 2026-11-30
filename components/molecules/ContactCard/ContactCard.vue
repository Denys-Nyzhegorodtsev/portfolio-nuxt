<template>
  <component :is="href ? 'a' : 'div'" class="card" :class="{ wide }" :href="href" :target="href && '_blank'" :rel="href && 'noopener'">
    <AppIcon class="icon" :name="icon" :size="22" />
    <div class="text">
      <small>{{ label }}</small>
      <span class="value"><slot>{{ value }}</slot></span>
    </div>
    <slot name="action" />
  </component>
</template>

<script setup lang="ts">
import type { IconName } from '~/utils/icons';

/**
 * Icon, label and value in a bordered row. The default slot replaces the
 * value, the `action` slot adds buttons on the right.
 */
defineProps<{
  icon: IconName;
  label: string;
  value?: string;
  /** Makes the whole card a link that opens in a new tab */
  href?: string;
  /** Spans the whole row */
  wide?: boolean;
}>();
</script>

<style scoped lang="scss" src="./ContactCard.scss"></style>
