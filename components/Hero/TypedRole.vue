<template>
  <p class="role" data-inspect="typing" aria-live="polite">
    <span class="kw">const</span> <span class="fn">role</span> =
    <span class="str">"{{ text }}"</span><span class="caret" />
  </p>
</template>

<script setup lang="ts">
const props = defineProps<{ words: string[] }>();

const text = useTypingEffect(() => props.words, { typeMs: 60, eraseMs: 28, holdMs: 1800 });
</script>

<style scoped lang="scss">
.role {
  margin: 1.6rem 0 0;
  font: 500 clamp(1.05rem, 2.4vw, 1.4rem) / 1.4 var(--font-mono);
  color: var(--muted);
  min-height: 2.8em;
}

.kw {
  color: var(--tok-kw);
}
.fn {
  color: var(--tok-fn);
}
.str {
  color: var(--tok-str);
}
</style>
