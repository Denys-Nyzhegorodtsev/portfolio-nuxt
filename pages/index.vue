<template>
  <div :class="$style.page">
    <BackgroundParticles />
    <HeroSection />
    
    <section id="projects" :class="$style.projects">
      <div
        :class="$style.projectsParallaxBg"
        :style="projectsParallax.style.value"
      />
      <div :class="$style.container">
        <div :class="$style.header">
          <h2 :class="$style.sectionTitle">{{ $t('home.myProjects') }}</h2>
          <p :class="$style.sectionSubtitle">{{ $t('home.projectsSubtitle') }}</p>
        </div>
        
        <ClientOnly>
          <div :class="$style.grid">
            <ProjectCard
              v-for="project in projects"
              :key="project.id"
              :project="project"
            />
          </div>
        </ClientOnly>
      </div>
    </section>
    
    <section :class="$style.cta">
      <div :class="$style.container">
        <div :class="$style.ctaContent">
          <h2 :class="$style.ctaTitle">{{ $t('about.getInTouch') }}</h2>
          <p :class="$style.ctaDescription">
            {{ $t('home.description') }}
          </p>
          <NuxtLink 
            :to="localePath('/about')"
            :class="$style.ctaButton"
          >
            {{ $t('home.contactMe') }}
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script lang="ts" setup>
import { useLocalePath } from '#i18n';
import { useI18n } from 'vue-i18n';

const localePath = useLocalePath();
const { t } = useI18n();
const projectsParallax = useParallax(0.08);

const projects = computed(() => [
  {
    id: 'rozetka',
    title: t('projects.rozetka.title'),
    description: t('projects.rozetka.description'),
    work: t('projects.rozetka.work'),
    image: '/images/rozetka.svg',
    preview: '/images/previews/rozetka.gif',
    link: 'https://rozetka.com.ua'
  },
  {
    id: 'privatbank',
    title: t('projects.privatbank.title'),
    description: t('projects.privatbank.description'),
    work: t('projects.privatbank.work'),
    image: '/images/privatbank.svg',
    preview: '/images/previews/privatbank.gif',
    link: 'https://privatbank.ua'
  },
  {
    id: 'priceua',
    title: t('projects.priceua.title'),
    description: t('projects.priceua.description'),
    work: t('projects.priceua.work'),
    image: '/images/priceua.svg',
    preview: '/images/previews/priceua.gif',
    link: 'https://price.ua'
  },
  {
    id: 'playex',
    title: t('projects.playex.title'),
    description: t('projects.playex.description'),
    work: t('projects.playex.work'),
    image: '/images/playex.svg',
    preview: '/images/previews/playex.gif',
    link: 'https://rz-playex.com'
  },
  {
    id: 'svgforce',
    title: t('projects.svgforce.title'),
    description: t('projects.svgforce.description'),
    work: t('projects.svgforce.work'),
    image: '/images/svgforce.svg',
    preview: '/images/previews/svgforce.gif',
    link: 'https://svgforce.dev'
  }
]);
</script>

<style module lang="scss">
.page {
  background: var(--color-gray-default);
  position: relative;
  overflow-x: hidden;
}

.projects {
  padding: 100px 0;
  background: var(--color-gray-default);
  position: relative;
  z-index: 1;
  overflow: hidden;
}

.projectsParallaxBg {
  position: absolute;
  top: -120px;
  right: 0;
  bottom: -120px;
  left: 0;
  background-image: url('/images/background-1.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  opacity: 0.2;
  pointer-events: none;
  z-index: 0;
}

.container {
  width: 100%;
  max-width: 1280px;
  padding: 0 40px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.header {
  text-align: center;
  margin-bottom: 60px;
}

.sectionTitle {
  font-size: 48px;
  font-weight: 800;
  color: var(--color-white-default);
  margin: 0 0 16px 0;
  line-height: 1.2;
}

.sectionSubtitle {
  font-size: 20px;
  color: var(--color-gray-500);
  margin: 0;
  line-height: 1.6;
}

.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  max-width: 900px;
  margin: 0 auto;
}

.cta {
  padding: 100px 0;
  background: linear-gradient(
    135deg,
    var(--color-gray-50) 0%,
    var(--color-gray-100) 100%
  );
}

.ctaContent {
  text-align: center;
  max-width: 700px;
  margin: 0 auto;
}

.ctaTitle {
  font-size: 48px;
  font-weight: 800;
  color: var(--color-white-default);
  margin: 0 0 24px 0;
  line-height: 1.2;
}

.ctaDescription {
  font-size: 18px;
  color: var(--color-gray-500);
  line-height: 1.8;
  margin: 0 0 40px 0;
}

.ctaButton {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 16px 48px;
  background: linear-gradient(
    135deg,
    var(--color-green) 0%,
    #059669 100%
  );
  color: white;
  border-radius: 12px;
  font-size: 18px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 35px rgba(16, 185, 129, 0.4);
  }
}

@media (max-width: 768px) {
  .container {
    padding: 0 20px;
  }
  
  .sectionTitle {
    font-size: 36px;
  }
  
  .sectionSubtitle {
    font-size: 16px;
  }
  
  .grid {
    gap: 32px;
  }
  
  .ctaTitle {
    font-size: 32px;
  }
  
  .ctaDescription {
    font-size: 16px;
  }
}
</style>
