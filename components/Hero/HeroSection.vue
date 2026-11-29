<template>
  <section class="hero" data-inspect="hero">
    <!-- canvas of ticks that bends around the cursor -->
    <VectorField :radius="160" />

    <div class="wrap">
      <div class="status"><span class="dot" />{{ c.hero.status }}</div>

      <h1>
        <span class="line"><span>{{ c.hero.first }}</span></span>
        <span class="line"><span class="grad">{{ c.hero.last }}</span></span>
      </h1>

      <TypedRole :words="c.hero.roles" />

      <!-- eslint-disable-next-line vue/no-v-html -- trusted copy from content/*.ts -->
      <p class="lead" v-html="c.hero.lead" />

      <div class="cta">
        <MagneticButton variant="primary" href="#work">{{ c.hero.ctaWork }}</MagneticButton>
        <MagneticButton href="https://svgforce.dev" external>svgforce.dev ↗</MagneticButton>
        <MagneticButton href="/docs/Denys-Nyzhehorodtsev-Senior-Frontend-CV.pdf" external>{{ c.hero.ctaCv }}</MagneticButton>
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
const c = useContent();
const { open } = useInspect();
</script>

<style scoped lang="scss">
.hero {
  position: relative;
  overflow: hidden;
  padding-block: clamp(3.5rem, 9vw, 7rem) clamp(3rem, 7vw, 5rem);
  isolation: isolate;

  // fade the field into the page below
  &::after {
    content: '';
    position: absolute;
    inset: auto 0 0;
    height: 40%;
    background: linear-gradient(to bottom, transparent, var(--bg));
    z-index: -1;
    pointer-events: none;
  }
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.35rem 0.8rem 0.35rem 0.55rem;
  border: 1px solid var(--line);
  border-radius: 99px;
  background: color-mix(in oklab, var(--surface) 80%, transparent);
  font: 500 0.8rem var(--font-mono);
  color: var(--muted);
}

h1 {
  font-size: var(--step-4);
  line-height: 0.95;
  font-weight: 800;
  margin-top: 1.6rem;
  letter-spacing: -0.045em;
}

// each line slides up from behind a mask
.line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.06em;

  > span {
    display: inline-block;
    animation: rise 1s var(--ease-out) both;
  }

  &:nth-child(2) > span {
    animation-delay: 0.12s;
  }
}

.grad {
  background: linear-gradient(100deg, var(--accent) 0%, var(--accent-2) 50%, var(--accent-3) 100%);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation:
    rise 1s 0.12s var(--ease-out) both,
    shimmer 8s 1.2s ease-in-out infinite alternate !important;
}

.lead {
  max-width: 58ch;
  color: var(--muted);
  font-size: var(--step-1);
  line-height: 1.55;
  margin: 1rem 0 0;

  :deep(b) {
    color: var(--fg);
    font-weight: 600;
  }
}

.cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: 2.2rem;
}

@keyframes rise {
  from {
    transform: translateY(105%);
  }
  to {
    transform: none;
  }
}
@keyframes shimmer {
  to {
    background-position: 100% 0;
  }
}
</style>
