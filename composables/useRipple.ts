import { ref } from 'vue';

export const useRipple = () => {
  const ripples = ref<Array<{ x: number; y: number; id: number }>>([]);
  let rippleId = 0;

  const createRipple = (event: MouseEvent) => {
    const button = event.currentTarget as HTMLElement;
    const rect = button.getBoundingClientRect();
    
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    const id = rippleId++;
    ripples.value.push({ x, y, id });
    
    setTimeout(() => {
      ripples.value = ripples.value.filter(r => r.id !== id);
    }, 600);
  };

  return {
    ripples,
    createRipple
  };
};
