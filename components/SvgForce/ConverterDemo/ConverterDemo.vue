<template>
  <div
    class="conv"
    data-inspect="converter"
    @pointerenter="pause"
    @pointerleave="resume"
    @focusin="pause"
    @focusout="resume"
  >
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
let autoplay = true; // turned off for good once a tab is clicked
let paused = false; // while the pointer or keyboard focus is on the demo
let timer: ReturnType<typeof setTimeout> | undefined;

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

/** Rotates to the next tab every 6 s, unless paused or stopped. */
const schedule = () => {
  clearTimeout(timer);
  if (!autoplay || paused || prefersReducedMotion()) return;
  timer = setTimeout(() => {
    if (!document.hidden) {
      const i = autoplayOrder.indexOf(active.value);
      show(autoplayOrder[(i + 1) % autoplayOrder.length]);
    }
    schedule();
  }, 6000);
};

const pause = () => {
  paused = true;
  clearTimeout(timer);
};
const resume = () => {
  paused = false;
  schedule(); // a full 6 s again after the pointer leaves
};

const pick = (id: string) => {
  autoplay = false; // a click stops the rotation
  clearTimeout(timer);
  show(id);
};

onMounted(async () => {
  await loadPrism();
  prismReady.value = true;
  schedule();
});
onBeforeUnmount(() => clearTimeout(timer));
</script>

<style scoped lang="scss" src="./ConverterDemo.scss"></style>
