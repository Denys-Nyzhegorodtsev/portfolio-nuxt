<template>
  <button
    class="btn-icon inspect-btn"
    type="button"
    data-inspect-toggle
    :aria-pressed="on"
    :title="title"
    @click="toggle()"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
    </svg>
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

<style scoped lang="scss">
.inspect-btn[aria-pressed='true'] {
  background: var(--accent);
  color: var(--bg);
  border-color: var(--accent);
  box-shadow: 0 0 0 4px color-mix(in oklab, var(--accent) 25%, transparent);
}

@media (max-width: 760px) {
  .hide-sm {
    display: none;
  }
}
</style>
