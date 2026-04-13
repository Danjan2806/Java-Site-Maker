# lilluucore — Визуальный конструктор сайтов

## Описание
Конструктор сайтов в стиле Tilda/Webflow. Drag & drop редактор, 20+ типов блоков, подробная аналитика, PostgreSQL для хранения данных, домены `*.lilluucore.com`. Система модерации, уведомлений и ролей (user/moderator/admin).

## Архитектура

### Артефакты
- **artifacts/api-server** — Express.js API, порт 8080. Работает с PostgreSQL через Drizzle ORM.
- **artifacts/saas-builder-ui** — React + Vite фронтенд. SPA с роутингом через Wouter.

### Страницы фронтенда
- `/` — Лендинг (LandingPage.tsx): hero, возможности, как работает, CTA, футер
- `/auth` — Авторизация/регистрация (AuthPage.tsx): вход + регистрация
- `/pricing` — Тарифы (PricingPage.tsx): Free / Pro $19 / Business $49, toggle месяц/год, 10 вопросов FAQ
- `/dashboard` — Дашборд (DashboardPage.tsx): 6 метрик аналитики, мультилинейный chart (Recharts), «Дамп памяти пользователя» (512 МБ, статус OK), список сайтов, модал создания
- `/profile` — Профиль (ProfilePage.tsx): фото профиля с кадрированием (react-image-crop, JPG/PNG/WebP, 5 МБ), тариф, тема, раздельные тогглы уведомлений в приложении и email, поддержка
- `/builder/:siteId` — Редактор (BuilderPage.tsx): drag-and-drop, ширина блока, публикация, кнопка «Предпросмотр» для опубликованных сайтов, модальное окно создания страниц
- `/preview/:siteId` — Предпросмотр (PreviewPage.tsx): полноэкранный рендер блоков, переключение desktop/tablet/mobile, навигация по страницам
- `/admin` — Админ-панель (AdminPage.tsx): обзор, пользователи, сайты, уведомления, чат, система. Модераторы видят: сайты, чат с пользователями, уведомления. Вкладка «Чат» — полноценный двусторонний мессенджер для общения с пользователями.
- `/docs` — Документация (DocsPage.tsx): быстрый старт, редактор, домены, аналитика, безопасность и модерация, тарифы
- `/privacy` — Политика конфиденциальности (PrivacyPage.tsx): 11 разделов включая модерацию и госзапросы

### Иконки
Все пользовательские страницы используют Font Awesome через `@/lib/icons` (НЕ lucide-react). Файл `icons.tsx` экспортирует React-компоненты с props `size` и `className`. Shadcn/ui компоненты оставлены без изменений.

### База данных (PostgreSQL + Drizzle)
Таблицы в `lib/db/src/schema/index.ts`:
- `users` — пользователи (id, email, password_hash, first_name, last_name, plan, role: user/moderator/admin, avatar_url)
- `user_settings` — настройки (theme, notifications, emailNotifications)
- `sites` — сайты (name, subdomain `.lilluucore.com`, business_type, status, global_styles, frozen, frozenReason, frozenBy, frozenAt)
- `pages` — страницы сайтов (name, slug, site_id)
- `blocks` — блоки (type, position, content JSON, styles JSON, visible, width, page_id, row_id)
- `site_analytics` — аналитика
- `notifications` — уведомления (user_id, title, message, type, read)
- `chat_messages` — сообщения чата модерации (fromUserId, toUserId, message, read)

### API эндпоинты (artifacts/api-server/src/routes/)
**auth.ts:** POST /auth/register, POST /auth/login, GET /auth/me, GET /auth/settings, PUT /auth/settings, PUT /auth/avatar
**sites.ts:** GET /sites, POST /sites, GET /sites/:id, DELETE /sites/:id, POST /sites/:id/blocks, PUT /sites/:id/blocks/:id, DELETE /sites/:id/blocks/:id, PUT /sites/:id/blocks/reorder, POST /sites/:id/publish, PUT /sites/:id/styles, GET /sites/:id/stats, GET /sites/stats/all, GET /sites/:id/pages, POST /sites/:id/pages, PUT /sites/:id/pages/:pageId, DELETE /sites/:id/pages/:pageId, GET /public/sites/:id (публичный)
**admin.ts:** GET /admin/stats, GET /admin/users, PUT /admin/users/:id, DELETE /admin/users/:id, GET /admin/sites, DELETE /admin/sites/:id, PUT /admin/sites/:id/freeze, GET /admin/system, POST /admin/notifications (отправка одному), POST /admin/notifications/broadcast (всем), GET /admin/chat/conversations
**notifications:** GET /notifications, PUT /notifications/:id/read
**chat:** GET /chat/:userId (сообщения), POST /chat/:userId (отправить), GET /chat/unread-count

### Блоки (22+ типов)
HERO, FEATURES, STATS, PRICING, TESTIMONIALS, TEAM, FAQ, GALLERY, VIDEO, TEXT, CONTACTS, PRODUCTS, CTA, FOOTER, MUSIC_PLAYER, DISCOGRAPHY, SCHEDULE, COACHES, FORM, BLOG, HEADER_MENU, MAP, ZERO_BLOCK

### Стили блоков
- `borderRadius` — скругление углов (0-32px)
- `opacity` — прозрачность (20-100%)
- `minHeight` — минимальная высота (auto, 300px, 500px, 100vh)
- `animation` — анимация при появлении (fade-up/down/left/right, zoom-in) через IntersectionObserver
- `anchorId` — якорь для навигации внутри страницы
- `ctaColor` — цвет CTA-кнопки (HERO, CTA, HEADER_MENU, FORM)
- `hideCta` — скрыть CTA-кнопку (HEADER_MENU)

### Безопасность блоков
- ZERO_BLOCK HTML рендерится в sandboxed iframe (без allow-scripts) для защиты от XSS
- MAP block использует iframe embed с ограничением по URL

### Админ-панель — DB Dump Lock
- PUT /admin/users/:id/db-lock — блокировка/разблокировка дампа для пользователя
- PUT /admin/db-lock-all — массовая блокировка/разблокировка
- Поля: `dbAccessLocked` (boolean), `dbLockReason` (text) в user_settings
- ProfilePage показывает amber-предупреждение при блокировке

### Типы бизнеса
LANDING, ECOMMERCE, MUSIC_LABEL, FITNESS — каждый со своим уникальным шаблоном

### Система ролей
- **user** — обычный пользователь
- **moderator** — доступ к админ-панели (вкладки: сайты, уведомления), отправка уведомлений
- **admin** — полный доступ (обзор, пользователи, сайты, уведомления, система)

### Система уведомлений
- Колокольчик в шапке с badge непрочитанных
- Типы: info, warning, moderation, success, error
- Отправка через админ-панель: одному пользователю или всем (broadcast)
- Шаблоны быстрой отправки модераторских уведомлений

## Технологии
- **Frontend:** React 18, Vite, TypeScript, Wouter, TanStack Query, Framer Motion, @dnd-kit, Recharts, Zustand, Tailwind CSS, Font Awesome
- **Backend:** Node.js, Express, Drizzle ORM, PostgreSQL, bcryptjs, jsonwebtoken
- **БД:** Replit PostgreSQL (переменная DATABASE_URL)

## Дизайн
- Тёмная тема: `bg-background` (#070711)
- Акцент: `#7C3AED` (purple-600)
- Glassmorphism: класс `.glass`
- Кнопки: класс `.gradient-purple`
- CSS: user-dropdown-menu, notif-badge, tooltip

## Домены
Субдомен сайта: `[name].lilluucore.com` (например `my-shop.lilluucore.com`)

## Контакты
- Email: support@lilluucore.com
- Телефон: +7 952 777-14-88
- Admin: lilluucore@gmail.com
