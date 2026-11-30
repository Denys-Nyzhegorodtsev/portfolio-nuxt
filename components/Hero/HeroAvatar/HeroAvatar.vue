<template>
  <span class="avatar-wrap" data-inspect="avatar">
    <button type="button" class="avatar" :aria-label="show" @click="openPhoto">
      <span class="face">
        <picture>
          <source type="image/avif" srcset="/images/me/me-360.avif" >
          <img src="/images/me/me-360.webp" alt="" width="360" height="450" loading="lazy" decoding="async" >
        </picture>
      </span>
    </button>

    <!-- outside the h1, so the photo's caption is not part of the heading -->
    <Teleport to="#teleports">
      <dialog ref="dialog" class="photo" :aria-label="alt" @click="closeOnBackdrop" @close="closing = false">
        <figure :class="{ closing }">
          <picture>
            <source type="image/avif" srcset="/images/me/me-360.avif 360w, /images/me/me-720.avif 720w" sizes="86vw" >
            <img
              src="/images/me/me-720.webp"
              srcset="/images/me/me-360.webp 360w, /images/me/me-720.webp 720w"
              sizes="86vw"
              :alt="alt"
              width="720"
              height="900"
              loading="lazy"
            >
          </picture>
          <figcaption>{{ alt }}</figcaption>
        </figure>
        <button type="button" class="close" :aria-label="close" @click="closePhoto">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </dialog>
    </Teleport>
  </span>
</template>

<script setup lang="ts">
/**
 * On narrow screens the big portrait would push the name down, so the hero
 * shows a small round avatar next to the first name instead. Tapping it opens
 * the photo in a native <dialog> (focus trap, Esc and the top layer for free).
 */
defineProps<{ alt: string; show: string; close: string }>();

const dialog = ref<HTMLDialogElement | null>(null);
const closing = ref(false);

const openPhoto = () => dialog.value?.showModal();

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
</script>

<style scoped lang="scss" src="./HeroAvatar.scss"></style>
