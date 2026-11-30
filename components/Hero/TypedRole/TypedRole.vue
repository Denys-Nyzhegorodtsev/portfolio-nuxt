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

<style scoped lang="scss" src="./TypedRole.scss"></style>
