<template>
  <footer data-inspect="footer">
    <div class="wrap">
      <div class="top">
        <div class="brand">
          <Logo />
          <p>{{ c.footer.tagline }}</p>
        </div>

        <FooterColumn as="nav" :title="c.footer.contacts" :aria-label="c.footer.contacts">
          <ul class="socials">
            <li><SocialLink icon="email" :label="EMAIL" :href="`mailto:${EMAIL}`" :title="EMAIL" /></li>
            <li v-for="l in LINKS" :key="l.label">
              <SocialLink :icon="l.icon" :label="l.handle" :href="l.href" :title="l.label" external />
            </li>
          </ul>
        </FooterColumn>

        <FooterColumn :title="c.footer.framework">
          <FrameworkSwitcher :label="c.ui.framework" :soon-label="c.ui.soon" :here-label="c.ui.here" />
        </FooterColumn>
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
