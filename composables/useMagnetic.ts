import type { Ref } from 'vue';

/** The element follows the pointer a little while it is hovered. */
export function useMagnetic(el: Ref<HTMLElement | null>, { x = 0.25, y = 0.35 } = {}) {
  const enabled = useMotionOk();

  const move = (e: PointerEvent) => {
    if (!enabled.value || !el.value) return;
    const r = el.value.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) * x;
    const dy = (e.clientY - r.top - r.height / 2) * y;
    el.value.style.transform = `translate(${dx}px, ${dy}px)`;
  };
  const leave = () => el.value && (el.value.style.transform = '');

  return { onPointermove: move, onPointerleave: leave };
}
