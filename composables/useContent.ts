import en from '~/content/en';
import ua from '~/content/ua';
import type { Content } from '~/content/types';

const dictionaries: Record<string, Content> = { en, ua };

/** All page copy for the current locale. Structure lives in content/types.ts. */
export function useContent() {
  const { locale } = useI18n();
  return computed(() => dictionaries[locale.value] ?? en);
}
