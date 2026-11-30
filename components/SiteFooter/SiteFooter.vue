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
                <!-- eslint-disable-next-line vue/no-v-html -- static icon paths from content/contacts.ts -->
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="EMAIL_ICON" />
                <span>{{ EMAIL }}</span>
              </a>
            </li>
            <li v-for="l in LINKS" :key="l.label">
              <a :href="l.href" target="_blank" rel="noopener" :title="l.label">
                <!-- eslint-disable-next-line vue/no-v-html -- static icon paths from content/contacts.ts -->
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="l.icon" />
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
import { EMAIL, EMAIL_ICON, LINKS } from '~/content/contacts';

const c = useContent();
const year = new Date().getFullYear();
</script>

<style scoped lang="scss" src="./SiteFooter.scss"></style>
