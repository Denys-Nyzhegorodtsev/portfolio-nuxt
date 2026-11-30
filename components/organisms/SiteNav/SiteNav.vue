<template>
  <header class="nav" data-inspect="nav">
    <div class="wrap">
      <Logo />
      <ul class="links">
        <li v-for="id in LINKS" :key="id">
          <NavLink :href="`#${id}`" :label="c.nav[id]" />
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

<style scoped lang="scss" src="./SiteNav.scss"></style>
