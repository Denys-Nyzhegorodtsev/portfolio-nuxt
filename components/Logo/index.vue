<template>
  <NuxtLink class="logo" :to="localePath('/')" aria-label="Denys Nyzhehorodtsev, home">
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <!-- D and N drawn as one stroke, animated with stroke-dashoffset -->
      <path
        d="M6 6h8a10 10 0 0 1 0 20H6zM20 26V6l8 20V6"
        stroke="var(--accent)"
        stroke-width="2.4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
    <span>denys<span class="tld">.dev</span></span>
  </NuxtLink>
</template>

<script setup lang="ts">
const localePath = useLocalePath();
</script>

<style scoped lang="scss">
.logo {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font: 600 1rem var(--font-display);
  text-decoration: none;

  svg {
    width: 30px;
    height: 30px;
  }

  path {
    stroke-dasharray: 120;
    stroke-dashoffset: 120;
    animation: draw 1.6s 0.2s cubic-bezier(0.6, 0.1, 0.2, 1) forwards;
  }
}

.tld {
  color: var(--faint);
}
</style>
