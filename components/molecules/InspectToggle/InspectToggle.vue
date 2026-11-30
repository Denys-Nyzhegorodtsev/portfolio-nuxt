<template>
  <button
    class="btn-icon inspect-btn"
    type="button"
    data-inspect-toggle
    :aria-pressed="on"
    :title="title"
    @click="toggle()"
  >
    <AppIcon name="inspect" />
    <span>{{ label }}</span><kbd class="hide-sm">I</kbd>
  </button>
</template>

<script setup lang="ts">
defineProps<{ label: string; title: string }>();

const { on, toggle } = useInspect();

// "I" toggles Inspect mode, Esc leaves it
onMounted(() => {
  const onKey = (e: KeyboardEvent) => {
    const t = e.target as HTMLElement;
    if (t.closest('input, textarea, [contenteditable]')) return;
    if (e.key === 'Escape' && on.value) toggle(false);
    else if (e.key.toLowerCase() === 'i' && !e.metaKey && !e.ctrlKey && !e.altKey) toggle();
  };
  addEventListener('keydown', onKey);
  onBeforeUnmount(() => removeEventListener('keydown', onKey));
});
</script>

<style scoped lang="scss" src="./InspectToggle.scss"></style>
