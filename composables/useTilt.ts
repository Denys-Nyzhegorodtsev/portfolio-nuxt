import type { Ref } from 'vue';

/**
 * 3D tilt toward the pointer, plus --mx / --my CSS variables so the card can
 * draw a spotlight where the pointer is.
 */
export function useTilt(el: Ref<HTMLElement | null>, { max = 6, perspective = 900 } = {}) {
  const enabled = useMotionOk();

  const move = (e: PointerEvent) => {
    if (!enabled.value || !el.value) return;
    const r = el.value.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.value.style.transform = `perspective(${perspective}px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg)`;
    el.value.style.setProperty('--mx', `${px * 100}%`);
    el.value.style.setProperty('--my', `${py * 100}%`);
  };
  const leave = () => el.value && (el.value.style.transform = '');

  return { onPointermove: move, onPointerleave: leave };
}
