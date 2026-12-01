import { defineNuxtConfig } from 'nuxt/config';

// The site's public address, without a trailing slash. Link preview images are built
// from it. To move to another domain, set NUXT_PUBLIC_SITE_URL when building or change
// the default here.
const SITE_URL = (
  process.env.NUXT_PUBLIC_SITE_URL || 'https://denys-nyzhehorodtsev-nuxt.netlify.app'
).replace(/\/$/, '');

// The same portfolio is also built in Next and Angular. Search engines should index one
// copy only, so canonical, hreflang and og:url of this build point to the Next build.
// Visitors can still open and switch between all three. Override with
// NUXT_PUBLIC_CANONICAL_URL.
const CANONICAL_URL = (
  process.env.NUXT_PUBLIC_CANONICAL_URL || 'https://denys-nyzhehorodtsev.netlify.app'
).replace(/\/$/, '');

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  // Atomic design: components/atoms, molecules, organisms, one folder per component.
  // A component is used by file name only: <ColorDot />, not <AtomsColorDotColorDot />.
  components: [{ path: '~/components', pathPrefix: false }],

  // siteUrl, canonicalUrl: see SITE_URL and CANONICAL_URL above.
  runtimeConfig: {
    public: {
      siteUrl: SITE_URL,
      canonicalUrl: CANONICAL_URL,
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
    // canonical and hreflang links come from here, so they point to the main build
    baseUrl: CANONICAL_URL,
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Denys Nyzhehorodtsev · Senior Frontend & Fullstack Engineer',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        {
          name: 'description',
          content:
            'Senior Frontend & Fullstack engineer from Ukraine, 15 years building interfaces. React, Next.js, Vue/Nuxt, Angular, Node.js. Founder of SVGForce. Open to remote roles.',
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
