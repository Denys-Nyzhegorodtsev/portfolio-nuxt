# Гід по кастомізації

## 🎨 Зміна кольорів

### Основна колірна палітра

Відредагуйте файл `assets/scss/theme.scss`:

```scss
:root {
  --color-green: #10b981; // Акцентний колір
  --color-gray-default: #ffffff; // Фон
  --color-white-default: #000; // Основний текст
}

.dark {
  --color-green: #10b981; // Акцентний колір (темна тема)
  --color-gray-default: #030712; // Фон (темна тема)
  --color-white-default: #fff; // Основний текст (темна тема)
}
```

### Градієнти

Для зміни градієнтів в компонентах:

**Градієнт кнопок:**
```scss
background: linear-gradient(
  135deg,
  #ваш-колір-1 0%,
  #ваш-колір-2 100%
);
```

**Градієнт тексту (Hero):**
```scss
background: linear-gradient(
  135deg,
  var(--color-white-default) 0%,
  #ваш-акцентний-колір 50%,
  var(--color-white-default) 100%
);
```

---

## 📝 Зміна контенту

### Особиста інформація

**Файл:** `pages/about/index.vue`

Змініть:
```vue
<script>
const skills = [
  'Ваші', 
  'Навички', 
  'Тут'
];
</script>
```

**Контакти в template:**
```vue
<a href="mailto:ваш@email.com">
<a href="tel:+380123456789">
<a href="https://github.com/ваш-username">
```

### Проєкти

**Файл:** `pages/index.vue`

Оновіть масив `projects`:
```typescript
const projects = computed(() => [
  {
    id: 'унікальний-id',
    title: t('projects.id.title'),
    description: t('projects.id.description'),
    image: '/images/your-project.svg',
    tags: ['Vue.js', 'TypeScript'],
    link: 'https://your-project.com'
  }
]);
```

### Переклади

**Файли:** 
- `locales/ua.json`
- `locales/en.json`

Структура перекладів:
```json
{
  "home": {
    "title": "Ваш заголовок",
    "subtitle": "Ваш підзаголовок"
  },
  "projects": {
    "project-id": {
      "title": "Назва проєкту",
      "description": "Опис",
      "tags": ["Tag1", "Tag2"]
    }
  }
}
```

---

## 🖼️ Зображення проєктів

### Формати

Підтримуються формати:
- SVG (рекомендовано для плейсхолдерів)
- PNG
- JPG
- WebP

### Розміри

Рекомендовані розміри: **800x500px**

### Додавання зображення

1. Помістіть файл в `public/images/`
2. Оновіть шлях в масиві `projects`:
```typescript
image: '/images/your-image.svg'
```

### Створення SVG плейсхолдера

Приклад SVG з градієнтом:
```svg
<svg width="800" height="500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#колір1;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#колір2;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="url(#grad)"/>
  <text x="400" y="250" font-size="80" fill="white" text-anchor="middle">
    Назва проєкту
  </text>
</svg>
```

---

## 🎭 Анімації

### Швидкість анімацій

**Файл:** `assets/scss/variables.scss`

```scss
$transition-fast: 0.2s;    // Швидкі взаємодії
$transition-normal: 0.3s;  // Стандартні переходи
$transition-slow: 0.5s;    // Повільні анімації
```

### Паралакс швидкість

**Файл:** `components/HeroSection/index.vue`

```typescript
const parallax1 = useParallax(0.3); // Повільний
const parallax2 = useParallax(0.5); // Середній
const parallax3 = useParallax(0.2); // Дуже повільний
```

Менше значення = повільніший рух

### Вимкнення анімацій

Для вимкнення всіх анімацій додайте в `assets/scss/main.scss`:

```scss
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 📱 Адаптивність

### Breakpoints

**Файл:** `assets/scss/variables.scss`

```scss
$breakpoint-sm: 640px;   // Мобільні
$breakpoint-md: 768px;   // Планшети
$breakpoint-lg: 1024px;  // Ноутбуки
$breakpoint-xl: 1280px;  // Десктопи
```

### Медіа-запити в компонентах

```scss
@media (max-width: 768px) {
  .element {
    // Стилі для мобільних
  }
}
```

---

## 🌐 Мови

### Додавання нової мови

1. Створіть файл `locales/код-мови.json`
2. Оновіть `nuxt.config.ts`:

```typescript
i18n: {
  locales: [
    { code: 'en', language: 'en-US', file: 'en.json' },
    { code: 'ua', language: 'uk-UA', file: 'ua.json' },
    { code: 'новий-код', language: 'код-ISO', file: 'новий-файл.json' }
  ]
}
```

### Зміна мови за замовчуванням

**Файл:** `nuxt.config.ts`

```typescript
i18n: {
  defaultLocale: 'ua', // Змініть на бажану мову
}
```

---

## 🎯 Додаткові секції

### Додавання нової секції на головній

**Файл:** `pages/index.vue`

```vue
<template>
  <div :class="$style.page">
    <!-- Існуючі секції -->
    
    <!-- Ваша нова секція -->
    <section :class="$style.newSection">
      <div :class="$style.container">
        <h2>Заголовок секції</h2>
        <!-- Контент -->
      </div>
    </section>
  </div>
</template>

<style module lang="scss">
.newSection {
  padding: 100px 0;
  background: var(--color-gray-50);
  position: relative;
  z-index: 1;
}
</style>
```

### Створення нової сторінки

1. Створіть `pages/назва-сторінки/index.vue`
2. Додайте в меню (`components/Menu/menu.json`):

```json
{
  "menu": [
    {
      "title": "Назва",
      "url": "/назва-сторінки"
    }
  ]
}
```

---

## 🔧 Налаштування компонентів

### Header

**Sticky behavior:**
```scss
// Header.module.scss
.header {
  position: sticky; // або fixed
  top: 0;
}
```

**Зміна висоти:**
```scss
.header {
  height: 68px; // Ваша висота
}
```

### Footer

**Файл:** `components/Footer/index.vue`

Відредагуйте:
- Соціальні мережі: `socials.json`
- Посилання: `variants.json`

---

## 💡 Поради

### Продуктивність

1. Оптимізуйте зображення перед додаванням
2. Використовуйте SVG для іконок
3. Lazy loading для зображень:
```vue
<img loading="lazy" :src="image" />
```

### Доступність

1. Додавайте `alt` атрибути до зображень
2. Використовуйте семантичні HTML теги
3. Забезпечте контрастність кольорів

### SEO

1. Оновіть `nuxt.config.ts`:
```typescript
app: {
  head: {
    title: 'Ваша назва',
    meta: [
      { name: 'description', content: 'Ваш опис' }
    ]
  }
}
```

---

Для більш детальної інформації про компоненти, дивіться [COMPONENTS.md](./COMPONENTS.md)
