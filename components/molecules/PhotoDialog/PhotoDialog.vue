<template>
  <!-- in #teleports, so the photo's caption is not part of the heading the avatar sits in -->
  <Teleport to="#teleports">
    <dialog ref="dialog" class="photo" :aria-label="alt" @click="closeOnBackdrop" @close="closing = false">
      <figure :class="{ closing }">
        <PhotoPicture class="pic" :alt="alt" sizes="86vw" lazy />
        <figcaption>{{ alt }}</figcaption>
      </figure>
      <CloseButton class="close" :label="close" @click="closePhoto" />
    </dialog>
  </Teleport>
</template>

<script setup lang="ts">
/** The photo in a native <dialog>: focus trap, Esc and the top layer for free. */
defineProps<{ alt: string; close: string }>();

const dialog = ref<HTMLDialogElement | null>(null);
const closing = ref(false);

/** Plays the zoom-out, then closes. */
const closePhoto = () => {
  if (!dialog.value?.open || closing.value) return;
  if (prefersReducedMotion()) return dialog.value.close();
  closing.value = true;
  setTimeout(() => dialog.value?.close(), 200);
};

// a click on the dialog itself (not on the photo) is a click on the backdrop
const closeOnBackdrop = (e: MouseEvent) => {
  if (e.target === dialog.value) closePhoto();
};

defineExpose({ open: () => dialog.value?.showModal() });
</script>

<style scoped lang="scss" src="./PhotoDialog.scss"></style>
