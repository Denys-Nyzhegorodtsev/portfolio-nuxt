/** Marks the caret position inside code before it is highlighted. */
export const CARET = '';

/**
 * Text that "types" itself from one value to the next, like someone editing:
 * it keeps the common start and end, erases the middle that differs, then
 * types the new middle. `text` includes CARET where the cursor is.
 */
export function useTypedCode(initial = '') {
  const value = ref(initial);
  const text = ref(initial);
  const busy = ref(false);
  let job = 0;

  const to = (next: string, { cps = 70, instant = false } = {}) =>
    new Promise<void>((done) => {
      const mine = ++job;
      const prev = value.value;
      value.value = next;
      if (instant || prefersReducedMotion()) {
        text.value = next;
        busy.value = false;
        return done();
      }

      // longest common prefix and suffix
      let a = 0;
      while (a < prev.length && a < next.length && prev[a] === next[a]) a++;
      let b = 0;
      while (b < prev.length - a && b < next.length - a && prev[prev.length - 1 - b] === next[next.length - 1 - b]) b++;
      const head = next.slice(0, a);
      const tail = next.slice(next.length - b);
      const oldMid = prev.slice(a, prev.length - b);
      const newMid = next.slice(a, next.length - b);

      busy.value = true;
      const step = Math.max(1, Math.round(cps / 60)); // chars per frame
      let erase = oldMid.length;
      let typed = 0;
      const frame = () => {
        if (mine !== job) return done();
        if (erase > 0) erase = Math.max(0, erase - step * 2); // erasing is faster
        else typed = Math.min(newMid.length, typed + step);
        const mid = erase > 0 ? oldMid.slice(0, erase) : newMid.slice(0, typed);
        const finished = erase === 0 && typed === newMid.length;
        text.value = finished ? next : head + mid + CARET + tail;
        if (finished) {
          busy.value = false;
          done();
        } else requestAnimationFrame(frame);
      };
      frame();
    });

  return { text, busy, to };
}
