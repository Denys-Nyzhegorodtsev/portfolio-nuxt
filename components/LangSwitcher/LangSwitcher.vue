<template>
  <NuxtLink
    class="btn-icon"
    :to="switchLocalePath(other.code)"
    :hreflang="other.language"
    :title="other.name"
    :aria-label="`${label}: ${other.name}`"
  >
    {{ other.code.toUpperCase() }}
  </NuxtLink>
</template>

<script setup lang="ts">
defineProps<{ label: string }>();

const { locale, locales } = useI18n();
const switchLocalePath = useSwitchLocalePath();

// two languages, so the button simply links to the other one
const other = computed(() => locales.value.find((l) => l.code !== locale.value)!);
</script>
