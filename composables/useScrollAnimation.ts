import { ref, onMounted, onUnmounted } from 'vue';

export const useScrollAnimation = () => {
  const isVisible = ref(false);
  const elementRef = ref<HTMLElement | null>(null);
  
  const handleScroll = () => {
    if (!elementRef.value) return;
    
    const rect = elementRef.value.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    if (rect.top <= windowHeight * 0.8) {
      isVisible.value = true;
    }
  };
  
  onMounted(() => {
    window.addEventListener('scroll', handleScroll);
    handleScroll();
  });
  
  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
  });
  
  return {
    elementRef,
    isVisible
  };
};
