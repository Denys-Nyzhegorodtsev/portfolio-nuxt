<template>
  <div class="layout">
    <CursorGlow />
    <SiteNav />
    <main id="top">
      <slot />
    </main>
    <SiteFooter />
    <ClientOnly>
      <InspectPanel />
    </ClientOnly>
  </div>
</template>

<style scoped lang="scss" src="./default.scss"></style>
