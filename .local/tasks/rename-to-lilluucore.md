# Переименование SaaS Builder → lilluucore

## What & Why
В нескольких файлах проекта ещё остались упоминания "SaaS Builder", "saas-builder", "saasbuilder" вместо "lilluucore". Нужно привести все публичные и конфигурационные файлы к единому бренду.

## Done looks like
- В DocsPage.tsx все упоминания "SaaS Builder" заменены на "lilluucore"
- В PrivacyPage.tsx все упоминания "SaaS Builder" и email-адреса с "saasbuilder.app" заменены на "lilluucore" (например, security@lilluucore.com, privacy@lilluucore.com)
- В API роутах (`sites.ts`, `auth.ts`) нет упоминаний "saas-builder" / "SaaS Builder"
- В архивном бэкенде (`saas-builder/`) — README.md, DEPLOY.md, k8s-файлы, pom.xml, application.yml — переименованы внутренние идентификаторы и отображаемые имена
- В `replit.md` описание обновлено

## Out of scope
- Переименование директорий и package.json пакетов (это сломает монорепо-конфиги)
- Java-классы (`SaasBuilderApplication.java`) — переименование потребует рефакторинга всего Spring Boot приложения
- Kafka group-id и JWT secret — технические идентификаторы, не видимые пользователю

## Tasks
1. **Страница документации** — Заменить все вхождения "SaaS Builder" на "lilluucore" в DocsPage.tsx.
2. **Страница соглашения** — Заменить все вхождения "SaaS Builder", "saasbuilder.app" на "lilluucore" и "lilluucore.com" в PrivacyPage.tsx.
3. **API роуты** — Убрать/заменить упоминания "saas-builder" в sites.ts и auth.ts.
4. **Архивный бэкенд** — Заменить пользовательские упоминания в README.md, DEPLOY.md, k8s ingress/deployment/service YAML-файлах (домены, app-лейблы), pom.xml (name), application.yml (spring.application.name).
5. **replit.md** — Обновить описание артефакта.

## Relevant files
- `artifacts/saas-builder-ui/src/pages/DocsPage.tsx`
- `artifacts/saas-builder-ui/src/pages/PrivacyPage.tsx`
- `artifacts/api-server/src/routes/sites.ts`
- `artifacts/api-server/src/routes/auth.ts`
- `saas-builder/README.md`
- `saas-builder/DEPLOY.md`
- `saas-builder/k8s/ingress.yaml`
- `saas-builder/k8s/deployment.yaml`
- `saas-builder/k8s/service.yaml`
- `saas-builder/backend/pom.xml`
- `saas-builder/backend/src/main/resources/application.yml`
- `replit.md`
