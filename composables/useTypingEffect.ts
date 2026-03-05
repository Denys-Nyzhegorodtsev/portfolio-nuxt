import { ref, onMounted } from 'vue';

export const useTypingEffect = (texts: string[], speed: number = 100) => {
  const displayText = ref('');
  const currentIndex = ref(0);
  const isDeleting = ref(false);
  
  const type = () => {
    const currentText = texts[currentIndex.value];
    
    if (isDeleting.value) {
      displayText.value = currentText.substring(0, displayText.value.length - 1);
      
      if (displayText.value === '') {
        isDeleting.value = false;
        currentIndex.value = (currentIndex.value + 1) % texts.length;
      }
    } else {
      displayText.value = currentText.substring(0, displayText.value.length + 1);
      
      if (displayText.value === currentText) {
        setTimeout(() => {
          isDeleting.value = true;
        }, 2000);
      }
    }
    
    const timeout = isDeleting.value ? speed / 2 : speed;
    setTimeout(type, timeout);
  };
  
  onMounted(() => {
    setTimeout(type, 1000);
  });
  
  return {
    displayText
  };
};
