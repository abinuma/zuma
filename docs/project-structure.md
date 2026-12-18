# Zuma Project Structure

This document records the intended monorepo structure for Zuma and the differences between that target structure and the current repository. It is a planning reference only. Adding a path here does not mean that the directory or file should be created immediately.

## Target structure

The target structure below supports the public website, the future customer portal, the admin dashboard, and the API. Phase 1 work should remain limited to the currently required scope and should not create future features prematurely.

```text
zuma/
├── apps/
│   ├── client/                         # Public website and future customer portal
│   │   ├── public/
│   │   │   ├── images/
│   │   │   ├── icons/
│   │   │   └── favicon.svg
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── router.tsx
│   │   │   │   └── App.tsx
│   │   │   ├── components/
│   │   │   │   ├── ui/
│   │   │   │   └── layout/
│   │   │   ├── features/
│   │   │   │   ├── home/
│   │   │   │   │   ├── HomePage.tsx
│   │   │   │   │   └── home.data.ts
│   │   │   │   ├── catalog/
│   │   │   │   │   ├── CatalogCard.tsx
│   │   │   │   │   ├── CatalogPage.tsx
│   │   │   │   │   ├── catalog.data.ts
│   │   │   │   │   └── types.ts
│   │   │   │   ├── portfolio/
│   │   │   │   ├── about/
│   │   │   │   ├── contact/
│   │   │   │   ├── auth/                # Future customer authentication
│   │   │   │   ├── account/             # Future customer profile
│   │   │   │   ├── design-requests/     # Future phase
│   │   │   │   ├── quotes/              # Future phase
│   │   │   │   └── orders/              # Future phase
│   │   │   ├── lib/
│   │   │   │   └── api-client.ts
│   │   │   ├── locales/
│   │   │   │   ├── en.json
│   │   │   │   └── am.json
│   │   │   ├── types/
│   │   │   ├── utils/
│   │   │   ├── main.tsx
│   │   │   └── index.css
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── vite.config.ts
│   │   ├── tsconfig.json                 # Project references
│   │   ├── tsconfig.app.json             # Client application TypeScript settings
│   │   └── tsconfig.node.json            # Vite/config TypeScript settings
│   │
│   ├── admin/                           # Owner administration dashboard
│   │   ├── public/
│   │   ├── src/
│   │   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── features/
│   │   │   │   ├── auth/
│   │   │   │   ├── dashboard/
│   │   │   │   ├── catalog/
│   │   │   │   ├── portfolio/
│   │   │   │   ├── customers/
│   │   │   │   ├── design-requests/
│   │   │   │   ├── quotes/
│   │   │   │   ├── orders/
│   │   │   │   ├── production/
│   │   │   │   ├── payments/            # Cash payment records only
│   │   │   │   └── settings/
│   │   │   ├── lib/
│   │   │   ├── types/
│   │   │   ├── utils/
│   │   │   ├── main.tsx
│   │   │   └── index.css
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── vite.config.ts
│   │   ├── tsconfig.json                 # Project references
│   │   ├── tsconfig.app.json             # Admin application TypeScript settings
│   │   └── tsconfig.node.json            # Vite/config TypeScript settings
│   │
│   └── api/                             # Backend application
│       ├── prisma/
│       │   ├── schema.prisma
│       │   ├── migrations/
│       │   └── seed.ts
│       ├── src/
│       │   ├── config/
│       │   ├── middleware/
│       │   ├── modules/                  # Business/domain logic
│       │   │   ├── auth/
│       │   │   ├── users/
│       │   │   ├── customers/
│       │   │   ├── catalog/
│       │   │   ├── portfolio/
│       │   │   ├── uploads/
│       │   │   ├── design-requests/
│       │   │   ├── quotes/
│       │   │   ├── orders/
│       │   │   ├── payments/
│       │   │   ├── production/
│       │   │   └── settings/
│       │   ├── lib/
│       │   ├── utils/
│       │   ├── app.ts
│       │   └── server.ts
│       ├── tests/
│       ├── prisma.config.ts
│       ├── package.json
│       └── tsconfig.json
│
├── docs/
│   ├── project-specification.md
│   ├── project-structure.md
│   ├── system-architecture.md
│   ├── database-and-api.md
│   ├── ui-design.md
│   └── testing-deployment.md
├── .github/workflows/ci.yml
├── .env.example
├── .gitignore
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── tsconfig.base.json
├── eslint.config.js
├── .prettierrc.json
└── README.md
```

## Current repository compared with the target

### Already present

- `apps/client`, `apps/admin`, and `apps/api` exist.
- Each app has its own `package.json`, `index.html`, Vite configuration, TypeScript configuration, `src/main.tsx`, and `src/index.css` where applicable.
- `apps/api/prisma/schema.prisma` and `prisma.config.ts` exist.
- The API already has `src/config`, `src/lib`, `src/routes`, `src/app.ts`, and `src/server.ts`.
- The client now has the documented application entry at `src/app/App.tsx`, a flattened home feature at `src/features/home` containing `HomePage.tsx` and `home.data.ts`, a flattened catalog feature at `src/features/catalog` containing `CatalogPage.tsx`, `CatalogCard.tsx`, data, and types, plus shared layout components under `src/components/layout`.
- Client and admin each use `tsconfig.json`, `tsconfig.app.json`, and `tsconfig.node.json`. The API currently uses its own `tsconfig.json` only.
- The repository already has `docs/project-specification.md`, `docs/database-and-api.md`, and `docs/ui-design.md`.
- The repository uses `.prettierrc.json`, not `.prettierrc`.

### Missing planned paths

These paths are described in the target structure but are not currently present:

- Client feature folders, shared UI/layout components, `src/app`, `src/locales`, `src/types`, `src/utils`, and `src/lib/api-client.ts`.
- Client `public/images` and `public/icons` folders.
- Admin feature folders, shared components, `src/app`, `src/lib`, `src/types`, and `src/utils`.
- API middleware, domain modules, API tests, `prisma/migrations`, and `prisma/seed.ts`.
- Root `.github/workflows/ci.yml`.
- `docs/system-architecture.md` and `docs/testing-deployment.md`.

These are additions to consider when the related feature is actually implemented. They should not be created as empty scaffolding only for the sake of matching the diagram.

## Conflicts and implementation decisions

1. **Client entry location:** The implementation now lives at `apps/client/src/app/App.tsx`, as described by the target structure. The existing `apps/client/src/App.tsx` remains only as a compatibility re-export for older imports; it is not the implementation location.
2. **Admin and client TypeScript files:** The documented structure now lists the existing `tsconfig.json`, `tsconfig.app.json`, and `tsconfig.node.json` files. These configuration files must remain unchanged unless a separate configuration task is requested.
3. **API organization:** The current API exposes a `src/routes/health.ts` route and keeps Prisma helpers in `src/config` and `src/lib`. The proposed `src/modules` and middleware structure is a future organization. Existing routes and helpers must remain until migrated deliberately.
4. **Phase 1 scope:** `auth`, `account`, `design-requests`, `quotes`, `orders`, payments, and production folders are future functionality. Their presence in the target plan must not be interpreted as permission to implement customer accounts, online ordering, quotations, or online payments now.
5. **Pricing:** Admin/API catalog planning may eventually include pricing data, but public client pages must not display prices until Zuma confirms that prices are fixed and suitable for public display.
6. **Localization:** English and Amharic are required. The current client has bilingual content in the page component; a future `src/locales/en.json` and `am.json` split should preserve the same behavior rather than introduce hard-coded duplicate strings.
7. **Assets:** `public/images` and `public/icons` are appropriate locations for approved local assets. Do not present stock or unapproved images as Zuma portfolio work.
8. **Documentation names:** The proposed `.prettierrc` conflicts with the existing `.prettierrc.json`; keep `.prettierrc.json`. `docs/project-structure.md` is now the authoritative location for this structure comparison.

## Rules for future additions

- Add a folder when a real feature needs it, not as empty speculative scaffolding.
- Preserve the current Vite, React, TypeScript, Tailwind, pnpm, Express, Prisma, and PostgreSQL setup.
- Keep frontend work inside `apps/client` unless the request explicitly concerns another app.
- Do not delete or rename existing files to match the target diagram without checking imports, scripts, and build configuration first.
- Update this document when the structure changes materially.
