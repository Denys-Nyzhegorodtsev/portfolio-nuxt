<template>
  <footer data-inspect="footer">
    <div class="wrap">
      <div class="top">
        <div class="brand">
          <Logo />
          <p>{{ c.footer.tagline }}</p>
        </div>

        <nav class="col" :aria-label="c.footer.contacts">
          <h2>{{ c.footer.contacts }}</h2>
          <ul class="socials">
            <li>
              <a :href="`mailto:${EMAIL}`" :title="EMAIL">
                <AppIcon name="email" />
                <span>{{ EMAIL }}</span>
              </a>
            </li>
            <li v-for="l in LINKS" :key="l.label">
              <a :href="l.href" target="_blank" rel="noopener" :title="l.label">
                <AppIcon :name="l.icon" />
                <span>{{ l.handle }}</span>
              </a>
            </li>
          </ul>
        </nav>

        <div class="col">
          <h2>{{ c.footer.framework }}</h2>
          <FrameworkSwitcher :label="c.ui.framework" :soon-label="c.ui.soon" :here-label="c.ui.here" />
        </div>
      </div>

      <div class="bottom">
        <span>© {{ year }} {{ c.footer.rights }} · {{ c.footer.built }}</span>
        <span>{{ c.ui.pressI }}</span>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { EMAIL, LINKS } from '~/content/contacts';

const c = useContent();
const year = new Date().getFullYear();
</script>

<style scoped lang="scss" src="./SiteFooter.scss"></style>
