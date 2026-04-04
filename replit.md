# SaaS Visual Website Builder

A complete production-ready SaaS platform for building websites visually — similar to Tilda/Webflow — with multi-tenant architecture.

## Architecture

### Tech Stack

**Backend** — `saas-builder/backend/`
- Java 17 + Spring Boot 3.2 (Spring Security JWT, JPA/Hibernate, WebSocket STOMP)
- PostgreSQL (main DB) + dynamic per-tenant isolated databases
- Apache Kafka (async DB provisioning, site events)
- Redis (draft caching, Spring Cache)
- Flyway (database migrations)
- Maven build, Docker-packaged

**Frontend** — `saas-builder/frontend/`
- Next.js 14 (App Router, TypeScript)
- MUI v5 (dark theme, accent #7C3AED purple)
- Framer Motion (page transitions, block animations)
- dnd-kit (drag-and-drop block builder)
- TanStack Query v5 (server state management)
- Zustand (UI state)
- Recharts (analytics dashboard)
- @stomp/stompjs + sockjs-client (WebSocket live preview)
- notistack (toast notifications)

**Infrastructure**
- Docker Compose (local dev)
- Kubernetes manifests with HPA (production)
- Nginx Ingress + cert-manager (TLS)

## Key Features

1. **Multi-tenant isolation** — each tenant gets their own PostgreSQL database, provisioned asynchronously via Kafka
2. **4 Business types** — each with custom DB schema, block palette, and default layout:
   - `LANDING` — leads, testimonials, FAQ, pricing blocks
   - `ECOMMERCE` — products, categories, orders, cart
   - `MUSIC_LABEL` — artists, releases, tracks, personal cabinet
   - `FITNESS` — classes, bookings, trainers, memberships
3. **Visual builder** — drag-and-drop blocks from palette to canvas, real-time style editing
4. **Live WebSocket preview** — all collaborators see changes instantly via STOMP /topic/site/{id}
5. **One-click publish** — generates static HTML/CSS/JS to filesystem (simulates S3 upload)
6. **JWT authentication** — secure registration/login, all routes protected
7. **Redis caching** — sites and blocks cached for fast reads

## Project Structure

```
saas-builder/
├── backend/
│   ├── src/main/java/com/saas/
│   │   ├── config/         # Security, WebSocket, Kafka, Redis, DataSource configs
│   │   ├── controller/     # Auth, Tenant, Site, Block, Template REST endpoints
│   │   ├── dto/            # Request/Response DTOs, BusinessType enum
│   │   ├── entity/         # User, Tenant, Site, Block JPA entities
│   │   ├── kafka/          # DatabaseProvisioningConsumer, KafkaListenerConfig
│   │   ├── repository/     # Spring Data JPA repositories
│   │   ├── scheduler/      # Retry failed provisioning every 5 min
│   │   ├── security/       # JwtService, JwtAuthFilter
│   │   ├── service/        # Auth, Tenant, Site, Block, Dynamic DB, Publish services
│   │   └── websocket/      # SiteEventPublisher (STOMP)
│   ├── src/main/resources/
│   │   ├── application.yml
│   │   ├── db/migration/V1__init.sql    # Main platform schema (Flyway)
│   │   └── db-schemas/{type}/schema.sql # Per-business-type tenant schemas
│   ├── Dockerfile
│   └── pom.xml
├── frontend/
│   ├── app/
│   │   ├── auth/login/page.tsx
│   │   ├── auth/register/page.tsx
│   │   ├── dashboard/page.tsx    # Site list, stats, activity chart
│   │   └── builder/[siteId]/page.tsx  # Visual builder with DnD
│   ├── components/
│   │   ├── BlockPalette.tsx   # Draggable block list
│   │   ├── Canvas.tsx         # Sortable drop zone
│   │   └── StyleEditor.tsx    # Right panel: colors, JSON content/styles editor
│   ├── hooks/
│   │   ├── useSites.ts        # TanStack Query hooks for CRUD
│   │   └── useBuilder.ts      # Builder-specific hooks + WebSocket subscription
│   ├── lib/
│   │   ├── apiClient.ts       # Axios with JWT interceptor
│   │   ├── wsClient.ts        # STOMP WebSocket client
│   │   └── store.ts           # Zustand (auth + builder UI state)
│   ├── Dockerfile
│   └── package.json
├── k8s/
│   ├── deployment.yaml  # Backend + Frontend + Postgres + Redis deployments
│   ├── service.yaml     # Services + PVCs + Secrets
│   └── ingress.yaml     # Nginx Ingress + HPA autoscaling
└── docker-compose.yml   # Full local dev stack

```

## Running Locally

```bash
cd saas-builder

# Start everything (PostgreSQL, Redis, Kafka, Backend, Frontend)
docker-compose up --build

# With Kafka UI dashboard
docker-compose --profile dev up --build
```

Services:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080/api
- Kafka UI: http://localhost:8090 (dev profile only)

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login, get JWT |
| GET/POST | /api/tenants | List / create tenants |
| GET/POST | /api/sites | List / create sites |
| PUT/DELETE | /api/sites/{id} | Update / delete site |
| POST | /api/sites/{id}/publish | Publish site (generates static files) |
| GET | /api/sites/dashboard/stats | Dashboard stats |
| POST | /api/sites/{id}/blocks | Add block |
| PUT | /api/blocks/{id} | Update block |
| DELETE | /api/blocks/{id} | Delete block |
| PUT | /api/sites/{id}/blocks/reorder | Reorder blocks (dnd result) |
| GET | /api/templates/blocks/{type} | Available blocks for business type |
| GET | /api/templates/business-types | All business types |

## WebSocket

Connect to: `ws://localhost:8080/api/ws` (SockJS)
Subscribe to: `/topic/site/{siteId}` for live builder events (BLOCK_ADDED, BLOCK_UPDATED, BLOCK_DELETED, BLOCKS_REORDERED, STYLES_UPDATED, SITE_PUBLISHED)

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| SPRING_DATASOURCE_URL | jdbc:postgresql://localhost:5432/saas_main | Main DB |
| SPRING_DATASOURCE_ADMIN_URL | jdbc:postgresql://localhost:5432/postgres | Admin DB (for creating tenant DBs) |
| SPRING_REDIS_HOST | localhost | Redis host |
| SPRING_KAFKA_BOOTSTRAP_SERVERS | localhost:9092 | Kafka |
| JWT_SECRET | (required) | JWT signing secret (min 32 chars) |
| NEXT_PUBLIC_API_URL | http://localhost:8080 | Backend URL for frontend |

## Deployment (Kubernetes)

```bash
# Apply all manifests
kubectl apply -f saas-builder/k8s/

# Check status
kubectl -n saas get pods
```

Supports HPA: backend scales 2→10 pods at 70% CPU, frontend 2→8 pods at 60% CPU.
