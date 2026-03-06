<template>
  <footer :class="$style.footer">
    <div :class="$style.gradient" />
    
    <div
      :class="[
        'content-wrapper',
        props.dir === 'row' ? $style.desktopFooter : $style.mobileFooter,
        $style.footerContent,
      ]"
    >
      <div :class="$style.brandSection">
        <NuxtLink to="/" :class="$style.logo">
          <Logo />
        </NuxtLink>
        <p :class="$style.description">
          {{ $t('footer.description') || 'Creating modern web experiences with Vue.js and Nuxt.js' }}
        </p>
      </div>

      <section :class="$style.footerBlock">
        <h4 :class="$style.title">{{ $t('footer.menu') || 'Menu' }}</h4>
        <Menu dir="col" :links="menu" />
      </section>

      <section :class="$style.footerBlock">
        <h4 :class="$style.title">{{ $t('footer.social') || 'Social' }}</h4>
        <Menu
          v-if="isMounted"
          dir="block"
          :links="computedIconsColor"
          icons="true"
        />
      </section>

      <section :class="$style.footerBlock">
        <h4 :class="$style.title">{{ $t('footer.variants') || 'Variants' }}</h4>
        <Menu dir="block" :links="variants" icons="true" />
      </section>
    </div>

    <div :class="$style.bottomBar">
      <div :class="['content-wrapper', $style.bottomContent]">
        <p :class="$style.copyright">
          © {{ currentYear }} {{ $t('footer.copyright') || 'All rights reserved' }}
        </p>
        <div :class="$style.bottomLinks">
          <NuxtLink :to="localePath('/about')" :class="$style.bottomLink">
            {{ $t('footer.privacy') || 'Privacy' }}
          </NuxtLink>
          <NuxtLink :to="localePath('/about')" :class="$style.bottomLink">
            {{ $t('footer.terms') || 'Terms' }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script lang="ts" setup>
  import { ref, onMounted, computed } from 'vue';
  import { useColorMode } from '@vueuse/core';
  import type { PropType } from 'vue';
  import menuData from '../Menu/menu.json';
  import socialsData from './socials.json';
  import socialsDataDark from './socials-dark.json';
  import variantsData from './variants.json';

  const props = defineProps({
    dir: { type: String as PropType<'row' | 'col'>, default: 'row' },
  });

  const colorMode = useColorMode();
  const isMounted = ref(false);
  const currentYear = new Date().getFullYear();

  const { menu } = menuData;
  const { menu: variants } = variantsData;

  const computedIconsColor = computed(() => {
    return colorMode.value === 'dark' ? socialsDataDark.menu : socialsData.menu;
  });

  onMounted(() => {
    isMounted.value = true;
  });
</script>

<style module type="scss" src="./Footer.module.scss"></style>
