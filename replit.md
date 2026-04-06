# lilluucore — Визуальный конструктор сайтов

## Описание
Конструктор сайтов в стиле Tilda/Webflow. Drag & drop редактор, 17+ типов блоков, подробная аналитика, PostgreSQL для хранения данных, домены `*.lilluucore.com`.

## Архитектура

### Артефакты
- **artifacts/api-server** — Express.js API, порт 8080. Работает с PostgreSQL через Drizzle ORM.
- **artifacts/saas-builder-ui** — React + Vite фронтенд. SPA с роутингом через Wouter.

### Страницы фронтенда
- `/` — Лендинг (LandingPage.tsx): hero, возможности, как работает, CTA, футер
- `/auth` — Авторизация/регистрация (AuthPage.tsx): вход + регистрация
- `/pricing` — Тарифы (PricingPage.tsx): Free / Pro $19 / Business $49, toggle месяц/год, FAQ
- `/dashboard` — Дашборд (DashboardPage.tsx): 6 метрик аналитики, мультилинейный chart (Recharts), полоса БД, список сайтов, модал создания
- `/profile` — Профиль (ProfilePage.tsx): тариф, БД-статус, тема, уведомления, поддержка
- `/builder/:siteId` — Редактор (BuilderPage.tsx): drag-and-drop рядов (GripVertical), ширина блока, ручное сохранение (кнопка + dirty state), полное редактирование всех типов блоков включая массивы элементов (FEATURES/STATS/FAQ/TEAM/PRICING/PRODUCTS/TESTIMONIALS/BLOG/DISCOGRAPHY/SCHEDULE/COACHES/HEADER_MENU links/FOOTER links/FORM fields)

### База данных (PostgreSQL + Drizzle)
Таблицы в `lib/db/src/schema/index.ts`:
- `users` — пользователи (id, email, password_hash, first_name, last_name, plan)
- `user_settings` — настройки (theme, notifications)
- `sites` — сайты (name, subdomain `.lilluucore.com`, business_type, status, global_styles)
- `blocks` — блоки (type, position, content JSON, styles JSON, visible, width)
- `site_analytics` — аналитика

### API эндпоинты (artifacts/api-server/src/routes/)
**auth.ts:** POST /auth/register, POST /auth/login, GET /auth/me, GET /auth/settings, PUT /auth/settings  
**sites.ts:** GET /sites, POST /sites, GET /sites/:id, DELETE /sites/:id, POST /sites/:id/blocks, PUT /sites/:id/blocks/:id, DELETE /sites/:id/blocks/:id, PUT /sites/:id/blocks/reorder, POST /sites/:id/publish, PUT /sites/:id/styles, GET /sites/:id/stats, GET /sites/stats/all

### Блоки (17+ типов)
HERO, FEATURES, STATS, PRICING, TESTIMONIALS, TEAM, FAQ, GALLERY, VIDEO, TEXT, CONTACTS, PRODUCTS, CTA, FOOTER, MUSIC_PLAYER, DISCOGRAPHY, SCHEDULE, COACHES

### Типы бизнеса
LANDING, ECOMMERCE, MUSIC_LABEL, FITNESS — каждый со своим уникальным шаблоном (блоки И контент):
- ECOMMERCE: HERO "Откройте для себя лучшее" + PRODUCTS + FEATURES (6 покупательских плюсов) + STATS
- MUSIC_LABEL: HERO "Музыка, которая меняет мир" + MUSIC_PLAYER + DISCOGRAPHY + TEAM + GALLERY + CONTACTS
- FITNESS: HERO "Измени себя" + STATS + FEATURES (6 фитнес-плюсов) + SCHEDULE + COACHES + PRICING (3 тарифа)

## Технологии
- **Frontend:** React 18, Vite, TypeScript, Wouter, TanStack Query, Framer Motion, @dnd-kit, Recharts, Zustand, Tailwind CSS
- **Backend:** Node.js, Express, Drizzle ORM, PostgreSQL, bcryptjs, jsonwebtoken
- **БД:** Replit PostgreSQL (переменная DATABASE_URL)

## Дизайн
- Тёмная тема: `bg-background` (#070711)
- Акцент: `#7C3AED` (purple-600)
- Glassmorphism: класс `.glass`
- Кнопки: класс `.gradient-purple`

## Домены
Субдомен сайта: `[name].lilluucore.com` (например `my-shop.lilluucore.com`)

## Деплой Java-бэкенда
Полный Spring Boot 3 бэкенд упакован в `/home/runner/workspace/saas-builder.tar.gz` с инструкцией `DEPLOY.md` внутри.
