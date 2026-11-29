<template>
  <div class="fw" role="group" :aria-label="label" data-inspect="framework">
    <template v-for="f in list" :key="f.id">
      <!-- this build -->
      <span v-if="f.id === current.id" class="opt active" aria-current="page" :title="`${hereLabel}: ${f.label}`">
        <i :class="f.id" />{{ f.label }}
      </span>
      <!-- another build that is already deployed: keep the language and the section -->
      <a v-else-if="f.url" class="opt" :href="linkTo(f.url)" :title="f.label">
        <i :class="f.id" />{{ f.label }}
      </a>
      <!-- not built yet -->
      <span v-else class="opt soon" aria-disabled="true" :title="`${f.label}: ${soonLabel}`">
        <i :class="f.id" />{{ f.label }}<sup>{{ soonLabel }}</sup>
      </span>
    </template>
  </div>
</template>

<script setup lang="ts">
defineProps<{ label: string; soonLabel: string; hereLabel: string }>();

const { list, current } = useFramework();
const route = useRoute();

const linkTo = (base: string) => base.replace(/\/$/, '') + route.fullPath;
</script>

<style scoped lang="scss" src="./FrameworkSwitcher.scss"></style>
