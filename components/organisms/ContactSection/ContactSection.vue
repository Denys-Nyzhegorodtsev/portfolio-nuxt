<template>
  <section id="contact" class="flush">
    <div class="wrap">
      <div class="contact reveal" data-inspect="contact">
        <SectionEyebrow :text="c.contact.eyebrow" />
        <h2>{{ c.contact.title }}</h2>
        <p>{{ c.contact.text }}</p>

        <div class="links">
          <ContactCard icon="email" label="Email">
            <EmailLink :email="EMAIL" />
            <template #action>
              <MiniButton class="copy" @click="copy">{{ copied ? c.ui.copied : c.ui.copy }}</MiniButton>
            </template>
          </ContactCard>

          <ContactCard v-for="l in LINKS" :key="l.label" :icon="l.icon" :label="l.label" :value="l.handle" :href="l.href" />

          <ContactCard icon="fileDownload" :label="c.contact.cv" value="PDF" wide>
            <template #action>
              <div class="cv-files">
                <MiniButton v-for="f in CV_FILES" :key="f.href" class="cv-file" size="md" :href="f.href" :download="f.download">↓ {{ f.label }}</MiniButton>
              </div>
            </template>
          </ContactCard>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { EMAIL, LINKS } from '~/content/contacts';
import { CV_FILES } from '~/content/cv';

const c = useContent();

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
