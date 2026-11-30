import type { Framework } from '~/app.config';

/** Which framework this build is, and where the other builds live. */
export function useFramework() {
  const { framework } = useAppConfig();

  const list = computed<Framework[]>(() => framework.list);
  const current = computed(() => list.value.find((f) => f.id === framework.current)!);

  return { list, current };
}
