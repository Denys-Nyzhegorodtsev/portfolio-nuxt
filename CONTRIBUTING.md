# Гід по внеску в проєкт

Дякуємо за інтерес до покращення цього проєкту! 🎉

## 🚀 Швидкий старт

1. **Fork репозиторій**

2. **Клонуйте ваш fork:**
```bash
git clone https://github.com/ваш-username/portfolio-nuxt.git
cd portfolio-nuxt
```

3. **Встановіть залежності:**
```bash
npm install
```

4. **Створіть нову гілку:**
```bash
git checkout -b feature/amazing-feature
```

5. **Запустіть dev сервер:**
```bash
npm run dev
```

## 📋 Процес розробки

### 1. Перед початком роботи

- Перевірте [Issues](../../issues) - можливо хтось вже працює над цим
- Створіть Issue, якщо його немає
- Отримайте підтвердження перед початком великих змін

### 2. Розробка

#### Стандарти коду

**TypeScript:**
```typescript
// ✅ Добре
interface User {
  id: string;
  name: string;
}

const getUser = (id: string): User => {
  // ...
};

// ❌ Погано
const getUser = (id: any): any => {
  // ...
};
```

**Vue композиція:**
```vue
<script setup lang="ts">
// ✅ Добре - використовуйте Composition API
import { ref, computed } from 'vue';

const count = ref(0);
const doubleCount = computed(() => count.value * 2);

// ❌ Погано - не використовуйте Options API в нових компонентах
export default {
  data() {
    return { count: 0 }
  }
}
</script>
```

**CSS/SCSS:**
```scss
// ✅ Добре - використовуйте CSS змінні
.button {
  background: var(--color-green);
  padding: $spacing-md;
  border-radius: $radius-md;
  transition: $transition-normal;
}

// ❌ Погано - хардкод значень
.button {
  background: #10b981;
  padding: 24px;
  border-radius: 12px;
  transition: 0.3s;
}
```

#### Структура компонентів

```
components/
  ComponentName/
    index.vue              # Основний файл
    ComponentName.test.ts  # Тести (опціонально)
    types.ts              # TypeScript типи (якщо потрібні)
```

### 3. Тестування

```bash
# Запустити тести
npm run test

# Тести з coverage
npm run test:cov

# Оновити snapshots
npm run test:upd
```

### 4. Lint

```bash
# Перевірка
npm run lint

# Автоматичне виправлення
npm run lint -- --fix
```

### 5. Commit

Використовуйте [Conventional Commits](https://www.conventionalcommits.org/):

```bash
# Формат
<type>(<scope>): <subject>

# Приклади
feat(ProjectCard): add ripple effect
fix(HeroSection): resolve parallax lag on mobile
docs(README): update installation steps
style(theme): improve color contrast
refactor(useParallax): optimize performance
test(ProjectCard): add hover animation tests
```

**Types:**
- `feat` - нова функція
- `fix` - виправлення бага
- `docs` - документація
- `style` - форматування, пробіли
- `refactor` - рефакторинг коду
- `test` - тести
- `chore` - оновлення залежностей, конфігурації

### 6. Pull Request

1. **Push змін:**
```bash
git push origin feature/amazing-feature
```

2. **Створіть PR з описом:**

```markdown
## Що змінено
- Додано компонент ContactForm
- Покращено accessibility

## Чому
Потрібна форма для зворотного зв'язку

## Як тестувати
1. Перейти на /contact
2. Заповнити форму
3. Перевірити валідацію

## Screenshots
(додайте скріншоти якщо є візуальні зміни)

## Чекліст
- [x] Код відповідає стандартам
- [x] Додані/оновлені тести
- [x] Документація оновлена
- [x] Lint перевірка пройдена
```

## 🎨 Дизайн гайдлайни

### Кольори

Використовуйте CSS змінні з `theme.scss`:
- `var(--color-green)` - акцентний колір
- `var(--color-gray-default)` - фон
- `var(--color-white-default)` - текст

### Spacing

Використовуйте SCSS змінні:
- `$spacing-xs` до `$spacing-3xl`

### Анімації

```scss
// Використовуйте готові easing функції
transition: all $transition-normal;

// Для складних анімацій
transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
```

### Accessibility

- Додавайте `alt` до зображень
- Використовуйте семантичні HTML теги
- Додавайте ARIA labels де потрібно
- Забезпечте keyboard navigation

```vue
<!-- ✅ Добре -->
<button 
  aria-label="Close dialog"
  @click="close"
>
  <Icon name="close" />
</button>

<!-- ❌ Погано -->
<div @click="close">
  <Icon name="close" />
</div>
```

## 📚 Документація

При додаванні нових компонентів, оновіть:
- `COMPONENTS.md` - опис компонента
- `CUSTOMIZATION.md` - якщо є налаштування
- `README.md` - якщо змінює основний функціонал

## 🐛 Баг репорти

Використовуйте Issue template:

```markdown
## Опис бага
Коротко опишіть проблему

## Як відтворити
1. Перейти на '...'
2. Клікнути на '...'
3. Скролити до '...'
4. Побачити помилку

## Очікувана поведінка
Що має статися

## Фактична поведінка
Що насправді відбувається

## Screenshots
Додайте скріншоти

## Середовище
- OS: [e.g. macOS 13.0]
- Browser: [e.g. Chrome 118]
- Node: [e.g. 20.19.4]
```

## ✨ Feature запити

```markdown
## Опис функції
Що ви хочете додати?

## Навіщо це потрібно
Яка проблема буде вирішена?

## Запропоноване рішення
Як це має працювати?

## Альтернативи
Чи розглядали інші варіанти?
```

## 📝 Code Review

Ми переглядаємо всі PR та надаємо фідбек протягом 48 годин.

**Що ми перевіряємо:**
- [ ] Код відповідає стандартам
- [ ] Тести проходять
- [ ] Документація оновлена
- [ ] Немає конфліктів
- [ ] Commits чисті та логічні
- [ ] Accessibility

## 🙏 Дякую!

Ваш внесок робить цей проєкт кращим! 

## 📞 Питання?

- Створіть Issue
- Email: your-email@example.com
- Telegram: @yourusername

---

**Happy Coding! 🚀**
