<template>
  <span :class="$style.typing">
    {{ displayText }}<span :class="$style.cursor">|</span>
  </span>
</template>

<script setup lang="ts">
const props = defineProps<{
  texts: string[];
  speed?: number;
}>();

const { displayText } = useTypingEffect(props.texts, props.speed || 100);
</script>

<style module lang="scss">
.typing {
  display: inline-flex;
  align-items: center;
}

.cursor {
  display: inline-block;
  margin-left: 2px;
  animation: blink 1s step-end infinite;
  color: var(--color-green);
}

@keyframes blink {
  0%, 50% {
    opacity: 1;
  }
  51%, 100% {
    opacity: 0;
  }
}
</style>
