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
          :class="$style.image"
        >
        <div :class="[$style.overlay, { [$style.overlayHovered]: isHovered }]">
          <div :class="$style.tags">
            <span 
              v-for="tag in project.tags" 
              :key="tag"
              :class="$style.tag"
            >
              {{ tag }}
            </span>
          </div>
        </div>
      </div>
      
      <div :class="$style.content">
        <h3 :class="$style.title">{{ project.title }}</h3>
        <p :class="$style.description">{{ project.description }}</p>
        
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
  border-radius: 20px;
  overflow: hidden;
  background: linear-gradient(
    135deg,
    var(--color-gray-100) 0%,
    var(--color-gray-50) 100%
  );
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  height: 100%;
  display: flex;
  flex-direction: column;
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
    border-radius: 20px;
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
  }

  &.cardVisible {
    opacity: 1;
    transform: translateY(0);
    animation: slideInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  }

  &:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);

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
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
  z-index: 1;
  background: var(--color-gray-50);
  border-radius: 18px;
}

.imageWrapper {
  position: relative;
  width: 100%;
  height: 250px;
  overflow: hidden;
}

.image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);

  .card:hover & {
    transform: scale(1.1);
  }
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 0.7) 100%
  );
  display: flex;
  align-items: flex-end;
  padding: 20px;
  opacity: 0;
  transition: opacity 0.4s ease;

  &.overlayHovered {
    opacity: 1;
  }
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  color: white;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.content {
  padding: 24px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.title {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-white-default);
  margin: 0 0 12px 0;
  line-height: 1.3;
}

.description {
  font-size: 15px;
  color: var(--color-gray-600);
  line-height: 1.6;
  margin: 0 0 20px 0;
  flex: 1;
}

.actions {
  margin-top: auto;
}

.button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: linear-gradient(
    135deg,
    var(--color-green) 0%,
    #059669 100%
  );
  color: white;
  border-radius: 12px;
  font-weight: 600;
  font-size: 14px;
  transition: all 0.3s ease;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);

  &:hover {
    transform: translateX(5px);
    box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
  }
}

.icon {
  transition: transform 0.3s ease;

  .button:hover & {
    transform: translateX(5px);
  }
}

@media (max-width: 768px) {
  .imageWrapper {
    height: 200px;
  }

  .title {
    font-size: 20px;
  }

  .description {
    font-size: 14px;
  }
}
</style>
