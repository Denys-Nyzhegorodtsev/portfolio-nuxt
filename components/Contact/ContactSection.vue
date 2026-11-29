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
              <a :href="`mailto:${EMAIL}`">{{ EMAIL }}</a>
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
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const c = useContent();

const EMAIL = 'denis.nigegorodcev@gmail.com';

const LINKS = [
  {
    label: 'Telegram',
    handle: '@shtrobnik',
    href: 'https://t.me/shtrobnik',
    icon: '<path d="M21 4 3 11l6 2 2 6 3-4 5 4z"/>',
  },
  {
    label: 'LinkedIn',
    handle: 'in/denys-nyzhehorodtsev',
    href: 'https://linkedin.com/in/denys-nyzhehorodtsev',
    icon: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  },
  {
    label: 'GitHub',
    handle: 'shtobnik',
    href: 'https://github.com/shtobnik',
    icon: '<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-1-2.5c3 0 6-1.5 6-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6.2 0C6.6 2.3 5.6 2.6 5.6 2.6a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.2 9c0 4.5 3 6 6 6a3 3 0 0 0-1 2.5V21"/>',
  },
];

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

<style scoped lang="scss">
.flush {
  padding-top: 0;
}

.contact {
  position: relative;
  border-radius: 24px;
  padding: clamp(2rem, 6vw, 4rem);
  border: 1px solid var(--line);
  background:
    radial-gradient(800px 300px at 15% 0%, color-mix(in oklab, var(--accent-2) 20%, transparent), transparent 70%),
    radial-gradient(600px 300px at 100% 100%, color-mix(in oklab, var(--accent) 16%, transparent), transparent 70%),
    var(--surface);
  overflow: hidden;

  h2 {
    margin-top: 1rem;
    font-size: clamp(2.2rem, 6vw, 4.2rem);
    line-height: 1;
    font-weight: 800;
    letter-spacing: -0.04em;
    max-width: 16ch;
  }

  > p {
    color: var(--muted);
    max-width: 52ch;
    margin: 1.2rem 0 0;
  }
}

.links {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.7rem;
  margin-top: 2.2rem;
}

.link {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 1rem 1.1rem;
  border-radius: 12px;
  border: 1px solid var(--line);
  background: color-mix(in oklab, var(--bg) 50%, transparent);
  text-decoration: none;
  transition: border-color 0.2s, transform 0.2s;
  min-width: 0;

  &:hover {
    border-color: var(--accent);
    transform: translateX(4px);
  }

  svg {
    width: 22px;
    height: 22px;
    flex: none;
    color: var(--accent);
  }

  .text {
    min-width: 0;
  }

  small {
    display: block;
    font: 500 0.7rem var(--font-mono);
    color: var(--faint);
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  span,
  a {
    font: 500 0.95rem var(--font-mono);
    overflow-wrap: anywhere;
    text-decoration: none;
  }
}

.copy {
  margin-left: auto;
  appearance: none;
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--muted);
  border-radius: 8px;
  font: 500 0.72rem var(--font-mono);
  padding: 0.3rem 0.55rem;
  cursor: pointer;

  &:hover {
    color: var(--fg);
    border-color: var(--accent);
  }
}

@media (max-width: 620px) {
  .links {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
