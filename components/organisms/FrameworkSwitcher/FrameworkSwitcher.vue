<template>
  <div class="fw" role="group" :aria-label="label" data-inspect="framework">
    <FrameworkOption
      v-for="f in options"
      :id="f.id"
      :key="f.id"
      :label="f.label"
      :active="f.active"
      :href="f.href"
      :title="f.title"
    />
  </div>
</template>

<script setup lang="ts">
// Types
import type { FrameworkSwitcherProps } from './FrameworkSwitcher.types';

const props = defineProps<FrameworkSwitcherProps>();

const { list, current } = useFramework();
const route = useRoute();

// links to another build keep the language, but not the section: no hash, no query
const linkTo = (base: string) => base.replace(/\/$/, '') + (route.path.replace(/\/+$/, '') || '/');

const options = computed(() =>
  list.value.map((f) => {
    const active = f.id === current.value.id;
    const href = active ? undefined : linkTo(f.url);
    const title = active ? `${props.hereLabel}: ${f.label}` : f.label;
    return { ...f, active, href, title };
  }),
);
</script>

<style scoped lang="scss" src="./FrameworkSwitcher.scss"></style>
