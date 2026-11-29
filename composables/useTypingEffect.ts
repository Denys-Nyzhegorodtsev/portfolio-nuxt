import type { MaybeRefOrGetter } from 'vue';

interface Options {
  typeMs?: number;
  eraseMs?: number;
  holdMs?: number;
  startDelay?: number;
}

/**
 * Types each word, holds it, erases it, moves to the next one.
 * Starts from the first word already shown, so the SSR HTML is meaningful
 * and nothing jumps on hydration. Does nothing when motion is reduced.
 */
export function useTypingEffect(words: MaybeRefOrGetter<string[]>, o: Options = {}) {
  const { typeMs = 60, eraseMs = 28, holdMs = 1800, startDelay = 2600 } = o;
  const list = computed(() => toValue(words));
  const text = ref(list.value[0] ?? '');

  let timer: ReturnType<typeof setTimeout> | undefined;
  let index = 0;
  let erasing = true;

  const step = () => {
    const word = list.value[index % list.value.length];
    if (!erasing && text.value === word) {
      erasing = true;
      timer = setTimeout(step, holdMs);
      return;
    }
    if (erasing && text.value === '') {
      erasing = false;
      index++;
      timer = setTimeout(step, 250);
      return;
    }
    const next = list.value[index % list.value.length];
    text.value = erasing ? text.value.slice(0, -1) : next.slice(0, text.value.length + 1);
    timer = setTimeout(step, erasing ? eraseMs : typeMs);
  };

  onMounted(() => {
    if (prefersReducedMotion()) return;
    timer = setTimeout(step, startDelay);
  });

  // a language switch restarts from the first word of the new list
  watch(list, (l) => {
    clearTimeout(timer);
    index = 0;
    erasing = true;
    text.value = l[0] ?? '';
    if (!prefersReducedMotion()) timer = setTimeout(step, holdMs);
  });

  onBeforeUnmount(() => clearTimeout(timer));

  return text;
}
