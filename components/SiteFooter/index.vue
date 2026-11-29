<template>
  <footer data-inspect="footer">
    <div class="wrap">
      <span>© {{ year }} {{ c.footer.rights }} · {{ c.footer.built }}</span>
      <span>{{ c.ui.pressI }}</span>
    </div>
  </footer>
</template>

<script setup lang="ts">
const c = useContent();
const year = new Date().getFullYear();
</script>

<style scoped lang="scss">
footer {
  padding-block: 2.5rem 3rem;
  color: var(--faint);
  font: 400 0.8rem var(--font-mono);

  .wrap {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
  }
}
</style>
