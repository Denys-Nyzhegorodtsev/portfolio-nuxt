<template>
  <b class="value">{{ count }}<em v-if="suffix">{{ suffix }}</em></b>
</template>

<script setup lang="ts">
/** A big number that counts up from 0 when the page opens. */
const props = defineProps<{ value: number; suffix?: string }>();

// the value never changes after load
const count = useCountUp(props.value);
</script>

<style scoped lang="scss" src="./StatValue.scss"></style>
