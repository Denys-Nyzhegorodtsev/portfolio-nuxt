<template>
  <div
    class="conv"
    data-inspect="converter"
    @pointerenter="paused = true"
    @pointerleave="leave"
    @focusin="paused = true"
    @focusout="focusOut"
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
 * Hover pauses the loop; clicking a tab or an arrow takes manual control,
 * and the loop picks up from there once the pointer (or focus) leaves.
 */
import { FILES, RAW_SVG, STEPS, usageCode } from '~/content/snippets';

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

/** Id of the running loop. Bumping it makes any older loop quit. */
let run = 0;
/** The visitor clicked a tab or an arrow, so the loop waits for them to leave. */
let manual = false;

/** Waits `ms` of visible, un-hovered time. Resolves false if loop `id` was stopped. */
const wait = (ms: number, id: number) =>
  new Promise<boolean>((resolve) => {
    let left = ms;
    const tick = () => {
      if (id !== run) return resolve(false);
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
  const next = usageCode(STEPS[i].props);
  await code.to(next, { cps: fresh ? 160 : 45 });
  // the preview changes once the code is written (not if typing was cut short)
  if (code.text.value === next) stepIndex.value = i;
};

/** Where the loop starts: from scratch, after the raw SVG, or after step `n`. */
type From = 'start' | 'svg' | number;

const loop = async (id: number, from: From = 'start') => {
  let shown = from;
  while (id === run) {
    if (shown === 'start') {
      await showSvg();
      if (!(await wait(3500, id))) return;
      shown = 'svg';
    }
    if (shown === 'svg') {
      await showStep(0, { fresh: true });
      if (!(await wait(2500, id))) return;
      shown = 0;
    }
    for (let i = shown + 1; i < STEPS.length; i++) {
      if (id !== run) return;
      await showStep(i);
      if (!(await wait(i === STEPS.length - 1 ? 5000 : 2600, id))) return;
    }
    shown = 'start';
  }
};

/** Any click on the demo hands control to the visitor. */
const takeOver = () => {
  run++;
  manual = true;
};

/** After a manual pause, carry on from what the visitor left on screen. */
const resume = async () => {
  if (!manual || prefersReducedMotion()) return;
  manual = false;
  const id = ++run;
  const from: From = tab.value === 'svg' ? 'svg' : stepIndex.value;
  if (await wait(1500, id)) loop(id, from);
};

const leave = () => {
  paused.value = false;
  resume();
};

const focusOut = (e: FocusEvent) => {
  // moving focus between the demo's own buttons is not leaving
  if ((e.currentTarget as HTMLElement).contains(e.relatedTarget as Node | null)) return;
  paused.value = false;
  resume();
};

const pickTab = (id: Tab) => {
  takeOver();
  if (id === 'svg') showSvg(false);
  else showStep(stepIndex.value, { fresh: true });
};

const go = (dir: 1 | -1) => {
  takeOver();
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
  const id = ++run;
  setTimeout(() => loop(id), 1500);
});
onBeforeUnmount(() => {
  run++;
  manual = false;
});
</script>

<style scoped lang="scss" src="./ConverterDemo.scss"></style>
