<template>
  <section id="contact" class="flush">
    <div class="wrap">
      <div class="contact reveal" data-inspect="contact">
        <div class="eyebrow">{{ c.contact.eyebrow }}</div>
        <h2>{{ c.contact.title }}</h2>
        <p>{{ c.contact.text }}</p>

        <div class="links">
          <div class="link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
            <div class="text">
              <small>Email</small>
              <!-- if it must wrap (very narrow phones), wrap after the @ -->
              <a :href="`mailto:${EMAIL}`">{{ EMAIL_USER }}@<wbr>{{ EMAIL_DOMAIN }}</a>
            </div>
            <button class="copy" type="button" @click="copy">{{ copied ? c.ui.copied : c.ui.copy }}</button>
          </div>

          <a v-for="l in LINKS" :key="l.label" class="link" :href="l.href" target="_blank" rel="noopener">
            <!-- eslint-disable-next-line vue/no-v-html -- static icon paths below -->
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="l.icon" />
            <div class="text">
              <small>{{ l.label }}</small>
              <span>{{ l.handle }}</span>
            </div>
          </a>

          <div class="link cv">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M12 11v6M9 14l3 3 3-3" /></svg>
            <div class="text">
              <small>{{ c.contact.cv }}</small>
              <span>PDF</span>
            </div>
            <div class="cv-files">
              <a v-for="f in CV_FILES" :key="f.href" class="copy" :href="f.href" :download="f.download">↓ {{ f.label }}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { EMAIL, LINKS } from '~/content/contacts';
import { CV_FILES } from '~/content/cv';

const c = useContent();
const [EMAIL_USER, EMAIL_DOMAIN] = EMAIL.split('@');

const copied = ref(false);
const copy = async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    copied.value = true;
    setTimeout(() => (copied.value = false), 1500);
  } catch {
    location.href = `mailto:${EMAIL}`;
  }
};
</script>

<style scoped lang="scss" src="./ContactSection.scss"></style>
