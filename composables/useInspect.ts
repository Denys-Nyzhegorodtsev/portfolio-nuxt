/**
 * Shared state for Inspect mode. Any element with `data-inspect="<key>"`
 * can be inspected; the key maps to source files in inspect/registry.ts.
 */
export function useInspect() {
  const on = useState('inspect:on', () => false);
  const current = useState<string | null>('inspect:current', () => null);
  const pinned = useState('inspect:pinned', () => false);

  const toggle = (v = !on.value) => {
    on.value = v;
    if (!v) {
      current.value = null;
      pinned.value = false;
    }
  };

  /** Opens Inspect mode with a block already selected and pinned. */
  const open = (key: string) => {
    on.value = true;
    current.value = key;
    pinned.value = true;
  };

  return { on, current, pinned, toggle, open };
}
