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

<style scoped lang="scss" src="./SiteFooter.scss"></style>
