# Інструкція по розгортанню

## 📦 Варіанти розгортання

### 1. Netlify (Рекомендовано)

#### Автоматичне розгортання з GitHub

1. Створіть репозиторій на GitHub
2. Пушніть код:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/repo.git
git push -u origin main
```

3. Зайдіть на [Netlify](https://netlify.com)
4. Клікніть "Add new site" → "Import an existing project"
5. Оберіть ваш GitHub репозиторій
6. Налаштування збірки:
   - Build command: `npm run generate`
   - Publish directory: `.output/public`
7. Клікніть "Deploy"

#### Ручне розгортання

```bash
# Збірка проєкту
npm run generate

# Встановіть Netlify CLI
npm install -g netlify-cli

# Деплой
netlify deploy --prod --dir=.output/public
```

---

### 2. Vercel

#### З GitHub

1. Зайдіть на [Vercel](https://vercel.com)
2. Клікніть "Add New Project"
3. Імпортуйте репозиторій з GitHub
4. Vercel автоматично визначить налаштування Nuxt
5. Клікніть "Deploy"

#### CLI

```bash
# Встановіть Vercel CLI
npm install -g vercel

# Деплой
vercel
```

---

### 3. GitHub Pages

```bash
# Додайте в nuxt.config.ts
export default defineNuxtConfig({
  app: {
    baseURL: '/repository-name/',
  },
  target: 'static'
})

# Збірка
npm run generate

# Додайте .nojekyll файл
touch .output/public/.nojekyll

# Деплой
npm install -g gh-pages
gh-pages -d .output/public
```

---

### 4. DigitalOcean App Platform

1. Створіть новий App на DigitalOcean
2. Підключіть GitHub репозиторій
3. Налаштування:
   - Build Command: `npm run build`
   - Run Command: `node .output/server/index.mjs`
   - Environment Variables: `NODE_VERSION=20.19.4`

---

### 5. Docker

**Dockerfile:**
```dockerfile
FROM node:20.19.4-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

EXPOSE 3000

ENV HOST=0.0.0.0

CMD ["node", ".output/server/index.mjs"]
```

**docker-compose.yml:**
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

**Команди:**
```bash
# Збірка
docker-compose build

# Запуск
docker-compose up -d
```

---

### 6. Cloudflare Pages

1. Зайдіть на [Cloudflare Pages](https://pages.cloudflare.com)
2. "Create a project" → GitHub
3. Налаштування:
   - Build command: `npm run generate`
   - Build output directory: `.output/public`
   - Node version: `20.19.4`

---

## 🔧 Налаштування перед деплоєм

### Environment Variables

Створіть `.env` файл (не додавайте в git):

```env
# Base URL (для production)
BASE_URL=https://your-domain.com

# Analytics (опціонально)
GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
```

### nuxt.config.ts

Оновіть для production:

```typescript
export default defineNuxtConfig({
  // Встановіть базовий URL
  app: {
    baseURL: process.env.BASE_URL || '/',
    head: {
      title: 'Ваше ім\'я - Portfolio',
      meta: [
        { name: 'description', content: 'Full-stack розробник портфоліо' },
        { property: 'og:title', content: 'Ваше ім\'я - Portfolio' },
        { property: 'og:description', content: 'Full-stack розробник' },
        { property: 'og:image', content: '/og-image.jpg' }
      ]
    }
  },
  
  // Compression
  nitro: {
    compressPublicAssets: true,
  }
})
```

### Оптимізація зображень

```bash
# Встановіть imagemin
npm install -g imagemin-cli

# Оптимізуйте зображення
imagemin public/images/* --out-dir=public/images
```

---

## 🚀 Чеклист перед деплоєм

- [ ] Видаліть `console.log()` з коду
- [ ] Оптимізуйте зображення
- [ ] Перевірте всі посилання
- [ ] Оновіть контактну інформацію
- [ ] Додайте favicon
- [ ] Налаштуйте meta теги (SEO)
- [ ] Перевірте robots.txt
- [ ] Додайте sitemap.xml
- [ ] Налаштуйте Google Analytics (опціонально)
- [ ] Тестування на різних пристроях
- [ ] Перевірка accessibility
- [ ] Тест швидкості (Lighthouse)

---

## 📊 Моніторинг

### Google Analytics

Додайте в `nuxt.config.ts`:

```typescript
export default defineNuxtConfig({
  app: {
    head: {
      script: [
        {
          src: `https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`,
          async: true
        },
        {
          children: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          `
        }
      ]
    }
  }
})
```

### Sentry (Error tracking)

```bash
npm install @nuxtjs/sentry
```

```typescript
export default defineNuxtConfig({
  modules: ['@nuxtjs/sentry'],
  sentry: {
    dsn: 'YOUR_SENTRY_DSN'
  }
})
```

---

## 🔒 Безпека

### Headers

Додайте в `nuxt.config.ts`:

```typescript
export default defineNuxtConfig({
  nitro: {
    routeRules: {
      '/**': {
        headers: {
          'X-Frame-Options': 'DENY',
          'X-Content-Type-Options': 'nosniff',
          'X-XSS-Protection': '1; mode=block',
          'Referrer-Policy': 'strict-origin-when-cross-origin'
        }
      }
    }
  }
})
```

### SSL/HTTPS

Всі сучасні хостинг-провайдери (Netlify, Vercel, Cloudflare) 
надають безкоштовний SSL сертифікат автоматично.

---

## 🐛 Troubleshooting

### Помилка: "Module not found"

```bash
# Очистіть кеш та перевстановіть залежності
rm -rf node_modules .nuxt .output
npm install
npm run build
```

### Білий екран після деплою

Перевірте:
1. Чи правильно налаштований `baseURL`
2. Чи всі ресурси завантажуються (консоль браузера)
3. Чи правильно зібрано проєкт

### Повільна завантаження

1. Оптимізуйте зображення
2. Увімкніть compression в `nuxt.config.ts`
3. Використовуйте CDN для статичних ресурсів

---

## 📝 Custom Domain

### Netlify

1. Domain settings → Add custom domain
2. Налаштуйте DNS:
   - A record: `104.198.14.52`
   - CNAME: `your-site.netlify.app`

### Vercel

1. Settings → Domains → Add
2. Налаштуйте DNS згідно з інструкціями Vercel

### Cloudflare Pages

Домени автоматично керуються через Cloudflare DNS

---

## 🎯 Рекомендації

### Швидкість

- Використовуйте Cloudflare CDN
- Увімкніть HTTP/2
- Стискайте зображення
- Lazy loading для зображень

### SEO

- Додайте sitemap.xml
- Налаштуйте robots.txt
- Використовуйте семантичний HTML
- Додайте Open Graph теги

### Performance

- Виконайте Lighthouse audit
- Цільові показники: 90+ по всіх метриках
- Оптимізуйте JavaScript бандли
- Використовуйте code splitting

---

Для додаткової допомоги, дивіться офіційну документацію:
- [Nuxt Deployment](https://nuxt.com/docs/getting-started/deployment)
- [Netlify Docs](https://docs.netlify.com)
- [Vercel Docs](https://vercel.com/docs)
