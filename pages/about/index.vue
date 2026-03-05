<template>
  <div :class="$style.page">
    <BackgroundParticles />
    <section :class="$style.hero">
      <div :class="$style.container">
        <div :class="$style.content">
          <div :class="$style.imageSection">
            <div :class="$style.imageWrapper">
              <div :class="$style.imageBg"/>
              <div :class="$style.avatar">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="100" cy="100" r="90" fill="var(--color-green)"/>
                  <text x="100" y="130" font-size="80" fill="white" text-anchor="middle" font-weight="bold">D</text>
                </svg>
              </div>
            </div>
          </div>
          
          <div :class="$style.textContent">
            <h1 :class="$style.title">{{ $t('about.title') }}</h1>
            <h2 :class="$style.subtitle">{{ $t('about.subtitle') }}</h2>
            <p :class="$style.description">{{ $t('about.description') }}</p>
            
            <div :class="$style.skills">
              <h3 :class="$style.skillsTitle">{{ $t('about.skills') }}</h3>
              <div :class="$style.skillsGrid">
                <div 
                  v-for="skill in skills" 
                  :key="skill"
                  :class="$style.skill"
                >
                  {{ skill }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <section :class="$style.contact">
      <div :class="$style.container">
        <h2 :class="$style.contactTitle">{{ $t('about.contact') }}</h2>
        
        <div :class="$style.contactGrid">
          <a 
            href="mailto:denys@example.com"
            :class="$style.contactCard"
          >
            <div :class="$style.contactIcon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path d="M3 8L10.89 13.26C11.2187 13.4793 11.6049 13.5963 12 13.5963C12.3951 13.5963 12.7813 13.4793 13.11 13.26L21 8M5 19H19C19.5304 19 20.0391 18.7893 20.4142 18.4142C20.7893 18.0391 21 17.5304 21 17V7C21 6.46957 20.7893 5.96086 20.4142 5.58579C20.0391 5.21071 19.5304 5 19 5H5C4.46957 5 3.96086 5.21071 3.58579 5.58579C3.21071 5.96086 3 6.46957 3 7V17C3 17.5304 3.21071 18.0391 3.58579 18.4142C3.96086 18.7893 4.46957 19 5 19Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div :class="$style.contactInfo">
              <h3 :class="$style.contactLabel">{{ $t('about.email') }}</h3>
              <p :class="$style.contactValue">denys@example.com</p>
            </div>
          </a>
          
          <a 
            href="tel:+380123456789"
            :class="$style.contactCard"
          >
            <div :class="$style.contactIcon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path d="M3 5C3 3.89543 3.89543 3 5 3H8.27924C8.70967 3 9.09181 3.27543 9.22792 3.68377L10.7257 8.17721C10.8831 8.64932 10.6694 9.16531 10.2243 9.38787L7.96701 10.5165C9.06925 12.9612 11.0388 14.9308 13.4835 16.033L14.6121 13.7757C14.8347 13.3306 15.3507 13.1169 15.8228 13.2743L20.3162 14.7721C20.7246 14.9082 21 15.2903 21 15.7208V19C21 20.1046 20.1046 21 19 21H18C9.71573 21 3 14.2843 3 6V5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div :class="$style.contactInfo">
              <h3 :class="$style.contactLabel">{{ $t('about.phone') }}</h3>
              <p :class="$style.contactValue">+380 123 456 789</p>
            </div>
          </a>
          
          <div :class="$style.contactCard">
            <div :class="$style.contactIcon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path d="M12 21C15.5 17.4 19 14.1764 19 10.2C19 6.22355 15.866 3 12 3C8.13401 3 5 6.22355 5 10.2C5 14.1764 8.5 17.4 12 21Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div :class="$style.contactInfo">
              <h3 :class="$style.contactLabel">{{ $t('about.location') }}</h3>
              <p :class="$style.contactValue">{{ $t('about.locationValue') }}</p>
            </div>
          </div>
          
          <a 
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            :class="$style.contactCard"
          >
            <div :class="$style.contactIcon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" fill="currentColor"/>
              </svg>
            </div>
            <div :class="$style.contactInfo">
              <h3 :class="$style.contactLabel">GitHub</h3>
              <p :class="$style.contactValue">github.com/yourusername</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script lang="ts" setup>
const skills = [
  'Vue.js',
  'Nuxt.js',
  'TypeScript',
  'JavaScript',
  'HTML5',
  'CSS3',
  'SCSS',
  'Node.js',
  'Express',
  'MongoDB',
  'PostgreSQL',
  'Git',
  'Docker',
  'REST API',
  'GraphQL',
  'Webpack',
  'Vite'
];
</script>

<style module lang="scss">
@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

.page {
  min-height: 100vh;
  background: var(--color-gray-default);
  position: relative;
  overflow-x: hidden;
}

.hero {
  padding: 120px 0 80px;
  background: linear-gradient(
    135deg,
    var(--color-gray-default) 0%,
    var(--color-gray-50) 100%
  );
  position: relative;
  z-index: 1;
}

.container {
  width: 100%;
  max-width: 1280px;
  padding: 0 40px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
}

.content {
  display: grid;
  grid-template-columns: 400px 1fr;
  gap: 80px;
  align-items: center;
}

.imageSection {
  display: flex;
  justify-content: center;
}

.imageWrapper {
  position: relative;
  width: 300px;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.imageBg {
  position: absolute;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    135deg,
    rgba(16, 185, 129, 0.2) 0%,
    rgba(5, 150, 105, 0.1) 100%
  );
  border-radius: 50%;
  animation: float 6s ease-in-out infinite;
}

.avatar {
  position: relative;
  width: 250px;
  height: 250px;
  border-radius: 50%;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  
  svg {
    width: 100%;
    height: 100%;
  }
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
  font-size: 48px;
  font-weight: 800;
  color: var(--color-white-default);
  margin: 0 0 16px 0;
  line-height: 1.2;
}

.subtitle {
  font-size: 24px;
  font-weight: 600;
  color: var(--color-gray-600);
  margin: 0 0 24px 0;
  line-height: 1.3;
}

.description {
  font-size: 16px;
  color: var(--color-gray-500);
  line-height: 1.8;
  margin: 0 0 40px 0;
}

.skills {
  margin-top: 40px;
}

.skillsTitle {
  font-size: 20px;
  font-weight: 700;
  color: var(--color-white-default);
  margin: 0 0 20px 0;
}

.skillsGrid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.skill {
  padding: 10px 20px;
  background: var(--color-gray-100);
  border: 2px solid var(--color-gray-200);
  border-radius: 12px;
  color: var(--color-gray-600);
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    background: var(--color-green);
    border-color: var(--color-green);
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
  }
}

.contact {
  padding: 80px 0 100px;
  background: var(--color-gray-default);
  position: relative;
  z-index: 1;
}

.contactTitle {
  font-size: 48px;
  font-weight: 800;
  color: var(--color-white-default);
  margin: 0 0 60px 0;
  text-align: center;
}

.contactGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

.contactCard {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px;
  background: var(--color-gray-50);
  border: 2px solid var(--color-gray-100);
  border-radius: 20px;
  transition: all 0.3s ease;
  text-decoration: none;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    border-color: var(--color-green);
    
    .contactIcon {
      background: var(--color-green);
      color: white;
    }
  }
}

.contactIcon {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-gray-100);
  border-radius: 16px;
  color: var(--color-green);
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.contactInfo {
  flex: 1;
}

.contactLabel {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-gray-500);
  margin: 0 0 8px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.contactValue {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-white-default);
  margin: 0;
  word-break: break-word;
}

@media (max-width: 968px) {
  .content {
    grid-template-columns: 1fr;
    gap: 60px;
  }
  
  .imageSection {
    order: -1;
  }
  
  .title {
    font-size: 36px;
  }
  
  .subtitle {
    font-size: 20px;
  }
}

@media (max-width: 640px) {
  .container {
    padding: 0 20px;
  }
  
  .contactTitle {
    font-size: 32px;
  }
  
  .contactGrid {
    grid-template-columns: 1fr;
  }
  
  .contactCard {
    padding: 24px;
  }
  
  .contactIcon {
    width: 56px;
    height: 56px;
  }
}
</style>
