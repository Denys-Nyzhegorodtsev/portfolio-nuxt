import { defineNuxtConfig } from 'nuxt/config';

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  // Each component has its own folder (components/Hero/VectorField/VectorField.vue) but is
  // used by file name only: <VectorField />, not <HeroVectorFieldVectorField />.
  components: [{ path: '~/components', pathPrefix: false }],

  // Addresses of the React and Angular builds, for the framework switcher.
  // Empty means "not built yet". See app.config.ts.
  runtimeConfig: {
    public: {
      frameworkUrls: {
        nuxt: '',
        react: '',
        angular: '',
      },
    },
  },

  css: ['~/assets/scss/tokens.scss', '~/assets/scss/base.scss'],

  modules: ['@nuxtjs/color-mode', '@nuxtjs/i18n'],

  // Dark-first, but follows the system setting until the visitor picks a theme.
  // Adds `dark` / `light` to <html>, with an inline script so there is no flash.
  colorMode: {
    preference: 'system',
    fallback: 'dark',
    classSuffix: '',
    storageKey: 'theme',
  },

  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    locales: [
      { code: 'en', language: 'en-US', name: 'English' },
      { code: 'ua', language: 'uk-UA', name: 'Українська' },
    ],
    detectBrowserLanguage: false,
    baseUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://denys.dev',
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Denys Nyzhehorodtsev · Senior Frontend & Full Stack Engineer',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        {
          name: 'description',
          content:
            'Senior Frontend and Full Stack engineer from Ukraine. Builder of SVGForce. React, Next.js, Vue, Node.js, PostgreSQL.',
        },
        { name: 'theme-color', content: '#0b0d14' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&family=Geist:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap',
        },
      ],
    },
  },

  // Static site: `npm run generate` writes plain HTML to .output/public.
  nitro: { prerender: { routes: ['/', '/ua'] } },
});
