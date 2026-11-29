/** Counts from 0 to `to` with an ease-out curve. SSR renders the final value. */
export function useCountUp(to: number, { duration = 1400, delay = 400 } = {}) {
  const value = ref(to);

  onMounted(() => {
    if (prefersReducedMotion()) return;
    value.value = 0;
    setTimeout(() => {
      const t0 = performance.now();
      const frame = (t: number) => {
        const p = Math.min(1, (t - t0) / duration);
        value.value = Math.round(to * (1 - Math.pow(1 - p, 4)));
        if (p < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }, delay);
  });

  return value;
}
