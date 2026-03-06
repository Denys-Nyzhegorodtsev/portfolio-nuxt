<template>
  <section :class="$style.hero">
    <div :class="$style.container">
      <div :class="$style.content">
        <div :class="$style.textContent">
          <h1 :class="$style.title">
            {{ $t('home.title') }}
          </h1>
          <h2 :class="$style.subtitle">
            {{ $t('home.subtitle') }}
          </h2>
          <p :class="$style.description">
            {{ $t('home.description') }}
          </p>
          <div :class="$style.buttons">
            <button
              :class="[$style.button, $style.buttonPrimary]"
              @click="scrollToProjects"
            >
              {{ $t('home.viewWork') }}
            </button>
            <NuxtLink
              :to="localePath('/about')"
              :class="[$style.button, $style.buttonSecondary]"
            >
              {{ $t('home.contactMe') }}
            </NuxtLink>
          </div>
        </div>

        <div :class="$style.imageWrapper">
          <div :class="$style.imageBg" :style="parallax1.style.value" />
          <div :class="$style.floatingElements">
            <div
              :class="[$style.floatingElement, $style.element1]"
              :style="parallax2.style.value"
            />
            <div
              :class="[$style.floatingElement, $style.element2]"
              :style="parallax3.style.value"
            />
            <div
              :class="[$style.floatingElement, $style.element3]"
              :style="parallax1.style.value"
            />
          </div>
        </div>
      </div>
    </div>

    <div :class="$style.scrollIndicator" @click="scrollToProjects">
      <div :class="$style.mouse">
        <div :class="$style.wheel" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { useLocalePath } from '#i18n';

  const localePath = useLocalePath();
  const parallax1 = useParallax(0.3);
  const parallax2 = useParallax(0.5);
  const parallax3 = useParallax(0.2);

  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
</script>

<style module lang="scss">
  @keyframes float {
    0%,
    100% {
      transform: translateY(0) rotate(0deg);
    }
    50% {
      transform: translateY(-20px) rotate(5deg);
    }
  }

  @keyframes scroll {
    0% {
      opacity: 1;
      transform: translateY(0);
    }
    100% {
      opacity: 0;
      transform: translateY(10px);
    }
  }

  @keyframes gradient {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }

  @keyframes gradientText {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }

  .hero {
    min-height: calc(100vh - 68px);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    background: linear-gradient(
      135deg,
      var(--color-gray-default) 0%,
      var(--color-gray-50) 50%,
      var(--color-gray-100) 100%
    );
    background-size: 200% 200%;
    animation: gradient 15s ease infinite;
    padding: 100px 0 80px;
  }

  .container {
    width: 100%;
    max-width: 1280px;
    padding: 0 40px;
    margin: 0 auto;
  }

  .content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: center;
  }

  .textContent {
    animation: fadeInUp 1s ease-out;
  }

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .title {
    font-size: 64px;
    font-weight: 800;
    color: var(--color-white-default);
    margin: 0 0 16px 0;
    line-height: 1.2;
    background: linear-gradient(
      135deg,
      var(--color-white-default) 0%,
      var(--color-green) 50%,
      var(--color-white-default) 100%
    );
    background-size: 200% 200%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: gradientText 5s ease infinite;
  }

  .subtitle {
    font-size: 32px;
    font-weight: 600;
    color: var(--color-gray-600);
    margin: 0 0 24px 0;
    line-height: 1.3;
  }

  .description {
    font-size: 18px;
    color: var(--color-gray-500);
    line-height: 1.8;
    margin: 0 0 40px 0;
    max-width: 500px;
  }

  .buttons {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
  }

  .button {
    padding: 16px 32px;
    border-radius: 12px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    border: none;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;

    &:hover {
      transform: translateY(-2px);
    }
  }

  .buttonPrimary {
    background: linear-gradient(135deg, var(--color-green) 0%, #059669 100%);
    color: white;
    box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);

    &:hover {
      box-shadow: 0 15px 35px rgba(16, 185, 129, 0.4);
    }
  }

  .buttonSecondary {
    background: transparent;
    color: var(--color-white-default);
    border: 2px solid var(--color-gray-300);

    &:hover {
      background: var(--color-gray-100);
      border-color: var(--color-gray-400);
    }
  }

  .imageWrapper {
    position: relative;
    height: 500px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .imageBg {
    width: 400px;
    height: 400px;
    background: linear-gradient(
      135deg,
      rgba(16, 185, 129, 0.2) 0%,
      rgba(5, 150, 105, 0.1) 100%
    );
    border-radius: 50%;
    position: absolute;
    animation: float 6s ease-in-out infinite;
  }

  .floatingElements {
    position: absolute;
    width: 100%;
    height: 100%;
  }

  .floatingElement {
    position: absolute;
    border-radius: 20px;
    background: linear-gradient(
      135deg,
      rgba(16, 185, 129, 0.3) 0%,
      rgba(5, 150, 105, 0.2) 100%
    );
    backdrop-filter: blur(10px);
  }

  .element1 {
    width: 120px;
    height: 120px;
    top: 10%;
    left: 10%;
    animation: float 8s ease-in-out infinite;
  }

  .element2 {
    width: 80px;
    height: 80px;
    top: 60%;
    right: 15%;
    animation: float 6s ease-in-out infinite 1s;
  }

  .element3 {
    width: 100px;
    height: 100px;
    bottom: 15%;
    left: 20%;
    animation: float 7s ease-in-out infinite 2s;
  }

  .scrollIndicator {
    position: absolute;
    bottom: 40px;
    left: 50%;
    transform: translateX(-50%);
    cursor: pointer;
  }

  .mouse {
    width: 24px;
    height: 40px;
    border: 2px solid var(--color-gray-400);
    border-radius: 20px;
    position: relative;

    &:hover {
      border-color: var(--color-green);
    }
  }

  .wheel {
    width: 3px;
    height: 8px;
    background: var(--color-gray-400);
    border-radius: 2px;
    position: absolute;
    top: 8px;
    left: 50%;
    transform: translateX(-50%);
    animation: scroll 2s ease-in-out infinite;

    .mouse:hover & {
      background: var(--color-green);
    }
  }

  @media (max-width: 968px) {
    .content {
      grid-template-columns: 1fr;
      gap: 60px;
    }

    .imageWrapper {
      height: 400px;
    }

    .title {
      font-size: 48px;
    }

    .subtitle {
      font-size: 24px;
    }

    .description {
      font-size: 16px;
    }
  }

  @media (max-width: 640px) {
    .container {
      padding: 0 20px;
    }

    .title {
      font-size: 36px;
    }

    .subtitle {
      font-size: 20px;
    }

    .buttons {
      flex-direction: column;

      .button {
        width: 100%;
      }
    }

    .imageWrapper {
      height: 300px;
    }

    .imageBg {
      width: 300px;
      height: 300px;
    }
  }
</style>
