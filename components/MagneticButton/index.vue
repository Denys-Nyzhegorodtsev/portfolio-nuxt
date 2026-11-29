<template>
  <component
    :is="tag"
    ref="el"
    class="btn"
    :class="{ primary: variant === 'primary' }"
    :href="href"
    :type="href ? undefined : 'button'"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener' : undefined"
    data-inspect="button"
    v-on="magnet"
  >
    <slot />
    <svg v-if="variant === 'primary'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  </component>
</template>

<script setup lang="ts">
const props = defineProps<{
  href?: string;
  variant?: 'primary' | 'ghost';
  external?: boolean;
}>();

const tag = computed(() => (props.href ? 'a' : 'button'));
const el = ref<HTMLElement | null>(null);
const magnet = useMagnetic(el);
</script>

<style scoped lang="scss">
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.9rem 1.3rem;
  border-radius: 12px;
  font: 600 0.98rem var(--font-body);
  text-decoration: none;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--fg);
  cursor: pointer;
  transition: transform 0.25s var(--ease-out), border-color 0.2s;
  will-change: transform;
  overflow: hidden;

  &:hover {
    border-color: var(--accent-2);
  }

  :deep(svg) {
    width: 18px;
    height: 18px;
  }
}

.primary {
  background: var(--fg);
  color: var(--bg);
  border-color: var(--fg);

  // light sweep on hover
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(110deg, transparent 30%, color-mix(in oklab, var(--accent) 55%, transparent) 50%, transparent 70%);
    transform: translateX(-120%);
    transition: transform 0.8s;
  }

  &:hover::after {
    transform: translateX(120%);
  }
}
</style>
