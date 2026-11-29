<template>
  <div
    class="conv"
    data-inspect="converter"
    @pointerenter="paused = true"
    @pointerleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
  >
    <div class="inner">
      <div class="bar"><i /><i /><i /><span class="url">svgforce.dev / generator</span></div>
      <div class="body">
        <div class="preview">
          <IconPreview v-bind="step.props" :label="previewLabel" />
          <div class="steps">
            <button type="button" class="nav" :aria-label="'Previous'" :disabled="tab === 'svg'" @click="go(-1)">‹</button>
            <span class="caption">{{ tab === 'svg' ? 'source' : step.label }}</span>
            <button type="button" class="nav" :aria-label="'Next'" @click="go(1)">›</button>
          </div>
        </div>
        <div class="code-col">
          <div class="tabs" role="tablist">
            <button
              v-for="f in FILES"
              :key="f.id"
              class="tab"
              role="tab"
              type="button"
              :aria-selected="f.id === tab"
              @click="pickTab(f.id)"
            >
              {{ f.file }}
            </button>
          </div>
          <!-- eslint-disable-next-line vue/no-v-html -- output of highlight(), which escapes input -->
          <pre ref="pre" class="code"><code v-html="html" /></pre>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * Tells the SVGForce story on a loop:
 * the raw SVG → the icon as a component → its props changing step by step.
 * The code "types" each change and the preview follows when it's done.
 * Hover pauses the loop; clicking a tab or an arrow takes manual control.
 */
import { FILES, RAW_SVG, STEPS, usageCode } from './snippets';

defineProps<{ previewLabel: string }>();

type Tab = (typeof FILES)[number]['id'];

const tab = ref<Tab>('tsx');
const stepIndex = ref(0);
const step = computed(() => STEPS[stepIndex.value]);
const paused = ref(false);
const prismReady = ref(false);
const pre = ref<HTMLElement | null>(null);

const code = useTypedCode(usageCode(STEPS[0].props));
const lang = computed(() => FILES.find((f) => f.id === tab.value)!.lang);

// highlight, then turn the caret marker into a blinking caret
const html = computed(
  () => (prismReady.value, highlight(code.text.value, lang.value).replace(CARET, '<span class="caret"></span>')),
);

let autoplay = true;

/** Waits `ms` of visible, un-hovered time. Resolves false if autoplay stopped. */
const wait = (ms: number) =>
  new Promise<boolean>((resolve) => {
    let left = ms;
    const tick = () => {
      if (!autoplay) return resolve(false);
      if (!paused.value && !document.hidden) left -= 100;
      if (left <= 0) resolve(true);
      else setTimeout(tick, 100);
    };
    setTimeout(tick, 100);
  });

const showSvg = async (animate = true) => {
  tab.value = 'svg';
  stepIndex.value = 0;
  await code.to('', { instant: true });
  await code.to(RAW_SVG, { cps: 900, instant: !animate });
};

const showStep = async (i: number, { fresh = false } = {}) => {
  if (fresh || tab.value !== 'tsx') {
    tab.value = 'tsx';
    await code.to('', { instant: true });
  }
  await code.to(usageCode(STEPS[i].props), { cps: fresh ? 160 : 45 });
  stepIndex.value = i; // the preview changes once the code is written
};

const loop = async () => {
  while (autoplay) {
    await showSvg();
    if (!(await wait(3500))) return;
    await showStep(0, { fresh: true });
    if (!(await wait(2500))) return;
    for (let i = 1; i < STEPS.length; i++) {
      if (!autoplay) return;
      await showStep(i);
      if (!(await wait(i === STEPS.length - 1 ? 5000 : 2600))) return;
    }
  }
};

/** Any click on the demo hands control to the visitor. */
const stop = () => {
  autoplay = false;
};

const pickTab = (id: Tab) => {
  stop();
  if (id === 'svg') showSvg(false);
  else showStep(stepIndex.value, { fresh: true });
};

const go = (dir: 1 | -1) => {
  stop();
  if (tab.value === 'svg') return showStep(0, { fresh: true });
  showStep((stepIndex.value + dir + STEPS.length) % STEPS.length);
};

// keep the cursor in view while long code is typed
watch(code.text, () => {
  const el = pre.value?.querySelector('.caret') as HTMLElement | null;
  if (el && pre.value) {
    const top = el.offsetTop - pre.value.clientHeight / 2;
    pre.value.scrollTop = Math.max(0, top);
  }
});

onMounted(async () => {
  await loadPrism();
  prismReady.value = true;
  if (prefersReducedMotion()) return;
  setTimeout(loop, 1500);
});
onBeforeUnmount(stop);
</script>

<style scoped lang="scss" src="./ConverterDemo.scss"></style>
