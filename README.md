# Zuma Printing and Advertising

Zuma is a pnpm monorepo for the customer website, admin dashboard, API, shared contracts, and database layer.

## Requirements

- Node.js 22+
- pnpm 12+
- Docker Desktop (for local PostgreSQL)

## Getting started

```bash
pnpm install
copy .env.example apps/api/.env
docker compose up -d postgres
pnpm db:generate
pnpm db:push
pnpm dev
```

Apps run on `http://localhost:5173` (customer), `http://localhost:5174` (admin), and `http://localhost:4000` (API).

## Workspace layout

- `apps/client` — customer-facing React/Vite app
- `apps/admin` — admin React/Vite app
- `apps/api` — Express/Prisma TypeScript API
- `packages/shared` — shared types and Zod contracts
- `docs` — product, UI, database, and API documentation
