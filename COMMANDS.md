# Швидкі команди

## 🚀 Розробка

```bash
# Запуск dev сервера
npm run dev

# Запуск dev сервера з очищенням кешу
npm run clearCache

# Збірка для production
npm run build

# Перегляд production збірки
npm run preview

# Генерація статичного сайту
npm run generate
```

## 🧪 Тестування

```bash
# Запуск всіх тестів
npm run test

# Тести з coverage
npm run test:cov

# Оновлення snapshots
npm run test:upd

# Watch mode
npm run test -- --watch
```

## 🔍 Лінтинг

```bash
# Перевірка коду
npm run lint

# Автоматичне виправлення
npm run lint -- --fix
```

## 📦 Встановлення

```bash
# Встановлення залежностей
npm install

# Очищення та перевстановлення
rm -rf node_modules package-lock.json
npm install

# Оновлення залежностей
npm update
```

## 🔧 Корисні команди

```bash
# Перевірка версій
node -v    # має бути 20.19.4
npm -v     # має бути 10.8.2

# Очищення .nuxt та .output
rm -rf .nuxt .output

# Очищення всього кешу
rm -rf node_modules .nuxt .output coverage
npm install

# Перевірка розміру бандлу
npm run build
du -sh .output

# Аналіз бандлу
npx nuxi analyze
```

## 🌐 i18n

```bash
# Додати нову мову
# 1. Створіть locales/код-мови.json
# 2. Оновіть nuxt.config.ts

# Перевірка перекладів
grep -r "TODO" locales/
```

## 🎨 Стилі

```bash
# Компіляція SCSS (автоматично в dev режимі)
npm run dev

# Перевірка SCSS синтаксису
npx stylelint "**/*.{scss,vue}"
```

## 📊 Аналіз продуктивності

```bash
# Lighthouse CI
npm install -g @lhci/cli
lhci autorun --upload.target=temporary-public-storage

# Bundle analyzer
npm run build
npx nuxi analyze
```

## 🐳 Docker

```bash
# Збірка образу
docker build -t portfolio .

# Запуск контейнера
docker run -p 3000:3000 portfolio

# Docker Compose
docker-compose up -d
docker-compose down
```

## 🚀 Деплой

```bash
# Netlify
netlify deploy --prod --dir=.output/public

# Vercel
vercel --prod

# GitHub Pages
npm run generate
gh-pages -d .output/public
```

## 🔄 Git

```bash
# Створення нової feature гілки
git checkout -b feature/feature-name

# Commit зі звичайним повідомленням
git add .
git commit -m "feat: add new feature"

# Push гілки
git push origin feature/feature-name

# Оновлення з main
git checkout main
git pull origin main
git checkout feature/feature-name
git merge main

# Squash commits перед PR
git rebase -i HEAD~3
```

## 🔧 Troubleshooting

```bash
# Проблеми з портом
lsof -ti:3000 | xargs kill -9

# Проблеми з node_modules
rm -rf node_modules package-lock.json
npm cache clean --force
npm install

# Проблеми з Nuxt cache
rm -rf .nuxt .output
npm run dev

# Оновлення браузерів list
npx update-browserslist-db@latest
```

## 📝 Генерація файлів

```bash
# Створити новий компонент
mkdir components/ComponentName
touch components/ComponentName/index.vue

# Створити нову сторінку
mkdir pages/page-name
touch pages/page-name/index.vue

# Створити композабл
touch composables/useFeatureName.ts
```

## 🎯 Корисні скрипти

```bash
# Підрахунок рядків коду
find . -name '*.vue' -o -name '*.ts' -o -name '*.scss' | xargs wc -l

# Пошук TODO в коді
grep -r "TODO" --include="*.vue" --include="*.ts" .

# Пошук console.log
grep -r "console.log" --include="*.vue" --include="*.ts" .

# Оптимізація зображень
find public/images -name "*.{jpg,png}" -exec imagemin {} \;
```

## 📚 Документація

```bash
# Генерація TypeDoc
npx typedoc --out docs src

# Перегляд документації локально
cd docs && python -m http.server 8000
```

## 🔐 Безпека

```bash
# Аудит безпеки
npm audit

# Виправлення вразливостей
npm audit fix

# Перевірка на застарілі пакети
npm outdated
```

---

**Tip:** Додайте ці команди як npm scripts в package.json для швидшого доступу!

```json
{
  "scripts": {
    "clean": "rm -rf node_modules .nuxt .output",
    "fresh": "npm run clean && npm install",
    "analyze": "nuxi analyze"
  }
}
```
