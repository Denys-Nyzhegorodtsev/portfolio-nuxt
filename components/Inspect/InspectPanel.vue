<template>
  <div>
    <!-- outline around the hovered block -->
    <div class="hl" :class="{ on: on && box }" :style="boxStyle" aria-hidden="true">
      <div v-if="block" class="hl-label">&lt;{{ block.name }} /&gt; {{ fileName(block.files[0]) }}</div>
    </div>

    <div class="hint" :class="{ on: hint }">{{ c.ui.inspectHint }}</div>

    <!-- the "IDE" with the real source of the block -->
    <div ref="ide" class="ide" :class="{ on: on && block }" role="dialog" :aria-label="block ? `${block.name} source` : undefined" data-inspect="inspect">
      <template v-if="block">
        <div class="title">
          <i /><i /><i />
          <span class="path">{{ file }}</span>
          <span class="pin">{{ pinned ? c.ui.pinned : c.ui.clickToPin }}</span>
        </div>
        <div class="tabs" role="tablist">
          <button
            v-for="(f, i) in block.files"
            :key="f"
            type="button"
            role="tab"
            :aria-selected="i === tab"
            @click="tab = i"
          >
            <span class="ext" :class="ext(f)">{{ ext(f) }}</span>{{ fileName(f) }}
          </button>
        </div>
        <div ref="scroller" class="code">
          <div class="ln">{{ lineNumbers }}</div>
          <!-- eslint-disable-next-line vue/no-v-html -- highlight() escapes the source -->
          <pre v-html="html" />
        </div>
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
const scroller = ref<HTMLElement | null>(null);
const tab = ref(0);
const source = ref('');
const prismReady = ref(false);
const hint = ref(false);
const box = ref<DOMRect | null>(null);
let target: HTMLElement | null = null;

const block = computed(() => (current.value ? blocks[current.value] : null));
const file = computed(() => block.value?.files[tab.value] ?? '');
const html = computed(() => (prismReady.value, highlight(source.value, langOf(file.value))));
const lineCount = computed(() => source.value.split('\n').length);
const lineNumbers = computed(() => Array.from({ length: lineCount.value }, (_, i) => i + 1).join('\n'));

const fileName = (f: string) => f.split('/').pop()!;
const ext = (f: string) => f.split('.').pop()!;

const boxStyle = computed(() =>
  box.value
    ? {
        left: `${box.value.left - 4}px`,
        top: `${box.value.top - 4}px`,
        width: `${box.value.width + 8}px`,
        height: `${box.value.height + 8}px`,
      }
    : undefined,
);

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
  scroller.value?.scrollTo({ top: 0 });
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

<style scoped lang="scss">
:global(body.inspecting [data-inspect]) {
  cursor: crosshair;
}

.hl {
  position: fixed;
  pointer-events: none;
  z-index: 80;
  border: 1.5px solid var(--accent);
  border-radius: 8px;
  background: color-mix(in oklab, var(--accent) 8%, transparent);
  transition: all 0.14s var(--ease-out);
  opacity: 0;

  &.on {
    opacity: 1;
  }
}

.hl-label {
  position: absolute;
  left: -1.5px;
  bottom: 100%;
  margin-bottom: 6px;
  white-space: nowrap;
  font: 500 0.74rem var(--font-mono);
  background: var(--accent);
  color: var(--bg);
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
}

.hint {
  position: fixed;
  left: 50%;
  top: calc(76px + env(safe-area-inset-top, 0px));
  transform: translate(-50%, -10px);
  z-index: 85;
  padding: 0.5rem 0.9rem;
  border-radius: 99px;
  background: var(--fg);
  color: var(--bg);
  font: 500 0.78rem var(--font-mono);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s, transform 0.25s;
  white-space: nowrap;
  max-width: calc(100vw - 32px);
  overflow: hidden;
  text-overflow: ellipsis;

  &.on {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

.ide {
  position: fixed;
  z-index: 90;
  right: max(16px, env(safe-area-inset-right, 0px));
  bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  width: min(600px, calc(100vw - 32px));
  max-height: min(62vh, 580px);
  display: grid;
  grid-template-rows: auto auto minmax(0, 1fr) auto;
  border-radius: 14px;
  border: 1px solid var(--line);
  background: var(--bg-2);
  box-shadow:
    0 30px 80px -20px rgba(0, 0, 0, 0.55),
    0 0 0 1px color-mix(in oklab, var(--accent) 20%, transparent);
  transform: translateY(20px) scale(0.97);
  opacity: 0;
  pointer-events: none;
  transition: transform 0.3s var(--ease-out), opacity 0.25s;
  overflow: hidden;

  &.on {
    transform: none;
    opacity: 1;
    pointer-events: auto;
  }
}

.title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 0.8rem;
  background: var(--surface);
  border-bottom: 1px solid var(--line);
  font: 500 0.74rem var(--font-mono);
  color: var(--muted);

  i {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    flex: none;
    &:nth-child(1) { background: #ff5f57; }
    &:nth-child(2) { background: #febc2e; }
    &:nth-child(3) { background: #28c840; }
  }
}

.path {
  margin-left: 0.5rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pin {
  margin-left: auto;
  color: var(--accent);
  white-space: nowrap;
}

.tabs {
  display: flex;
  background: var(--surface);
  border-bottom: 1px solid var(--line);
  overflow-x: auto;

  button {
    appearance: none;
    border: 0;
    border-right: 1px solid var(--line);
    background: none;
    color: var(--muted);
    font: 500 0.76rem var(--font-mono);
    padding: 0.5rem 0.9rem;
    cursor: pointer;
    white-space: nowrap;
    display: flex;
    align-items: center;
    gap: 0.45rem;

    &[aria-selected='true'] {
      background: var(--bg-2);
      color: var(--fg);
      box-shadow: inset 0 2px 0 var(--accent);
    }
  }
}

.ext {
  font-size: 0.65rem;
  padding: 0.05rem 0.3rem;
  border-radius: 4px;
  background: color-mix(in oklab, var(--tok-fn) 20%, transparent);
  color: var(--tok-fn);

  &.vue {
    background: color-mix(in oklab, var(--up) 20%, transparent);
    color: var(--up);
  }
  &.scss {
    background: color-mix(in oklab, var(--tok-tag) 20%, transparent);
    color: var(--tok-tag);
  }
}

.code {
  overflow: auto;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  font: 400 0.78rem / 1.7 var(--font-mono);

  pre {
    margin: 0;
    padding: 0.8rem 1rem;
    white-space: pre;
    tab-size: 2;
    color: var(--fg);
    font: inherit;
  }
}

.ln {
  padding: 0.8rem 0.6rem 0.8rem 0.9rem;
  text-align: right;
  color: var(--faint);
  user-select: none;
  white-space: pre;
  border-right: 1px solid var(--line);
  position: sticky;
  left: 0;
  background: var(--bg-2);
}

.foot {
  display: flex;
  gap: 1rem;
  justify-content: space-between;
  padding: 0.35rem 0.8rem;
  background: var(--accent-2);
  color: #fff;
  font: 500 0.7rem var(--font-mono);

  span:last-child {
    opacity: 0.85;
  }
}
</style>
