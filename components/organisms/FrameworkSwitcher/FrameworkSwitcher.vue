<template>
  <div class="fw" role="group" :aria-label="label" data-inspect="framework">
    <FrameworkOption
      v-for="f in options"
      :key="f.id"
      :label="f.label"
      :color="f.color"
      :active="f.active"
      :href="f.href"
      :title="f.title"
      :soon-label="soonLabel"
    />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ label: string; soonLabel: string; hereLabel: string }>();

const { list, current } = useFramework();
const route = useRoute();

// links to another build keep the language and the section
const linkTo = (base: string) => base.replace(/\/$/, '') + route.fullPath;

const options = computed(() =>
  list.value.map((f) => {
    const active = f.id === current.value.id;
    const href = !active && f.url ? linkTo(f.url) : undefined;
    const title = active ? `${props.hereLabel}: ${f.label}` : href ? f.label : `${f.label}: ${props.soonLabel}`;
    return { ...f, active, href, title };
  }),
);
</script>

<style scoped lang="scss" src="./FrameworkSwitcher.scss"></style>
