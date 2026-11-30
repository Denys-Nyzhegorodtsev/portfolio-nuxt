import type { Framework } from '~/app.config';

/** Which framework this build is, and where the other builds live. */
export function useFramework() {
  const { framework } = useAppConfig();
  const env = useRuntimeConfig().public.frameworkUrls as Record<string, string>;

  const list = computed<Framework[]>(() =>
    framework.list.map((f) => ({ ...f, url: f.url ?? (env[f.id] || null) })),
  );
  const current = computed(() => list.value.find((f) => f.id === framework.current)!);

  return { list, current };
}
