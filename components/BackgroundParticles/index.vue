<template>
  <div :class="$style.particles">
    <div
      v-for="(particle, index) in particles"
      :key="index"
      :class="$style.particle"
      :style="particle.style"
    />
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted } from 'vue';

  const particleCount = 20;

  const particles = ref<{ style: Record<string, string> }[]>([]);

  onMounted(() => {
    particles.value = Array.from({ length: particleCount }, () => ({
      style: {
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        width: `${Math.random() * 8 + 2}px`,
        height: `${Math.random() * 8 + 2}px`,
        animationDelay: `${Math.random() * 5}s`,
        animationDuration: `${Math.random() * 10 + 10}s`,
      },
    }));
  });
</script>

<style module lang="scss">
  @keyframes float {
    0%,
    100% {
      transform: translate(0, 0) rotate(0deg);
      opacity: 0;
    }
    10% {
      opacity: 1;
    }
    90% {
      opacity: 1;
    }
    100% {
      transform: translate(50px, -100vh) rotate(360deg);
      opacity: 0;
    }
  }

  .particles {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    overflow: hidden;
    z-index: 1;
  }

  .particle {
    position: absolute;
    background: var(--color-green);
    border-radius: 50%;
    opacity: 0.3;
    animation: float linear infinite;
  }
</style>
