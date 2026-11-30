<template>
  <div>
    <BlockOutline :box="box" :label="block ? `<${block.name} /> ${fileName(block.files[0])}` : undefined" :visible="on" />
    <HintToast :text="c.ui.inspectHint" :visible="hint" />

    <!-- the "IDE" with the real source of the block -->
    <div ref="ide" class="ide" :class="[size, { on: on && block }]" role="dialog" :aria-label="block ? `${block.name} source` : undefined" data-inspect="inspect">
      <template v-if="block">
        <div class="title" @dblclick="setSize(size === 'max' ? 'normal' : 'max')">
          <WindowControls
            :close-label="c.ui.close"
            :min-label="c.ui.minimize"
            :max-label="c.ui.maximize"
            @close="toggle(false)"
            @min="setSize(size === 'min' ? 'normal' : 'min')"
            @max="setSize(size === 'max' ? 'normal' : 'max')"
          />
          <span class="path">{{ file }}</span>
          <span class="pin">{{ pinned ? c.ui.pinned : c.ui.clickToPin }}</span>
        </div>
        <div class="tabs" role="tablist">
          <FileTab v-for="(f, i) in block.files" :key="f" :name="fileName(f)" :selected="i === tab" @click="tab = i" />
        </div>
        <CodeView ref="view" class="code" :html="html" :lines="lineCount" />
        <div class="foot">
          <span>&lt;{{ block.name }} /&gt;</span>
          <span>{{ framework.label }} · {{ lineCount }} {{ c.ui.lines }} · {{ langLabel[langOf(file)] }}</span>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * Inspect mode. While it is on, hovering any [data-inspect] block outlines it
 * and opens its real source files, loaded from inspect/registry.ts. A click
 * pins the block so the panel can be scrolled; Esc or the toolbar leaves.
 */
import { blocks, loadSource } from '~/inspect/registry';

const c = useContent();
const { on, current, pinned, toggle } = useInspect();
// this build's framework; the React and Angular builds ship their own sources
const { current: framework } = useFramework();

const ide = ref<HTMLElement | null>(null);
const view = ref<{ scrollToTop: () => void } | null>(null);
const tab = ref(0);
const source = ref('');
const prismReady = ref(false);
const hint = ref(false);
const box = ref<DOMRect | null>(null);

/** Window size: normal, minimised to the title bar, or zoomed to fill the screen */
type Size = 'normal' | 'min' | 'max';
const size = ref<Size>('normal');
const setSize = (v: Size) => (size.value = v);
let target: HTMLElement | null = null;

const block = computed(() => (current.value ? blocks[current.value] : null));
const file = computed(() => block.value?.files[tab.value] ?? '');
const html = computed(() => (prismReady.value, highlight(source.value, langOf(file.value))));
const lineCount = computed(() => source.value.split('\n').length);

const fileName = (f: string) => f.split('/').pop()!;

const place = () => {
  if (!target && current.value) target = document.querySelector(`[data-inspect="${current.value}"]`);
  box.value = target?.getBoundingClientRect() ?? null;
};

const select = (el: HTMLElement) => {
  target = el;
  const key = el.dataset.inspect!;
  if (key !== current.value) {
    current.value = key;
    tab.value = 0;
  }
  place();
};

const findBlock = (el: EventTarget | null) =>
  (el as HTMLElement | null)?.closest?.<HTMLElement>('[data-inspect]:not([data-inspect="inspect"])') ?? null;

const onMove = (e: PointerEvent) => {
  if (!on.value || pinned.value || ide.value?.contains(e.target as Node)) return;
  const el = findBlock(e.target);
  if (el) select(el);
};

// clicks are captured so links and buttons inside a block don't fire
const onClick = (e: MouseEvent) => {
  const t = e.target as HTMLElement;
  if (!on.value || ide.value?.contains(t) || t.closest('[data-inspect-toggle]')) return;
  const el = findBlock(t);
  if (!el) {
    pinned.value = false;
    return;
  }
  e.preventDefault();
  e.stopPropagation();
  if (pinned.value && el === target) pinned.value = false;
  else {
    select(el);
    pinned.value = true;
  }
};

// blocks move on their own too (scroll reveal, tilt), so follow them every frame
let raf = 0;
const follow = () => {
  place();
  raf = requestAnimationFrame(follow);
};

watch([file, () => on.value], async () => {
  if (!on.value || !file.value) return;
  const f = file.value;
  const text = await loadSource(f);
  if (f !== file.value) return; // a newer tab won the race
  source.value = text;
  view.value?.scrollToTop();
});

let hintTimer: ReturnType<typeof setTimeout>;
watch(on, async (v) => {
  document.body.classList.toggle('inspecting', v);
  clearTimeout(hintTimer);
  hint.value = v;
  if (v) {
    hintTimer = setTimeout(() => (hint.value = false), 3500);
    await loadPrism();
    prismReady.value = true;
    await nextTick();
    cancelAnimationFrame(raf);
    follow();
  } else {
    cancelAnimationFrame(raf);
    size.value = 'normal';
    target = null;
    box.value = null;
  }
});

onMounted(() => {
  document.addEventListener('pointermove', onMove);
  document.addEventListener('click', onClick, true);
});
onBeforeUnmount(() => {
  document.removeEventListener('pointermove', onMove);
  document.removeEventListener('click', onClick, true);
  cancelAnimationFrame(raf);
  toggle(false);
});
</script>

<style scoped lang="scss" src="./InspectPanel.scss"></style>
