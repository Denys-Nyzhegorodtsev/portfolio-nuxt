import { ref, computed, onMounted, onUnmounted, type CSSProperties } from 'vue';

export const useParallax = (speed: number = 0.5) => {
  const offset = ref(0);
  
  const handleScroll = () => {
    offset.value = window.pageYOffset * speed;
  };
  
  onMounted(() => {
    window.addEventListener('scroll', handleScroll);
    handleScroll();
  });
  
  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
  });
  
  const style = computed<CSSProperties>(() => ({
    transform: `translateY(${offset.value}px)`
  }));
  
  return {
    offset,
    style
  };
};
