# 🚀 Швидкий старт

## За 5 хвилин до запуску вашого портфоліо!

### Крок 1: Встановлення (1 хвилина)

```bash
# Встановіть залежності
npm install
```

### Крок 2: Запуск (30 секунд)

```bash
# Запустіть dev сервер
npm run dev
```

Відкрийте http://localhost:3000 у браузері! 🎉

### Крок 3: Персоналізація (3 хвилини)

#### 3.1 Змініть особисту інформацію

**Файл:** `pages/about/index.vue`

Знайдіть та змініть:
```vue
<a href="mailto:denys@example.com">  <!-- ➡️ Ваш email -->
<a href="tel:+380123456789">         <!-- ➡️ Ваш телефон -->
<a href="https://github.com/username"> <!-- ➡️ Ваш GitHub -->
```

Оновіть навички:
```typescript
const skills = [
  'Vue.js',      // ➡️ Ваші навички
  'Nuxt.js',
  // додайте більше...
];
```

#### 3.2 Оновіть переклади

**Файли:** `locales/ua.json` та `locales/en.json`

```json
{
  "home": {
    "title": "Привіт, я Денис",  // ➡️ Ваше ім'я
    "subtitle": "Full-stack розробник", // ➡️ Ваша посада
  }
}
```

#### 3.3 Додайте свої проєкти

**Файл:** `pages/index.vue`

Замініть існуючі проєкти на свої:
```typescript
const projects = computed(() => [
  {
    id: 'my-project',
    title: t('projects.my-project.title'),
    description: t('projects.my-project.description'),
    image: '/images/my-project.svg',
    tags: ['Vue.js', 'TypeScript'],
    link: 'https://my-project.com'
  }
]);
```

Додайте переклади в `locales/ua.json`:
```json
{
  "projects": {
    "my-project": {
      "title": "Назва проєкту",
      "description": "Опис проєкту",
      "tags": ["Vue.js", "TypeScript"]
    }
  }
}
```

### Крок 4: Деплой (30 секунд)

#### Netlify (найпростіше)

```bash
# Збудуйте проєкт
npm run generate

# Встановіть Netlify CLI
npm install -g netlify-cli

# Деплойте
netlify deploy --prod --dir=.output/public
```

**АБО** підключіть GitHub репозиторій до Netlify для автоматичного деплою!

---

## ✅ Готово!

Ваше портфоліо готове! Тепер ви можете:

1. 🎨 Налаштувати кольори в `assets/scss/theme.scss`
2. 📸 Додати власні зображення проєктів в `public/images/`
3. 📝 Дописати більше інформації про себе
4. 🌐 Налаштувати custom domain

---

## 🆘 Потрібна допомога?

- 📖 Читайте [README.md](./README.md) для детальної інформації
- 🎨 [CUSTOMIZATION.md](./CUSTOMIZATION.md) для кастомізації
- 🚀 [DEPLOYMENT.md](./DEPLOYMENT.md) для деплою
- 🧩 [COMPONENTS.md](./COMPONENTS.md) для опису компонентів

---

## 💡 Корисні команди

```bash
npm run dev       # Запуск dev сервера
npm run build     # Збірка для production
npm run generate  # Генерація статичного сайту
npm run lint      # Перевірка коду
npm run test      # Запуск тестів
```

---

## 🎯 Чеклист перед деплоєм

- [ ] Змінено email на свій
- [ ] Змінено телефон на свій
- [ ] Додано GitHub/соцмережі
- [ ] Оновлено навички
- [ ] Додано свої проєкти
- [ ] Перевірено на мобільному
- [ ] Перевірено темну тему
- [ ] Перевірено обидві мови
- [ ] Додано favicon (опціонально)
- [ ] Оптимізовано зображення

---

**Успіхів! 🚀 Ваше портфоліо виглядатиме приголомшливо!**

---

## 📞 Контакти проєкту

Є питання? Створіть Issue на GitHub або напишіть email.

---

Made with ❤️ using Vue.js and Nuxt 3
