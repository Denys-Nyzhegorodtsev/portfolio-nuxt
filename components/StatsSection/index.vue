<template>
  <div :class="$style.stats">
    <div 
      v-for="stat in stats" 
      :key="stat.label"
      :class="$style.statItem"
    >
      <div :class="$style.number">
        {{ animatedValue(stat.value) }}{{ stat.suffix }}
      </div>
      <div :class="$style.label">{{ stat.label }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

interface Stat {
  value: number;
  label: string;
  suffix?: string;
}

const props = defineProps<{
  stats: Stat[];
}>();

const currentValues = ref<Record<string, number>>({});

props.stats.forEach(stat => {
  currentValues.value[stat.label] = 0;
});

const { isVisible } = useScrollAnimation();

watch(isVisible, (visible) => {
  if (visible) {
    props.stats.forEach(stat => {
      animateValue(stat.label, stat.value);
    });
  }
});

const animateValue = (label: string, target: number) => {
  const duration = 2000;
  const start = 0;
  const startTime = Date.now();

  const animate = () => {
    const now = Date.now();
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = easeOutQuart(progress);
    currentValues.value[label] = Math.floor(start + (target - start) * eased);

    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  };

  animate();
};

const easeOutQuart = (x: number): number => {
  return 1 - Math.pow(1 - x, 4);
};

const animatedValue = (label: string) => {
  return currentValues.value[label] || 0;
};
</script>

<style module lang="scss">
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 40px;
  padding: 40px 0;
}

.statItem {
  text-align: center;
}

.number {
  font-size: 48px;
  font-weight: 800;
  background: linear-gradient(
    135deg,
    var(--color-green) 0%,
    #059669 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 8px;
}

.label {
  font-size: 16px;
  color: var(--color-gray-600);
  font-weight: 600;
}

@media (max-width: 768px) {
  .stats {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }

  .number {
    font-size: 36px;
  }

  .label {
    font-size: 14px;
  }
}
</style>
