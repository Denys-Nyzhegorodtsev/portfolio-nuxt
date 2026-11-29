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

<style scoped>
main,
.layout > :deep(header),
.layout > :deep(footer) {
  position: relative;
  z-index: 1;
}
.layout > :deep(header) {
  z-index: 50;
}
</style>
