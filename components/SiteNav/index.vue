<template>
  <header class="nav" data-inspect="nav">
    <div class="wrap">
      <Logo />
      <ul class="links">
        <li v-for="id in LINKS" :key="id">
          <a :href="`#${id}`">{{ c.nav[id] }}</a>
        </li>
      </ul>
      <FrameworkSwitcher class="switch" :label="c.ui.framework" :soon-label="c.ui.soon" :here-label="c.ui.here" />
      <div class="tools">
        <InspectToggle :label="c.ui.inspect" :title="c.ui.inspectTitle" />
        <LangSwitcher :label="c.ui.language" />
        <ThemeSwitcher :label="c.ui.theme" />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const LINKS = ['svgforce', 'work', 'skills', 'contact'] as const;
const c = useContent();
</script>

<style scoped lang="scss">
.nav {
  position: sticky;
  top: 0;
  z-index: 50;
  backdrop-filter: blur(14px) saturate(1.4);
  -webkit-backdrop-filter: blur(14px) saturate(1.4);
  background: color-mix(in oklab, var(--bg) 72%, transparent);
  border-bottom: 1px solid color-mix(in oklab, var(--line) 60%, transparent);

  .wrap {
    display: flex;
    align-items: center;
    gap: 1rem;
    height: 64px;
  }
}

.links {
  display: flex;
  gap: 0.25rem;
  margin: 0 0 0 auto;
  padding: 0;
  list-style: none;

  a {
    display: block;
    padding: 0.4rem 0.7rem;
    border-radius: 8px;
    text-decoration: none;
    color: var(--muted);
    font: 500 0.9rem var(--font-mono);
    transition: color 0.2s, background 0.2s;

    &:hover {
      color: var(--fg);
      background: var(--surface);
    }
  }
}

.tools {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

// shared by every icon button in the bar
.tools :deep(.btn-icon) {
  appearance: none;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--fg);
  height: 38px;
  min-width: 38px;
  padding: 0 0.7rem;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  cursor: pointer;
  text-decoration: none;
  font: 500 0.85rem var(--font-mono);
  transition: border-color 0.2s, background 0.2s;

  &:hover {
    border-color: var(--accent);
  }

  svg {
    width: 18px;
    height: 18px;
  }
}

@media (max-width: 1060px) {
  .links {
    display: none;
  }
  .switch {
    margin-left: auto;
  }
}

// on phones the switcher gets its own row under the bar
@media (max-width: 600px) {
  .nav .wrap {
    flex-wrap: wrap;
    height: auto;
    padding-block: 0.6rem;
    row-gap: 0.6rem;
  }
  .tools {
    margin-left: auto;
  }
  .switch {
    order: 3;
    margin-left: 0;
    width: 100%;
    justify-content: space-between;
  }
}
</style>
