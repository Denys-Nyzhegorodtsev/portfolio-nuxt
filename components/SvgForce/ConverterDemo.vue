<template>
  <div class="conv" data-inspect="converter">
    <div class="inner">
      <div class="bar"><i /><i /><i /><span class="url">svgforce.dev / convert</span></div>
      <div class="body">
        <div class="preview">
          <svg viewBox="0 0 100 100" role="img" :aria-label="previewLabel">
            <defs>
              <linearGradient id="conv-g1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="var(--accent)" />
                <stop offset="1" stop-color="var(--accent-2)" />
              </linearGradient>
            </defs>
            <path class="fill" d="M50 10 88 32v36L50 90 12 68V32z" fill="url(#conv-g1)" opacity=".9" />
            <path class="stroke" d="M50 10 88 32v36L50 90 12 68V32z" fill="none" stroke="var(--fg)" stroke-width="2.5" stroke-linejoin="round" />
            <path class="stroke" d="M50 30v40M33 40l17 10 17-10" fill="none" stroke="var(--bg)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
        <div class="code-col">
          <div class="tabs" role="tablist">
            <button
              v-for="s in snippets"
              :key="s.id"
              class="tab"
              role="tab"
              type="button"
              :aria-selected="s.id === active"
              @click="pick(s.id)"
            >
              {{ s.file }}
            </button>
          </div>
          <!-- eslint-disable-next-line vue/no-v-html -- output of highlight(), which escapes input -->
          <pre class="code"><code v-html="html" /><span v-if="typing" class="caret" /></pre>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { snippets, autoplayOrder } from './snippets';

defineProps<{ previewLabel: string }>();

const active = ref('react');
const shown = ref(snippets.find((s) => s.id === 'react')!.code);
const typing = ref(false);
const prismReady = ref(false);

const current = computed(() => snippets.find((s) => s.id === active.value)!);
// re-highlight when Prism finishes loading
const html = computed(() => (prismReady.value, highlight(shown.value, current.value.lang)));

let job = 0;
let autoplay = true;

/** Shows a snippet, "typing" it out a few characters per frame. */
const show = (id: string, animate = true) => {
  active.value = id;
  const code = current.value.code;
  const mine = ++job;
  if (!animate || prefersReducedMotion()) {
    shown.value = code;
    return;
  }
  let n = 0;
  typing.value = true;
  const tick = () => {
    if (mine !== job) return;
    n = Math.min(code.length, n + 9);
    shown.value = code.slice(0, n);
    if (n < code.length) requestAnimationFrame(tick);
    else typing.value = false;
  };
  tick();
};

const pick = (id: string) => {
  autoplay = false; // a click stops the rotation
  show(id);
};

onMounted(async () => {
  await loadPrism();
  prismReady.value = true;
  if (prefersReducedMotion()) return;
  let i = 0;
  const timer = setInterval(() => {
    if (!autoplay || document.hidden) return;
    i = (i + 1) % autoplayOrder.length;
    show(autoplayOrder[i]);
  }, 6000);
  onBeforeUnmount(() => clearInterval(timer));
});
</script>

<style scoped lang="scss">
// spinning gradient border, drawn by an animated custom property
@property --ang {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

.conv {
  position: relative;
  border-radius: 18px;
  padding: 1px;
  background: conic-gradient(from var(--ang, 0deg), var(--accent), var(--accent-2), var(--accent-3), var(--accent));
  animation: spin 6s linear infinite;
}

.inner {
  background: var(--surface);
  border-radius: 17px;
  overflow: hidden;
}

.bar {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 0.9rem;
  border-bottom: 1px solid var(--line);
  background: var(--bg-2);

  i {
    width: 11px;
    height: 11px;
    border-radius: 50%;
    &:nth-child(1) { background: #ff5f57; }
    &:nth-child(2) { background: #febc2e; }
    &:nth-child(3) { background: #28c840; }
  }
}

.url {
  margin-left: 0.6rem;
  font: 400 0.78rem var(--font-mono);
  color: var(--muted);
}

.body {
  display: grid;
  grid-template-columns: 150px minmax(0, 1fr);
  min-height: 300px;
}

// checkerboard behind the icon, like a design tool
.preview {
  display: grid;
  place-items: center;
  border-right: 1px solid var(--line);
  padding: 1rem;
  background:
    linear-gradient(45deg, var(--surface-2) 25%, transparent 25%, transparent 75%, var(--surface-2) 75%) 0 0 / 16px 16px,
    linear-gradient(45deg, var(--surface-2) 25%, transparent 25%, transparent 75%, var(--surface-2) 75%) 8px 8px / 16px 16px;

  svg {
    width: 96px;
    height: 96px;
    filter: drop-shadow(0 10px 24px color-mix(in oklab, var(--accent-2) 40%, transparent));
  }

  .stroke {
    stroke-dasharray: 300;
    stroke-dashoffset: 300;
    animation: draw 2.4s cubic-bezier(0.6, 0.1, 0.2, 1) forwards;
  }

  .fill {
    opacity: 0;
    animation: fade 0.8s 1.6s forwards;
  }
}

.code-col {
  min-width: 0;
  display: grid;
  grid-template-rows: auto 1fr;
}

.tabs {
  display: flex;
  gap: 2px;
  padding: 0.5rem 0.5rem 0;
  border-bottom: 1px solid var(--line);
  overflow-x: auto;
}

.tab {
  appearance: none;
  border: 0;
  background: none;
  color: var(--muted);
  font: 500 0.78rem var(--font-mono);
  padding: 0.45rem 0.75rem;
  border-radius: 8px 8px 0 0;
  cursor: pointer;
  white-space: nowrap;
  position: relative;

  &[aria-selected='true'] {
    color: var(--fg);
    background: var(--surface-2);

    &::after {
      content: '';
      position: absolute;
      inset: auto 0 -1px;
      height: 2px;
      background: var(--accent);
    }
  }
}

.code {
  margin: 0;
  padding: 1rem 1.1rem;
  font: 400 0.8rem / 1.65 var(--font-mono);
  overflow: auto;
  white-space: pre;
  tab-size: 2;
  max-height: 420px;
}

@media (max-width: 520px) {
  .body {
    grid-template-columns: minmax(0, 1fr);
  }
  .preview {
    border-right: 0;
    border-bottom: 1px solid var(--line);
  }
}

@media (prefers-reduced-motion: reduce) {
  .preview .stroke { stroke-dashoffset: 0; }
  .preview .fill { opacity: 1; }
}

@keyframes spin {
  to { --ang: 360deg; }
}
@keyframes fade {
  to { opacity: 1; }
}
</style>
