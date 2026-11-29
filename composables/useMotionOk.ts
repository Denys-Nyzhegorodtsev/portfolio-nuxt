/**
 * True on the client when the visitor allows motion and uses a precise pointer.
 * Effects like tilt, magnet and the cursor glow only run when this is true.
 */
export function useMotionOk() {
  const ok = ref(false);
  onMounted(() => {
    ok.value =
      !matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(pointer: fine)').matches;
  });
  return ok;
}

export function prefersReducedMotion() {
  return import.meta.client && matchMedia('(prefers-reduced-motion: reduce)').matches;
}
