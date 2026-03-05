# Компоненти портфоліо

## 🎨 UI Компоненти

### HeroSection
Головна секція на домашній сторінці з паралакс ефектами.

**Особливості:**
- Анімований градієнтний текст
- Паралакс ефекти для декоративних елементів
- Плавні fade-in анімації
- Кнопки з hover ефектами
- Scroll indicator для навігації

**Використання:**
```vue
<HeroSection />
```

---

### ProjectCard
Карточка проєкту з анімаціями при ховері та скролі.

**Props:**
- `project: Project` - об'єкт проєкту з полями:
  - `id: string`
  - `title: string`
  - `description: string`
  - `image: string`
  - `tags: string[]`
  - `link?: string`

**Особливості:**
- Анімація появи при скролі
- Gradient border при ховері
- Плавні переходи зображення
- Overlay з тегами
- Кнопка з ripple ефектом

**Використання:**
```vue
<ProjectCard :project="projectData" />
```

---

### BackgroundParticles
Анімовані частинки в фоні для створення динамічного ефекту.

**Особливості:**
- 20 анімованих частинок
- Плавна анімація руху вгору
- Випадкова позиція та розмір
- Не заважає взаємодії з іншими елементами

**Використання:**
```vue
<BackgroundParticles />
```

---

### ScrollToTop
Кнопка для швидкого скролу нагору.

**Особливості:**
- З'являється після скролу на 300px
- Плавна fade анімація
- Bounce анімація іконки
- Smooth scroll до верху сторінки

**Використання:**
```vue
<ScrollToTop />
```

---

### TypingText
Компонент з ефектом друкування тексту.

**Props:**
- `texts: string[]` - масив текстів для циклічного відображення
- `speed?: number` - швидкість друкування (за замовчуванням 100ms)

**Особливості:**
- Анімація друкування та видалення
- Циклічна зміна текстів
- Блимаючий курсор

**Використання:**
```vue
<TypingText 
  :texts="['Full-stack Developer', 'Vue.js Expert', 'UI/UX Enthusiast']" 
  :speed="80"
/>
```

---

### StatsSection
Секція зі статистикою та анімованими числами.

**Props:**
- `stats: Stat[]` - масив статистики з полями:
  - `value: number`
  - `label: string`
  - `suffix?: string`

**Особливості:**
- Анімація чисел при появі в viewport
- Плавна easing функція
- Адаптивний grid layout

**Використання:**
```vue
<StatsSection 
  :stats="[
    { value: 50, label: 'Проєктів', suffix: '+' },
    { value: 5, label: 'Років досвіду' }
  ]"
/>
```

---

## 🔧 Композаблі

### useParallax
Створює паралакс ефект для елементу.

**Параметри:**
- `speed: number` - швидкість паралаксу (за замовчуванням 0.5)

**Повертає:**
- `offset: Ref<number>` - поточне зміщення
- `style: ComputedRef<object>` - стиль для застосування

**Використання:**
```ts
const parallax = useParallax(0.3);
// В template: :style="parallax.style"
```

---

### useScrollAnimation
Визначає, чи елемент видимий у viewport.

**Повертає:**
- `elementRef: Ref<HTMLElement | null>` - ref для елемента
- `isVisible: Ref<boolean>` - чи елемент видимий

**Використання:**
```ts
const { elementRef, isVisible } = useScrollAnimation();
// В template: ref="elementRef" :class="{ visible: isVisible }"
```

---

### useTypingEffect
Створює ефект друкування тексту.

**Параметри:**
- `texts: string[]` - масив текстів
- `speed: number` - швидкість друкування (за замовчуванням 100ms)

**Повертає:**
- `displayText: Ref<string>` - поточний текст

**Використання:**
```ts
const { displayText } = useTypingEffect(['Text 1', 'Text 2'], 80);
```

---

### useRipple
Створює ripple ефект при кліку.

**Повертає:**
- `ripples: Ref<Array>` - масив активних ripple
- `createRipple: (event: MouseEvent) => void` - функція створення ripple

**Використання:**
```ts
const { ripples, createRipple } = useRipple();
// В template: @click="createRipple"
```

---

## 🎯 Типи

```typescript
// Project
interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
}

// ContactInfo
interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
}

// Skill
interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'tools' | 'other';
  level?: number;
}
```

---

## 🎨 SCSS змінні

```scss
// Spacing
$spacing-xs: 8px;
$spacing-sm: 16px;
$spacing-md: 24px;
$spacing-lg: 32px;
$spacing-xl: 48px;

// Border Radius
$radius-sm: 8px;
$radius-md: 12px;
$radius-lg: 16px;
$radius-xl: 20px;

// Transitions
$transition-fast: 0.2s cubic-bezier(0.4, 0, 0.2, 1);
$transition-normal: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
$transition-slow: 0.5s cubic-bezier(0.4, 0, 0.2, 1);
```
