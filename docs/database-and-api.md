# Zuma Printing and Advertising — Database and API Design

**Document:** `database-and-api.md`  
**Project:** Zuma Printing and Advertising
**Status:** Initial design — Phase 1 foundation  
**Database:** PostgreSQL  
**ORM:** Prisma  
**Backend:** Node.js, Express.js, TypeScript  
**API style:** REST, JSON  
**API base path:** `/api/v1`

---

## 1. Purpose

This document defines the initial database and API design for Zuma Printing and Advertising. It provides a consistent foundation for the three planned development phases:

1. **Phase 1 — Business Website:** Public pages, service/catalog information, categories, and a portfolio/gallery.
2. **Phase 2 — Ordering System:** Customer accounts, customization, artwork uploads, quotation requests, approvals, and order tracking.
3. **Phase 3 — Admin Management:** Owner-facing management of catalog content, customers, orders, quotations, production, payment records, and reporting.

The initial implementation should support Phase 1 without building all future functionality prematurely. The database and API should nevertheless be structured so that later phases can be added through controlled schema migrations and new API modules rather than a complete redesign.

This is an initial design, not a final business workflow specification. Product options, pricing rules, order statuses, quotation calculations, delivery rules, and payment-recording procedures remain subject to later requirements and design.

## 2. Design principles

- **Performance first:** Keep queries, response payloads, database access, and network requests efficient, especially for mobile users and slower connections.
- **Mobile-first delivery:** Return only the data required by the current page or interaction. Avoid oversized responses and unnecessary API calls.
- **Simple architecture:** Use one PostgreSQL database and one backend API. Do not introduce microservices or additional databases without a demonstrated need.
- **Clear domain boundaries:** Organize backend code by feature/domain rather than placing all routes, controllers, or services in large shared files.
- **Type safety:** Use TypeScript throughout the backend and shared application contracts where appropriate.
- **Runtime validation:** Validate untrusted request data at API boundaries with Zod. TypeScript types alone do not validate incoming HTTP data.
- **Data integrity:** Use primary keys, foreign keys, unique constraints, appropriate nullability, and database transactions where needed.
- **Security by default:** Enforce authentication and authorization on the server for protected operations. Never rely only on hiding frontend controls.
- **Maintainability:** Use Prisma migrations for schema changes and keep database access in a controlled data-access layer.
- **Incremental delivery:** Implement only the tables and endpoints needed for the current phase, while preserving the agreed direction for future phases.

## 3. Database technology and conventions

### 3.1 PostgreSQL and Prisma

PostgreSQL is the project's relational database. It is suitable for Zuma because the expected system contains related business data such as catalog items, categories, customers, orders, quotations, and payment records. Relational constraints and transactions will help preserve consistency as the system grows.

Prisma will be used as the ORM and schema/migration tool. The Prisma schema should describe the database structure, while committed migration files provide the versioned history of database changes.

### 3.2 General conventions

| Area | Convention |
|---|---|
| Database | PostgreSQL |
| ORM | Prisma |
| Primary keys | UUID |
| Table/model names | Singular PascalCase in Prisma models; use a consistent mapped database naming convention |
| Field names | `camelCase` in Prisma and TypeScript |
| Timestamps | `createdAt` and `updatedAt` where applicable |
| Time storage | Store timestamps consistently in UTC; convert for display in the application |
| Relationships | Explicit Prisma relations backed by database foreign keys |
| Deletion | Prefer controlled archival/soft deletion for business records where history matters; do not apply soft deletion indiscriminately |
| Migrations | Prisma Migrate; commit migration files to version control |
| Monetary values | Use PostgreSQL `NUMERIC` / Prisma `Decimal` when financial records are designed; never use floating-point types for money |
| Flexible data | Use JSONB only for genuinely variable structured data, not as a substitute for a well-designed relational schema |

Use database constraints for important invariants. Application validation improves error messages, but it does not replace database constraints.

### 3.3 Identifiers and timestamps

Use UUID primary keys for records that may be referenced by APIs, uploaded files, or related records. Generate IDs consistently through the application/ORM or database defaults.

Records that are created or updated over time should generally have `id`, `createdAt`, and `updatedAt`. Not every table requires every field. A pure join table may use a composite key and may not need timestamps unless the relationship has a meaningful lifecycle.

Avoid storing derived values that can be calculated reliably from authoritative records unless a later performance requirement justifies a maintained aggregate.

## 4. Initial Phase 1 data model

Phase 1 needs a database only for information that must be stored and retrieved as part of the public website. The following is the proposed initial domain model.

### 4.1 `Category`

Represents a grouping used to organize catalog items.

| Field | Type / intent | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `slug` | String | Stable URL-friendly identifier; unique |
| `sortOrder` | Integer | Controls display order |
| `isActive` | Boolean | Whether the category is publicly visible |
| `createdAt` | DateTime | Creation timestamp |
| `updatedAt` | DateTime | Last update timestamp |

Category names and descriptions should be translated through a related translation model rather than stored as a single language-specific value.

### 4.2 `CategoryTranslation`

Stores localized text for a category.

| Field | Type / intent | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `categoryId` | UUID | Foreign key to `Category` |
| `locale` | String | Supported locale code, initially `en` or `am` |
| `name` | String | Localized category name |
| `description` | String, nullable | Optional localized description |

Add a unique constraint on `(categoryId, locale)`. Validate locale values against the supported languages.

### 4.3 `CatalogItem`

Represents a publicly displayed printing product or service. A single catalog model avoids creating separate product and service tables before the business rules require that distinction.

| Field | Type / intent | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `categoryId` | UUID, nullable | Foreign key to `Category`; nullable if unassigned |
| `slug` | String | Stable URL-friendly identifier; unique |
| `itemType` | Enum/string | Distinguishes product from service; exact values to be confirmed |
| `coverImageId` | UUID, nullable | Optional reference to a primary media asset |
| `isFeatured` | Boolean | Whether to highlight the item |
| `isActive` | Boolean | Whether the item is publicly visible |
| `sortOrder` | Integer | Controls display order |
| `createdAt` | DateTime | Creation timestamp |
| `updatedAt` | DateTime | Last update timestamp |

Localized names and descriptions belong in `CatalogItemTranslation`.

**Not defined yet:** prices, dimensions, materials, colors, print quantities, turnaround times, and customization options. These vary by item and have not yet been specified. Design them after the actual catalog and pricing/quotation rules are agreed.

### 4.4 `CatalogItemTranslation`

| Field | Type / intent | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `catalogItemId` | UUID | Foreign key to `CatalogItem` |
| `locale` | String | Initially `en` or `am` |
| `name` | String | Localized item name |
| `shortDescription` | String, nullable | Short text for cards/listings |
| `description` | String, nullable | Longer item/service description |

Add a unique constraint on `(catalogItemId, locale)`. If a translation is missing, the recommended initial behavior is to fall back to English rather than return empty labels.

### 4.5 `MediaAsset`

Stores metadata for images and other uploaded media. Actual file bytes should be stored in an external file/object storage service, not directly in PostgreSQL.

| Field | Type / intent | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `storageKey` | String | Object key/path in the selected storage provider |
| `publicUrl` | String, nullable | Public delivery URL, if applicable |
| `mimeType` | String | Verified media content type |
| `fileSizeBytes` | BigInt/integer | File size |
| `width` | Integer, nullable | Image width where available |
| `height` | Integer, nullable | Image height where available |
| `altText` | String, nullable | Accessible description; localized alt text may be added if needed |
| `createdAt` | DateTime | Upload timestamp |

The storage provider has not been selected. Cloudinary and Supabase Storage were considered options, not final decisions.

Do not trust a client-provided filename, MIME type, or URL. Upload validation, file-size limits, allowed formats, access rules, and image transformation settings must be defined before upload functionality is released.

### 4.6 `PortfolioItem`

Represents an example of Zuma's completed printing or design work displayed in the public gallery.

| Field | Type / intent | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `slug` | String | Stable URL-friendly identifier; unique |
| `coverImageId` | UUID, nullable | Main gallery image |
| `isFeatured` | Boolean | Whether to highlight the work |
| `isPublished` | Boolean | Whether it is visible publicly |
| `sortOrder` | Integer | Display order |
| `createdAt` | DateTime | Creation timestamp |
| `updatedAt` | DateTime | Last update timestamp |

Localized title and description belong in `PortfolioItemTranslation`. If a portfolio entry needs multiple images, use a related `PortfolioMedia` table with an explicit ordering field rather than storing a list of URLs in a text column.

### 4.7 `PortfolioItemTranslation`

| Field | Type / intent | Notes |
|---|---|---|
| `id` | UUID | Primary key |
| `portfolioItemId` | UUID | Foreign key to `PortfolioItem` |
| `locale` | String | Initially `en` or `am` |
| `title` | String | Localized title |
| `description` | String, nullable | Localized description |

Add a unique constraint on `(portfolioItemId, locale)`.

### 4.8 Phase 1 relationship overview

- One `Category` can contain many `CatalogItem` records.
- One `Category` can have multiple `CategoryTranslation` records, one per supported locale.
- One `CatalogItem` can have multiple `CatalogItemTranslation` records, one per supported locale.
- One `CatalogItem` may reference one `MediaAsset` as its cover image.
- One `PortfolioItem` can have multiple `PortfolioItemTranslation` records, one per supported locale.
- One `PortfolioItem` may reference a cover `MediaAsset`.
- A portfolio item may have multiple associated media assets through a `PortfolioMedia` join model if the gallery requires multiple images.

Conceptual ERD:

```mermaid
erDiagram
    CATEGORY ||--o{ CATEGORY_TRANSLATION : has
    CATEGORY o|--o{ CATALOG_ITEM : groups
    CATALOG_ITEM ||--o{ CATALOG_ITEM_TRANSLATION : has
    MEDIA_ASSET o|--o{ CATALOG_ITEM : cover_for
    PORTFOLIO_ITEM ||--o{ PORTFOLIO_ITEM_TRANSLATION : has
    MEDIA_ASSET o|--o{ PORTFOLIO_ITEM : cover_for
```

## 5. Future data domains — deliberately deferred

The following areas belong mainly to Phases 2 and 3. Their future existence should influence architecture, but detailed tables and fields must wait until business rules are confirmed.

| Future domain | Planned phase | What remains to be decided |
|---|---|---|
| Customer accounts | Phase 2 | Registration fields, verification, password recovery, account lifecycle |
| Customer profile | Phase 2 | Required profile information |
| Orders and order items | Phase 2 | Order structure, item snapshots, customization and status lifecycle |
| Artwork/design uploads | Phase 2 | Supported formats, file limits, storage access and retention |
| Quotations | Phase 2 | Calculation rules, validity, revisions, acceptance and expiry |
| Design approval | Phase 2 | Approval/revision workflow and evidence to retain |
| Pickup and delivery | Phase 2 | Available methods, delivery areas, fees and scheduling |
| Payment records | Phase 3 | Cash-recording process, partial payments, balances, receipts and reconciliation |
| Production management | Phase 3 | Production stages, responsible users and transitions |
| Reporting | Phase 3 | Business definitions for sales, revenue and other metrics |

Do not create speculative status enums, price fields, customization JSON structures, or payment workflows now. Make these decisions from the actual business process, then represent them explicitly in the schema.

The confirmed payment constraint is **cash only**. Do not add an online payment gateway or payment-provider integration. A future payment-recording feature will record cash payments handled by the business; its exact workflow is pending.

## 6. User roles and authorization direction

The project has exactly two planned application roles:

- `CUSTOMER`
- `ADMIN`

The admin dashboard is intended for the business owner. Do not introduce additional roles such as staff, manager, designer, or super-admin unless this requirement changes.

Phase 1 is primarily public and may not require customer authentication. Customer accounts are planned for Phase 2. Admin authentication and protected content-management operations should be introduced when the relevant admin functionality is implemented.

Authorization must be enforced by the backend:

- Public read endpoints expose only active/published public content.
- Customer endpoints must operate only on the authenticated customer's permitted records.
- Admin endpoints require an authenticated user with the `ADMIN` role.
- Never trust a user ID, role, ownership claim, or permission supplied by the browser without verifying it against the authenticated server-side identity.
- Do not expose private storage keys, credentials, password hashes, or internal-only fields in API responses.

The final authentication mechanism, session/token strategy, account verification process, and password reset workflow must be decided in the architecture/security design before Phase 2.

## 7. API design conventions

### 7.1 Base path and resource naming

Use a versioned REST API:

```text
/api/v1
```

Use plural, lowercase resource names and predictable HTTP methods.

| Method | Purpose |
|---|---|
| `GET` | Retrieve a resource or collection |
| `POST` | Create a resource or initiate an action |
| `PATCH` | Partially update a resource |
| `PUT` | Replace a resource when full replacement semantics are appropriate |
| `DELETE` | Delete or archive a resource according to retention rules |

Do not expose Prisma models directly. API request and response contracts should serve client needs and should not be coupled to the database's internal structure.

### 7.2 Initial public Phase 1 endpoints

These are proposed endpoint contracts at the resource level. Exact response fields should be finalized alongside the Phase 1 UI design.

| Method and endpoint | Purpose | Access |
|---|---|---|
| `GET /api/v1/categories` | List active categories in the requested language | Public |
| `GET /api/v1/categories/:slug` | Retrieve one active category and its public catalog items, if needed by the page | Public |
| `GET /api/v1/catalog-items` | List active catalog items with pagination and optional category/filter parameters | Public |
| `GET /api/v1/catalog-items/:slug` | Retrieve one active catalog item | Public |
| `GET /api/v1/portfolio` | List published portfolio items with pagination | Public |
| `GET /api/v1/portfolio/:slug` | Retrieve one published portfolio item | Public |

A small homepage endpoint may be added if the actual page needs a combined, curated response. Add it only if it reduces unnecessary client requests without creating an oversized payload.

Business contact details and static About-page content may initially live in application configuration/content rather than requiring database tables. If the owner needs to edit these details through an admin interface later, design a managed content/settings model as part of that phase.

### 7.3 Language selection

The website supports English and Amharic. Use consistent locale codes:

```text
en
am
```

For public content endpoints, accept the requested locale through a query parameter, for example:

```text
GET /api/v1/catalog-items?locale=am
```

The backend must validate the locale, apply the agreed fallback behavior, and return localized content. Do not make the frontend send separate requests for each language.

The language-selection mechanism may later use the `Accept-Language` header, but choose one predictable precedence rule and document it in the API implementation.

### 7.4 Pagination, filtering, and sorting

Collection endpoints must not return unlimited records.

Example:

```text
GET /api/v1/catalog-items?page=1&limit=12&locale=en
```

Recommended initial behavior:

- Default page size: 12, subject to validation against the actual page design.
- Set a maximum page size to prevent unnecessarily large responses.
- Return only fields required by the listing page.
- Support filtering by category where needed.
- Support predictable sorting, such as `sortOrder` followed by a stable identifier.
- Return total counts only when the UI needs them; counting every matching record can become expensive at scale.

Cursor pagination can be introduced if the catalog or portfolio grows enough that offset pagination is no longer suitable. Avoid adding complexity before it is needed.

### 7.5 Response format

Use a consistent JSON response shape. An example collection response:

```json
{
  "data": [
    {
      "id": "example-uuid",
      "slug": "business-cards",
      "name": "Business Cards",
      "shortDescription": "Professionally printed business cards"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 12
  }
}
```

A single-resource response:

```json
{
  "data": {
    "id": "example-uuid",
    "slug": "business-cards",
    "name": "Business Cards",
    "description": "Localized description"
  }
}
```

These are illustrative contracts, not finalized field lists. Avoid returning database fields the client does not need.

### 7.6 Error response format

Use a consistent error shape:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request contains invalid data.",
    "details": []
  }
}
```

Use appropriate HTTP status codes:

- `400` — malformed request or invalid query parameters.
- `401` — authentication is missing or invalid.
- `403` — authenticated user lacks permission.
- `404` — requested resource does not exist or is not publicly accessible.
- `409` — request conflicts with the current resource state.
- `422` — semantically invalid input, if this distinction is adopted consistently.
- `429` — rate limit exceeded.
- `500` — unexpected server error.

Do not expose stack traces, SQL errors, secrets, internal paths, or sensitive implementation details in production responses. Log diagnostic details securely on the server.

## 8. Validation and backend structure

### 8.1 Zod validation

Use Zod to validate external inputs, including route parameters, query parameters, request bodies, upload metadata/file constraints, and environment variables during startup.

Keep validation schemas close to their feature/module. Infer TypeScript types from Zod schemas where useful to avoid duplicate definitions. Prisma types are useful inside the data layer, but should not automatically become public API types.

### 8.2 Suggested feature-based API modules

Illustrative structure:

```text
packages/
  api/
    src/
      app.ts
      server.ts
      config/
      middleware/
      lib/
      modules/
        categories/
          category.routes.ts
          category.controller.ts
          category.service.ts
          category.repository.ts
          category.schema.ts
        catalog/
          catalog.routes.ts
          catalog.controller.ts
          catalog.service.ts
          catalog.repository.ts
          catalog.schema.ts
        portfolio/
          portfolio.routes.ts
          portfolio.controller.ts
          portfolio.service.ts
          portfolio.repository.ts
          portfolio.schema.ts
      prisma/
        schema.prisma
        migrations/
```

This is a suggested organization, not a requirement to create empty modules for every future phase. Add a module when its functionality is implemented.

Keep responsibilities clear:

- **Routes:** Define HTTP paths and middleware.
- **Controllers:** Translate HTTP requests into application operations and responses.
- **Services:** Apply business rules and coordinate operations.
- **Repositories/data access:** Encapsulate Prisma queries where this separation is useful.
- **Schemas:** Validate external inputs.
- **Middleware:** Handle cross-cutting concerns such as authentication, authorization, rate limiting, and error handling.

Avoid unnecessary abstraction for simple read-only endpoints. The objective is clear separation, not adding layers without value.

## 9. Database performance and integrity

Performance is a mandatory project requirement, particularly because most visitors are expected to access Zuma through mobile devices.

### 9.1 Indexing

Create indexes based on actual query patterns. Likely initial indexes include:

- Unique index on `Category.slug`.
- Unique index on `CatalogItem.slug`.
- Unique index on `PortfolioItem.slug`.
- Unique composite indexes on each translation model's `(parentId, locale)`.
- Index on `CatalogItem.categoryId` for category filtering.
- Indexes supporting public visibility and ordering queries where measurements show they are useful.

Do not index every column. Indexes consume storage and add write overhead. Review query plans and production query patterns before adding more.

### 9.2 Query efficiency

- Select only fields needed for the response.
- Avoid N+1 query patterns.
- Fetch related translations and media efficiently.
- Paginate collection endpoints.
- Avoid loading full-size original images for small cards.
- Use database transactions for operations that must succeed or fail together.
- Use connection pooling appropriate to the selected hosting/database provider.
- Measure slow queries and optimize based on evidence.

### 9.3 Caching

Use caching only where it provides a measurable benefit. Public catalog, category, and portfolio data may be suitable for HTTP caching or CDN caching, provided updates and invalidation are handled correctly.

Do not introduce Redis at the beginning without a demonstrated requirement. Start with appropriate HTTP caching, CDN delivery, and efficient PostgreSQL queries.

### 9.4 Data integrity and deletion

Define foreign-key behavior deliberately. Do not cascade-delete important business history unintentionally. Public catalog and portfolio content may be deactivated or unpublished instead of physically deleted when preserving references is useful.

For future order and payment records, retain historical item descriptions, agreed prices, and other relevant transaction details as snapshots where appropriate. Do not rely on the current catalog item remaining unchanged to explain an old order.

## 10. File and image storage

Store media files outside PostgreSQL. The database should store metadata and references to the selected storage provider.

The implementation must account for allowed file types and verified MIME types, maximum file sizes, secure upload authorization, unique storage keys, public versus private access, image resizing/compression, responsive image variants, modern formats such as WebP or AVIF where supported, CDN delivery, and cleanup of abandoned or unreferenced files.

Phase 1 primarily needs optimized public images for the catalog and portfolio. Phase 2 will introduce customer artwork uploads, which require a separate security and access-control design. Do not make customer-uploaded artwork publicly accessible by default.

The storage provider and exact upload limits remain undecided.

## 11. Security requirements

- Keep database credentials and secrets in environment variables; never commit them to source control.
- Use a least-privilege database account for the running application.
- Validate and normalize external inputs.
- Use Prisma's parameterized query patterns; do not construct unsafe raw SQL from user input.
- Enforce authorization in backend middleware/services.
- Apply rate limiting to sensitive or abuse-prone endpoints.
- Configure CORS for actual frontend origins rather than allowing every origin by default.
- Use HTTPS in production.
- Avoid exposing private records or internal storage locations.
- Keep dependencies updated and review security advisories.
- Do not log passwords, authentication tokens, private artwork URLs, or other sensitive information.
- Plan backups and test restoration before production data becomes important.

Authentication details and the full threat model should be completed in the system architecture/security design before customer accounts are released.

## 12. Testing requirements

- **Schema/migration checks:** Confirm migrations apply cleanly to a fresh database and an existing development database.
- **Validation tests:** Check valid and invalid parameters, bodies, and locale values.
- **Service tests:** Test business logic independently where appropriate.
- **API integration tests:** Verify status codes, response shapes, pagination, language selection, and public visibility rules against a test database.
- **Authorization tests:** When protected endpoints are introduced, verify anonymous users and customers cannot access admin-only operations or another customer's records.
- **Performance checks:** Measure representative endpoints with realistic data volumes and mobile network constraints.
- **Regression tests:** Ensure later phases do not break Phase 1 public endpoints.

Use test data that resembles realistic catalog and portfolio sizes. Do not use production customer information in test environments.

## 13. Implementation sequence

### Before Phase 1 implementation

1. Confirm the final Phase 1 page/content requirements in the UI design.
2. Create the initial Prisma schema for categories, catalog items, translations, media metadata, and portfolio content that Phase 1 actually needs.
3. Configure PostgreSQL and Prisma migrations.
4. Add seed data for development, including representative English and Amharic content.
5. Implement public read endpoints with validation, pagination, and consistent response/error handling.
6. Add database/API integration tests.
7. Measure endpoint and page performance using realistic data.

### During Phase 1

- Adjust fields and relationships only when confirmed content requirements need them.
- Keep migrations small, reviewed, and committed.
- Add indexes based on query patterns and measurements.
- Keep API payloads focused on each mobile-first page.
- Optimize image delivery and caching.

### Before Phase 2

Design and approve the customer, authentication, order, customization, upload, quotation, approval, and tracking models and workflows. Add their schema and API through migrations and feature modules.

### Before Phase 3

Design and approve owner-facing administration, cash payment records, production management, pickup/delivery operations, and reporting. Implement the exact business rules before finalizing related tables and endpoints.

## 14. Open decisions

| Decision | Current status |
|---|---|
| Exact product and service catalog | To be confirmed |
| Product-specific customization fields | Phase 2 design |
| Pricing and quotation calculation | To be confirmed before ordering |
| Order and production status transitions | Phase 2/3 design |
| Customer registration and authentication details | Phase 2 design |
| Artwork file types, limits, and retention | Before Phase 2 uploads |
| Cash payment recording and balance workflow | Phase 3 design |
| Pickup and delivery rules and charges | Phase 2 design |
| Media storage provider | Not selected |
| Hosting provider and connection-pooling configuration | Architecture/deployment design |
| Dynamic editing of About/contact content | Decide based on owner requirements |
| Whether portfolio entries require multiple images | Confirm during UI/content design |

These are not blockers to defining the initial database and API direction. They are boundaries that prevent unsupported business assumptions.

## 15. Acceptance criteria for the initial implementation

The initial database/API foundation is ready for Phase 1 when:

- PostgreSQL and Prisma are configured and working.
- The initial schema represents only confirmed Phase 1 content needs.
- English and Amharic content can be stored and retrieved consistently.
- Catalog categories and items can be retrieved efficiently.
- Published portfolio content can be retrieved efficiently.
- Public endpoints expose only active/published content.
- Collection endpoints have validated pagination and bounded response sizes.
- Request validation and consistent error handling are in place.
- Migrations are committed and reproducible.
- Relevant constraints and indexes are present.
- API integration tests cover the public endpoints.
- Performance has been measured and reviewed with mobile use in mind.

---

**Document maintenance:** Update this document as decisions are confirmed during architecture and implementation. When a deferred business workflow is agreed, record its requirements here before implementing its database schema and API.
