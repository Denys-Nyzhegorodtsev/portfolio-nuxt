import { mount } from '@vue/test-utils';
import { describe, it, expect, vi } from 'vitest';
import { nextTick, ref } from 'vue';
import Logo from './index.vue';
import { useColorMode } from '@vueuse/core';

// Мокуємо `useColorMode` для контролю над його значенням
vi.mock('@vueuse/core', () => ({
  useColorMode: vi.fn(),
}));

describe('Logo Component', () => {
  it('renders correctly with default color mode', () => {
    (useColorMode as ReturnType<typeof vi.fn>).mockReturnValue(ref('light')); // встановлюємо режим 'light'

    const wrapper = mount(Logo);

    // Перевіряємо, що компонент рендериться
    expect(wrapper.exists()).toBe(true);

    // Перевіряємо, що клас для 'light' режиму присутній
    expect(wrapper.classes().some((c) => c.includes('light'))).toBe(true);
  });

  it('applies dark mode class correctly after mount', async () => {
    (useColorMode as ReturnType<typeof vi.fn>).mockReturnValue(ref('dark')); // встановлюємо режим 'dark'

    const wrapper = mount(Logo);

    await nextTick();

    // Перевіряємо, що клас для 'dark' режиму присутній
    expect(wrapper.classes().some((c) => c.includes('dark'))).toBe(true);
  });
});
