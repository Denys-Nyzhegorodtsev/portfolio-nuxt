<template>
  <div>
    <HeroSection />
    <TechMarquee :items="c.tech" label="Technologies" />
    <SvgForceSection />
    <WorkSection />
    <RealtimeSection />
    <SkillsSection />
    <ContactSection />
  </div>
</template>

<script setup lang="ts">
const c = useContent();
const head = useLocaleHead();

useHead(() => ({
  htmlAttrs: { lang: head.value.htmlAttrs?.lang },
  link: head.value.link,
  meta: head.value.meta,
}));

// Link previews need absolute URLs. The cards come from scripts/og/render.sh.
// Nuxt also reads NUXT_PUBLIC_SITE_URL as is, so a trailing slash is dropped here too.
// og:url names the main build, the same address as the canonical link (nuxt.config.ts).
const { siteUrl: rawSiteUrl, canonicalUrl: rawCanonicalUrl } = useRuntimeConfig().public;
const siteUrl = rawSiteUrl.replace(/\/$/, '');
const canonicalUrl = rawCanonicalUrl.replace(/\/$/, '');
const { locale } = useI18n();
const route = useRoute();

const title = () => c.value.seo.title;
const description = () => c.value.seo.description;
const image = () => `${siteUrl}/og/og-${locale.value === 'ua' ? 'ua' : 'en'}.jpg`;
const imageAlt = () => c.value.seo.imageAlt;

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogSiteName: 'Denys Nyzhehorodtsev',
  ogUrl: () => canonicalUrl + (route.path.replace(/\/+$/, '') || '/'),
  ogImage: image,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/jpeg',
  ogImageAlt: imageAlt,
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: image,
  twitterImageAlt: imageAlt,
});
</script>
