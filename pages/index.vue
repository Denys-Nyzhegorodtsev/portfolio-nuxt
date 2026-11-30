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

useSeoMeta({
  ogTitle: 'Denys Nyzhehorodtsev · Senior Frontend & Full Stack Engineer',
  ogDescription: () => c.value.svgforce.text,
  ogType: 'website',
});
</script>
