# Changelog

Всі значимі зміни в цьому проєкті будуть документовані в цьому файлі.

## [1.0.0] - 2026-03-05

### ✨ Додано

#### Компоненти
- `HeroSection` - Головна секція з паралакс ефектами
- `ProjectCard` - Карточки проєктів з анімаціями
- `BackgroundParticles` - Анімовані частинки в фоні
- `ScrollToTop` - Кнопка прокрутки нагору
- `TypingText` - Ефект друкування тексту
- `StatsSection` - Секція зі статистикою
- `AnimatedSection` - Обгортка з анімаціями при скролі
- `ProjectCardSkeleton` - Skeleton loader для карток

#### Композаблі
- `useParallax` - Паралакс ефекти
- `useScrollAnimation` - Анімації при появі в viewport
- `useTypingEffect` - Ефект друкування
- `useRipple` - Ripple ефект для кнопок

#### Сторінки
- Головна сторінка з проєктами
- Сторінка "Про мене" з контактами

#### Функціонал
- Мультимовність (українська/англійська)
- Темна/світла тема
- Адаптивний дизайн
- SEO оптимізація
- Accessibility підтримка

### 🎨 Дизайн

- Сучасний градієнтний дизайн
- Плавні анімації та переходи
- Паралакс ефекти
- Анімації при ховері
- Gradient borders
- Floating елементи

### 📦 Залежності

- Nuxt 3.14.159
- Vue 3.2.47
- TypeScript
- SCSS
- GSAP
- @vueuse/motion
- @vueuse/core
- @nuxtjs/i18n

### 📚 Документація

- README.md - Основна документація
- COMPONENTS.md - Опис компонентів
- CUSTOMIZATION.md - Гід по кастомізації
- DEPLOYMENT.md - Інструкції з деплою

### 🔧 Налаштування

- ESLint конфігурація
- Vitest для тестування
- Husky pre-commit hooks
- TypeScript strict mode
- SCSS модулі

---

## Майбутні плани

### v1.1.0
- [ ] Додати блог секцію
- [ ] Інтеграція з CMS
- [ ] Форма контактів з валідацією
- [ ] Анімовані графіки навичок
- [ ] Testimonials секція

### v1.2.0
- [ ] PWA підтримка
- [ ] Offline режим
- [ ] Покращена SEO оптимізація
- [ ] Інтеграція з Google Analytics
- [ ] Sitemap генератор

### v2.0.0
- [ ] Admin панель
- [ ] Динамічне керування проєктами
- [ ] Інтеграція з GitHub API
- [ ] Blog з Markdown підтримкою
- [ ] Коментарі

---

## Формат

Цей CHANGELOG базується на [Keep a Changelog](https://keepachangelog.com/uk/1.0.0/),
і цей проєкт дотримується [Semantic Versioning](https://semver.org/lang/uk/).

### Типи змін

- `Added` - нові функції
- `Changed` - зміни в існуючому функціоналі
- `Deprecated` - функції, які скоро будуть видалені
- `Removed` - видалені функції
- `Fixed` - виправлення багів
- `Security` - виправлення вразливостей
