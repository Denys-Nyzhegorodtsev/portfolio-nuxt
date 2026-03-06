<template>
  <div
    ref="cardRef"
    :class="[$style.card, { [$style.cardVisible]: isVisible }]"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <div :class="$style.cardInner">
      <div :class="$style.imageWrapper">
        <img
          :src="project.image"
          :alt="project.title"
          :class="[$style.logo, { [$style.logoHovered]: isHovered }]"
        >

        <img
          v-if="project.preview"
          :src="project.preview"
          :alt="`${project.title} preview`"
          :class="[$style.preview, { [$style.previewVisible]: isHovered }]"
        >
      </div>

      <div :class="$style.content">
        <h3 :class="$style.title">{{ project.title }}</h3>
        <p :class="$style.description">{{ project.description }}</p>
        <p :class="$style.work">{{ project.work }}</p>

        <div :class="$style.actions">
          <a
            v-if="project.link"
            :href="project.link"
            target="_blank"
            rel="noopener noreferrer"
            :class="$style.button"
          >
            {{ $t('projects.visitSite') || 'Відвідати сайт' }}
            <svg :class="$style.icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4.5 10H15.5M15.5 10L10.5 5M15.5 10L10.5 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { Project } from '~/types';

defineProps<{
  project: Project;
}>();

const isHovered = ref(false);
const { elementRef: cardRef, isVisible } = useScrollAnimation();
</script>

<style module lang="scss">
.card {
  position: relative;
  border-radius: 24px;
  overflow: hidden;
  background: linear-gradient(
    135deg,
    var(--color-gray-100) 0%,
    var(--color-gray-50) 100%
  );
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12);
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  opacity: 0;
  transform: translateY(50px);
  border: 2px solid transparent;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: 24px;
    padding: 2px;
    background: linear-gradient(
      135deg,
      var(--color-green) 0%,
      #059669 50%,
      var(--color-green) 100%
    );
    -webkit-mask:
      linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    opacity: 0;
    transition: opacity 0.5s ease;
    pointer-events: none;
    z-index: 2;
  }

  &.cardVisible {
    opacity: 1;
    transform: translateY(0);
    animation: slideInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  }

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 24px 48px rgba(0, 0, 0, 0.2);

    &::before {
      opacity: 1;
    }
  }
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.cardInner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 400px;
  position: relative;
  z-index: 1;
  background: var(--color-gray-50);
  border-radius: 22px;
}

.imageWrapper {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 400px;
  overflow: hidden;
  background: linear-gradient(
    135deg,
    var(--color-gray-100) 0%,
    var(--color-gray-default) 100%
  );
}

.logo {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) scale(1);
  width: 140px;
  height: 140px;
  object-fit: contain;
  z-index: 2;
  transition:
    top 0.7s cubic-bezier(0.4, 0, 0.2, 1),
    left 0.7s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.7s cubic-bezier(0.4, 0, 0.2, 1),
    width 0.7s cubic-bezier(0.4, 0, 0.2, 1),
    height 0.7s cubic-bezier(0.4, 0, 0.2, 1),
    filter 0.7s cubic-bezier(0.4, 0, 0.2, 1);
  filter: drop-shadow(0 8px 24px rgba(0, 0, 0, 0.2));
}

.logoHovered {
  top: 24px;
  left: 24px;
  transform: translate(0, 0) scale(1);
  width: 48px;
  height: 48px;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.3));
}

.preview {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  z-index: 1;
  transition: opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: none;
}

.previewVisible {
  opacity: 1;
}

.content {
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.title {
  font-size: 28px;
  font-weight: 700;
  color: var(--color-white-default);
  margin: 0 0 16px 0;
  line-height: 1.3;
}

.description {
  font-size: 16px;
  color: var(--color-gray-500);
  line-height: 1.7;
  margin: 0 0 16px 0;
}

.work {
  font-size: 14px;
  color: var(--color-gray-600);
  line-height: 1.7;
  margin: 0 0 28px 0;
  padding-left: 16px;
  border-left: 3px solid var(--color-green);
}

.actions {
  margin-top: auto;
}

.button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  background: linear-gradient(
    135deg,
    var(--color-green) 0%,
    #059669 100%
  );
  color: white;
  border-radius: 12px;
  font-weight: 600;
  font-size: 15px;
  transition: all 0.3s ease;
  text-decoration: none;
  box-shadow: 0 4px 16px rgba(16, 185, 129, 0.3);

  &:hover {
    transform: translateX(5px);
    box-shadow: 0 8px 24px rgba(16, 185, 129, 0.4);
  }
}

.icon {
  transition: transform 0.3s ease;

  .button:hover & {
    transform: translateX(5px);
  }
}

@media (max-width: 768px) {
  .cardInner {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .imageWrapper {
    min-height: 280px;
  }

  .logo {
    width: 100px;
    height: 100px;
  }

  .logoHovered {
    width: 36px;
    height: 36px;
    top: 16px;
    left: 16px;
  }

  .content {
    padding: 28px;
  }

  .title {
    font-size: 22px;
  }

  .description {
    font-size: 14px;
  }

  .work {
    font-size: 13px;
  }
}
</style>
