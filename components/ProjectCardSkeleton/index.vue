<template>
  <div :class="$style.skeleton">
    <div :class="$style.imageBlock"/>
    <div :class="$style.content">
      <div :class="$style.title"/>
      <div :class="$style.line"/>
      <div :class="$style.line"/>
      <div :class="$style.button"/>
    </div>
  </div>
</template>

<style module lang="scss">
@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

.skeleton {
  border-radius: 20px;
  overflow: hidden;
  background: var(--color-gray-100);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.imageBlock {
  width: 100%;
  height: 250px;
  background: linear-gradient(
    90deg,
    var(--color-gray-100) 0%,
    var(--color-gray-200) 50%,
    var(--color-gray-100) 100%
  );
  background-size: 1000px 100%;
  animation: shimmer 2s infinite;
}

.content {
  padding: 24px;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.title {
  width: 60%;
  height: 28px;
  border-radius: 8px;
  background: linear-gradient(
    90deg,
    var(--color-gray-100) 0%,
    var(--color-gray-200) 50%,
    var(--color-gray-100) 100%
  );
  background-size: 1000px 100%;
  animation: shimmer 2s infinite;
}

.line {
  width: 100%;
  height: 16px;
  border-radius: 8px;
  background: linear-gradient(
    90deg,
    var(--color-gray-100) 0%,
    var(--color-gray-200) 50%,
    var(--color-gray-100) 100%
  );
  background-size: 1000px 100%;
  animation: shimmer 2s infinite;

  &:last-of-type {
    width: 80%;
  }
}

.button {
  width: 140px;
  height: 44px;
  border-radius: 12px;
  margin-top: auto;
  background: linear-gradient(
    90deg,
    var(--color-gray-100) 0%,
    var(--color-gray-200) 50%,
    var(--color-gray-100) 100%
  );
  background-size: 1000px 100%;
  animation: shimmer 2s infinite;
}
</style>
