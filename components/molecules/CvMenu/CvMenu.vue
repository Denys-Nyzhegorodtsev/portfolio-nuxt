<template>
  <div ref="root" class="cv-menu" data-inspect="cvMenu" @keydown.esc="close(true)">
    <MagneticButton
      ref="trigger"
      :aria-expanded="isOpen"
      :aria-controls="listId"
      @click="isOpen = !isOpen"
    >
      <AppIcon name="download" />
      {{ label }}
      <AppIcon name="chevronDown" :size="16" class="chevron" :class="{ open: isOpen }" />
    </MagneticButton>

    <Transition name="pop">
      <ul v-show="isOpen" :id="listId" class="list">
        <li v-for="f in files" :key="f.href">
          <a class="item" :href="f.href" :download="f.download" @click="close()">
            <AppIcon name="fileDownload" />
            <span class="name">{{ f.label }}</span>
            <span class="ext">PDF</span>
          </a>
        </li>
      </ul>
    </Transition>
  </div>
</template>

<script setup lang="ts">
// One "Download CV" button that opens a short list of the CVs to pick from.
defineProps<{
  label: string;
  files: ReadonlyArray<{ label: string; href: string; download: string }>;
}>();

const isOpen = ref(false);
const listId = useId();
const root = ref<HTMLElement | null>(null);
const trigger = ref<{ $el: HTMLElement } | null>(null);

/** Closes the list; `refocus` puts the focus back on the button (after Esc). */
function close(refocus = false) {
  if (!isOpen.value) return;
  isOpen.value = false;
  if (refocus) trigger.value?.$el.focus();
}

// a click or a focus anywhere outside closes the list
function onOutside(e: Event) {
  if (root.value && !root.value.contains(e.target as Node)) close();
}

onMounted(() => {
  document.addEventListener('pointerdown', onOutside);
  document.addEventListener('focusin', onOutside);
});
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onOutside);
  document.removeEventListener('focusin', onOutside);
});
</script>

<style scoped lang="scss" src="./CvMenu.scss"></style>
