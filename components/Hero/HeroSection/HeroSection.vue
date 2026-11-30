<template>
  <section class="hero" data-inspect="hero">
    <!-- canvas of ticks that bends around the cursor -->
    <VectorField :radius="160" />

    <div class="wrap">
      <div class="intro">
        <div class="text">
          <div class="status"><span class="dot" />{{ c.hero.status }}</div>

          <!-- named explicitly: the avatar button inside would otherwise join the name -->
          <h1 :aria-label="`${c.hero.first} ${c.hero.last}`">
            <span class="line first">
              <span>{{ c.hero.first }}</span>
              <HeroAvatar :alt="c.hero.photoAlt" :show="c.hero.photoShow" :close="c.hero.photoClose" />
            </span>
            <span class="line"><span class="grad">{{ c.hero.last }}</span></span>
          </h1>

          <TypedRole :words="c.hero.roles" />
        </div>

        <HeroPortrait :alt="c.hero.photoAlt" />
      </div>

      <!-- eslint-disable-next-line vue/no-v-html -- trusted copy from content/*.ts -->
      <p class="lead" v-html="c.hero.lead" />

      <div class="cta">
        <MagneticButton variant="primary" href="#work">{{ c.hero.ctaWork }}</MagneticButton>
        <MagneticButton href="https://svgforce.dev" external>svgforce.dev ↗</MagneticButton>
        <MagneticButton :href="cv.href" :download="cv.download">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
          </svg>
          {{ c.hero.ctaCv }}
        </MagneticButton>
        <MagneticButton data-inspect-toggle @click.stop="open('hero')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
          </svg>
          {{ c.hero.ctaSource }}
        </MagneticButton>
      </div>

      <HeroStats :stats="c.hero.stats" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { CV_FILES } from '~/content/cv';

const c = useContent();

// A computed, not CV_FILES[0] in the template: the Vue extension in VS Code
// takes the imported const for a ref there and reports a false `.value` error.
const cv = computed(() => CV_FILES[0]);
const { open } = useInspect();
</script>

<style scoped lang="scss" src="./HeroSection.scss"></style>
