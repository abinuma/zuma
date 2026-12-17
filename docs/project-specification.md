# Zuma Printing and Advertising — Project Specification

**Document:** Project Specification  
**Project:** Zuma Printing and Advertising Website and Management System
**Business name:** Zuma Printing and Advertising (Zuma)
**Status:** Initial project specification  
**Version:** 1.0  
**Last updated:** December 15, 2026

---

## 1. Project Overview

Zuma Printing and Advertising is a printing business with an existing physical shop. This project will develop a modern, responsive website and an online system to support the business's public presence, customer interactions, order handling, and administrative operations.

The project will be delivered in three planned phases:

1. **Business Website** — establish Zuma's online presence and introduce its services.
2. **Ordering System** — enable customers to register, submit orders and quotation requests, upload artwork, and track their orders.
3. **Admin Management** — provide the business owner with tools to manage products, customers, orders, quotations, designs, payments, production, fulfillment, and reports.

The public-facing website is the first priority. Ordering and administrative functionality will be introduced in later phases. However, the architecture, data model, and technical foundations must be planned from the beginning so that later phases can be added without unnecessary restructuring.

## 2. Project Vision

The goal is to provide Zuma with a professional digital presence and a practical system that improves how customers discover its services and how the business manages its work.

The website should first communicate what Zuma does and demonstrate the quality and range of its printing services. It should then grow into a system through which customers can interact with the business and the owner can manage day-to-day operations.

The system must be designed and developed with **mobile-first development and performance/speed as mandatory priorities throughout the entire project lifecycle**. Zuma expects almost all website visitors and customers—approximately 99%—to access the system using mobile devices. This is the business's current planning estimate and should be validated with real usage analytics after launch. Regardless of the eventual measured percentage, mobile users are the primary audience and must receive the best-supported experience.

Mobile-first is a foundational product and engineering principle, not simply a requirement that the website should also fit on a phone. Requirements, information architecture, UI/UX, frontend implementation, asset delivery, API design, testing, deployment, monitoring, and maintenance must prioritize mobile users and the performance constraints they may face. Desktop and tablet experiences must also be supported through responsive enhancement, without compromising the mobile experience.

Performance is not a final optimization task. It must influence requirements, architecture, technology choices, implementation, design, testing, deployment, monitoring, and ongoing maintenance.

## 3. Business Information and Scope

### 3.1 Business identity

- **Business name:** Zuma Printing and Advertising.
- **Physical presence:** Zuma operates from a physical shop.
- **Existing logo:** Available.
- **Brand colors:** White and green.
- **Website languages:** Amharic and English.

The visual design should use Zuma's existing logo and white-and-green brand identity consistently. The interface must support both Amharic and English, including appropriate typography, text direction where applicable, and layouts that remain usable across both languages.

The exact shop address, opening hours, contact details, map presentation, and other business information will be confirmed during content collection and UI planning. They should not be invented in this specification.

### 3.2 Services and products

Zuma provides printing and related design services. Examples discussed include:

- T-shirts
- Banners
- Business cards
- Stickers
- Posters
- Mesh
- Certificates
- Invitation papers and cards
- Flyers
- Brochures
- Graphic design services

This is an illustrative list, not a fixed or exhaustive catalog. Zuma may offer additional products or services, and the system must allow the catalog to grow over time.

Detailed product specifications, customization fields, pricing rules, and product-specific order forms are intentionally deferred to the product and system design stages.

### 3.3 Intended users and roles

The system has exactly two application roles:

- **CUSTOMER:** A customer who uses customer-facing functionality, including account features and ordering capabilities introduced in Phase 2.
- **ADMIN:** The business owner, who is the only intended user of the admin dashboard.

There are no separate system roles for designers, production workers, delivery personnel, or other staff in the current scope. The owner uses the ADMIN account to manage the business through the dashboard.

Public visitors may browse the Phase 1 website without registering. Customer registration and authentication will be introduced in Phase 2.

Admin access must be protected. Public registration must never allow a user to assign themselves the ADMIN role.

## 4. Project Objectives

The project has the following objectives:

1. Establish a professional online presence for Zuma.
2. Present the business, its printing services, and examples of completed work.
3. Make it easy for visitors to find business information and contact Zuma.
4. Provide a foundation for customers to submit orders and quotation requests online.
5. Allow customers to upload artwork and request graphic design services.
6. Give customers visibility into their orders and relevant progress updates.
7. Give the business owner a centralized interface for managing business operations.
8. Support the addition of products and services without requiring major code changes.
9. Maintain a secure, reliable, maintainable, and scalable application appropriate to the business.
10. Make fast loading, responsive interactions, and efficient use of network and device resources mandatory quality requirements.

## 5. Development Phases and Functional Scope

The following three-phase roadmap is the agreed development plan. The phase boundaries describe the intended release sequence; they do not mean that the system's architecture should be designed independently for each phase.

### Phase 1 — Business Website

**Objective:** Establish the printing house's online presence and showcase its products and services.

#### Functional scope

- Homepage and business introduction.
- Printing services catalog.
- Product categories and details.
- Portfolio/gallery of previous printing projects.
- About Us page.
- Contact page.
- WhatsApp integration for customer communication.
- Responsive design for mobile, tablet, and desktop.
- Amharic and English language support.
- Use of Zuma's existing logo and white-and-green brand identity.

The website should present the business clearly and make its services and contact channels easy to discover. The catalog should be capable of representing a changing range of products and services rather than assuming that the initial examples are the complete offering.

**Deliverable:** A complete public-facing business website.

### Phase 2 — Ordering System

**Objective:** Enable customers to interact with Zuma online and submit and follow up on service requests.

#### Functional scope

- Customer registration and authentication.
- Customer profile management.
- Product customization.
- Direct order submission.
- Design and artwork uploads.
- Graphic design service requests.
- Quotation requests and responses.
- Customer design approval.
- Order history and tracking.
- Pickup and delivery selection.

Detailed workflows, product-specific customization, quotation rules, file restrictions, order status definitions, and delivery arrangements will be specified during the relevant design work. They should be based on Zuma's actual business process rather than assumed prematurely.

### Phase 3 — Admin Management

**Objective:** Provide the business owner with a centralized dashboard for managing customer and business operations.

#### Functional scope

- Admin dashboard and analytics.
- Product and category management.
- Pricing and customization management.
- Customer management.
- Order management.
- Quotation management.
- Design request management.
- Payment records and tracking.
- Production status management.
- Pickup and delivery management.
- Sales and revenue reports.

The admin dashboard is for the business owner only in the current scope. The ADMIN role is not intended to represent separate staff accounts.

### 5.4 Payments

The system will **not integrate an online payment gateway or any other online payment service** in the planned scope.

Customers will pay the business directly using cash. The admin system may record payment information, such as the amount received, date, related order, and outstanding balance, to support payment tracking and business reporting. Recording a payment in the system does not mean that the system processes or transfers money.

The precise payment-recording workflow will be defined during system design.

## 6. Performance and Speed — Mandatory Project Requirement

### 6.1 Priority

Performance is a core requirement and must be considered in every phase of the project, from initial documentation and requirements analysis through architecture, development, testing, deployment, monitoring, and maintenance.

The system must not be designed merely to function correctly. It must deliver its functionality efficiently, load quickly, respond promptly, and work well on mobile devices and slower or less reliable internet connections.

Performance decisions must be deliberate and evidence-based. Avoid unnecessary dependencies, excessive JavaScript, oversized assets, inefficient queries, unnecessary network requests, and architectural complexity that does not provide sufficient value.

### 6.2 Mobile-first development principle

Mobile-first development is a mandatory project-wide principle because Zuma expects approximately 99% of its users to access the website through mobile devices. This estimate is a planning assumption supplied by the business and should be checked against actual analytics after launch.

This principle means:

- Begin UI/UX work with mobile page layouts, navigation, content hierarchy, and customer journeys.
- Implement and test the mobile experience before expanding layouts for tablets and desktops.
- Prioritize the information and actions mobile visitors need most, including discovering services, viewing work, and contacting Zuma.
- Make controls comfortable to use with touch, with readable text and forms that minimize unnecessary typing.
- Optimize images, fonts, scripts, and other assets for mobile download sizes and device capabilities.
- Avoid desktop-first patterns that become cramped, difficult to navigate, or unnecessarily heavy on phones.
- Ensure responsive enhancements for larger screens do not add unnecessary JavaScript or slow down mobile delivery.
- Evaluate the actual mobile experience on representative devices and mobile network conditions throughout development and after release.

**Mobile-first is not satisfied merely by making a desktop website responsive at the end.** Mobile must guide the initial design and implementation decisions, and remain the primary experience during testing and maintenance.

### 6.3 Performance principles

The following principles apply throughout the project:

- **Performance by design:** Consider the cost of each major feature, dependency, API call, database operation, and asset before implementation.
- **Mobile-first delivery:** Design and build for mobile screens and mobile interaction patterns first. Treat mobile as the primary experience, not as a smaller adaptation of a desktop design. Add tablet and desktop layouts progressively while preserving mobile usability and speed.
- **Mobile audience priority:** Plan for approximately 99% of users to access Zuma through mobile devices. Validate this estimate using analytics after launch, but do not delay or weaken mobile-first decisions while waiting for that data.
- **Mobile usability:** Prioritize readable typography, clear navigation, appropriately sized touch targets, simple forms, minimal unnecessary typing, and layouts that work well on common phone screen sizes. Avoid interactions that depend on hover or precise pointer movement.
- **Low-bandwidth awareness:** Keep pages and requests lightweight and avoid requiring large downloads for ordinary browsing. Design for variable mobile network quality, higher latency, and intermittent connectivity where practical.
- **Efficient rendering:** Avoid unnecessary client-side JavaScript, excessive component re-rendering, and expensive work on the main thread.
- **Optimized assets:** Resize and compress images, use suitable modern formats such as WebP or AVIF where supported, and serve appropriately sized images.
- **Efficient data transfer:** Return only the data needed by each screen or operation. Use pagination or other appropriate limits for potentially large collections.
- **Efficient database access:** Design appropriate relationships and indexes, avoid unnecessary queries, and prevent inefficient query patterns.
- **Caching where useful:** Apply browser, CDN, server, or application caching when it improves performance without causing incorrect or stale business data.
- **Measured optimization:** Use performance measurements and profiling to identify real bottlenecks instead of optimizing based only on assumptions.
- **No premature complexity:** Do not introduce Redis, microservices, Kubernetes, multiple databases, or other infrastructure unless measured needs justify them.

### 6.4 Web performance targets

The project should aim to meet Google's recommended **Core Web Vitals “good” thresholds at the 75th percentile**, measured separately for mobile and desktop where sufficient field data is available:

| Metric | Target |
|---|---:|
| Largest Contentful Paint (LCP) | ≤ 2.5 seconds |
| Interaction to Next Paint (INP) | ≤ 200 milliseconds |
| Cumulative Layout Shift (CLS) | ≤ 0.1 |

These are target thresholds, not guarantees that can be established by development-machine testing alone. They should be evaluated using appropriate lab tests during development and real-user field measurements after deployment.

Additional performance objectives:

- Optimize first for mobile network conditions, device capabilities, and common mobile viewport sizes.
- Keep initial page payloads and JavaScript bundles as small as reasonably possible, especially for the initial mobile page load.
- Load below-the-fold images and non-essential content only when needed.
- Avoid layout shifts by reserving appropriate space for images and other asynchronously loaded content.
- Ensure navigation and common interactions remain responsive.
- Keep API responses appropriately small and avoid unnecessary round trips.
- Measure backend and database performance, including slow requests and high-percentile latency.
- Test the experience on representative mobile devices and slower network conditions.

Exact API latency budgets, upload limits, concurrency targets, and infrastructure capacity will be defined during architecture and deployment planning after the expected workload and hosting environment are understood. They must be measurable and tested rather than guessed in this initial specification.

### 6.5 Performance across the project lifecycle

Performance must be addressed at every stage:

| Project stage | Mandatory performance consideration |
|---|---|
| Requirements and documentation | Identify performance expectations, constraints, measurable targets, and risks before implementation. |
| Architecture and technology selection | Prefer a simple, efficient architecture; evaluate runtime, database, hosting, network latency, and operational overhead. |
| UI/UX design | Follow mobile-first design: establish the mobile layouts and user journeys first, then adapt them for larger screens. Prioritize mobile navigation, readable content, touch-friendly controls, short and usable forms, and lightweight pages. Avoid unnecessarily heavy animations, oversized media, and interaction patterns that add avoidable work. |
| Development | Implement and verify the mobile experience first. Apply efficient rendering, asset optimization, responsive image delivery, code splitting where appropriate, efficient API design, and efficient database access. Ensure larger-screen layouts do not introduce regressions to mobile. |
| Code review | Review changes for unnecessary dependencies, large bundles, repeated requests, inefficient queries, and avoidable processing. |
| Testing | Include performance checks for page loading, interaction responsiveness, API latency, database queries, and realistic mobile/network conditions. |
| Deployment | Configure production builds, compression, caching, CDN delivery where appropriate, secure connections, and suitable hosting resources. |
| Monitoring | Monitor real-user web vitals, server response times, errors, resource usage, and slow database operations. |
| Maintenance | Re-test performance after significant changes, investigate regressions, update dependencies carefully, and address measured bottlenecks. |

A feature must not be considered complete solely because it works. It must also meet the project's applicable performance and usability expectations.

## 7. Technology Direction

The following technology choices have been decided as the project's current technical direction:

| Area | Technology |
|---|---|
| Customer frontend | React with TypeScript and Vite |
| Admin frontend | React with TypeScript and Vite |
| Backend runtime | Node.js |
| Backend language | TypeScript |
| Backend framework | Express.js |
| Database | PostgreSQL |
| ORM | Prisma |
| Styling | Tailwind CSS |
| Package manager | pnpm |
| Runtime request/data validation | Zod, applied at appropriate external input boundaries |
| API documentation | OpenAPI / Swagger |

TypeScript will be used throughout the application code.
The technology direction should be reviewed during architecture planning to confirm that the selected versions, configuration, hosting services, and deployment approach support the performance and operational requirements. Avoid adding libraries or infrastructure without a clear need.

### 7.1 Architecture direction

The project is expected to use a modular monorepo structure managed with pnpm so that the customer frontend, admin frontend, backend API, and shared code can be developed together while remaining logically separated.

The architecture should:

- Keep customer-facing and admin interfaces separate.
- Provide a shared backend API rather than duplicating business logic across frontends.
- Share appropriate types, schemas, and constants through a common package where useful.
- Keep business logic organized into maintainable modules.
- Establish database and API foundations early enough to support later phases.
- Avoid premature microservices and unnecessary infrastructure.
- Apply server-side authorization to protected operations; hiding a control in the frontend is not sufficient security.

The exact directory structure, API conventions, database schema, authentication implementation, and deployment topology belong in the system architecture and database/API documents.

## 8. Core Quality Requirements

### 8.1 Usability and responsiveness

- The website and system must be developed mobile-first. Mobile phones are the primary target because Zuma expects approximately 99% of its users to access the service on mobile.
- Mobile layouts and user journeys must be designed and implemented before adapting the experience to tablet and desktop screens.
- The website and system must also work well across tablets and desktop screens.
- Mobile navigation, content hierarchy, forms, buttons, and other controls must be easy to use with touch.
- Navigation and important actions must be clear and easy to use.
- Amharic and English content must be presented legibly.
- The public website should remain useful without requiring an account.
- Forms and customer workflows introduced in Phase 2 should provide clear validation and feedback.

### 8.2 Security and access control

- The system must enforce the two defined roles: CUSTOMER and ADMIN.
- Only authorized admin access may use administrative functions.
- Public users must not be able to register as ADMIN.
- Customers must only be able to access their own protected account and order information.
- Authorization must be enforced by the backend for protected API operations.
- Sensitive configuration and credentials must not be committed to source control.
- Uploaded files and user-provided input must be handled safely.
- Authentication, session/token handling, validation, and file access controls will be specified in the architecture and security design.

### 8.3 Reliability and data integrity

- Important business records, including orders, quotations, and payment records, must be stored consistently.
- Operations that modify related records must preserve data integrity.
- The system should provide clear error handling and avoid losing submitted customer information.
- Database backup and recovery arrangements must be planned before production launch.
- Deployment and maintenance procedures must support safe updates and recovery from failures.

### 8.4 Maintainability and extensibility

- Use TypeScript consistently across frontend and backend application code.
- Organize code into clear, maintainable modules.
- Keep product and service catalog management extensible.
- Avoid hardcoding business rules that are expected to change frequently.
- Document setup, architecture, API behavior, testing, deployment, and maintenance.
- Use automated checks and tests to reduce regressions as the project grows.

### 8.5 Localization

- Support Amharic and English.
- Keep user-facing text organized so translations can be maintained consistently.
- Ensure layouts accommodate the text length and typography of both languages.
- Avoid embedding user-facing text directly throughout components in ways that make translation difficult.

## 9. Content and Assets

The project will use Zuma's existing logo and brand colors. Content and UI design must be planned mobile-first: important business information, services, portfolio examples, and contact actions should be easy to discover and use on a phone. The business owner will need to provide or confirm the content and assets required for the public website, such as:

- Business introduction and About Us content.
- Service and product descriptions.
- Portfolio photographs and examples of previous work.
- Contact information and WhatsApp contact details.
- Physical shop address and location information, if to be published.
- Opening hours, if to be published.
- Amharic and English content or approval of translations.

The exact content, photographs, and business information should be verified with Zuma before publication. Placeholder content must not be presented as factual business information.

## 10. Testing and Acceptance

Testing must cover both functional correctness and performance.

### 10.1 Functional testing

- Verify public pages, navigation, and responsive layouts.
- Verify that the service catalog and portfolio display correctly.
- Verify language switching and the Amharic and English layouts.
- In Phase 2, test customer registration, authentication, profiles, uploads, quotations, orders, approvals, and tracking.
- In Phase 3, test admin access and all administrative workflows.
- Verify that customers cannot access other customers' records or admin functions.
- Verify that payment records are recorded accurately without implying online payment processing.

### 10.2 Performance testing

- Measure Core Web Vitals and page-loading performance.
- Test mobile layouts first, using common phone viewport sizes and representative real mobile devices where available.
- Test touch interactions, navigation, forms, readability, and key customer journeys on mobile.
- Test under slower and variable mobile network conditions, not only fast desktop connections.
- Inspect JavaScript bundle sizes and unnecessary dependencies.
- Measure API response times and investigate slow endpoints.
- Inspect database query performance and indexing.
- Test important workflows with realistic data volumes.
- Check for performance regressions before significant releases.

Performance testing must be repeated as the application evolves; it is not a one-time activity before launch.

### 10.3 Release readiness

A phase should be released only when its applicable functional, security, usability, and performance requirements have been tested. Production readiness also requires appropriate configuration, logging, monitoring, backups, and a documented deployment and recovery process.

## 11. Deployment, Monitoring, and Maintenance

Deployment and maintenance are part of the project scope, not activities to be considered only after development.

The final hosting providers and infrastructure configuration will be selected during deployment planning. Selection must consider:

- Latency and connectivity for the intended users, particularly users accessing the service from Ethiopia.
- Production performance and resource limits.
- Availability, reliability, and recovery options.
- Database hosting, connection pooling, and backup capabilities.
- CDN and static asset delivery options.
- Deployment simplicity, operational cost, and maintainability.
- Cold-start behavior and its effect on API response times, if applicable.

The production environment must use secure configuration and environment variables. The project should include:

- A repeatable production build and deployment process.
- Appropriate application and server logging.
- Error and availability monitoring.
- Performance monitoring, including real-user web vitals where available.
- Database backups and a tested recovery approach.
- Dependency and security updates.
- Performance regression checks after significant changes.
- A maintenance process for resolving defects and improving performance.

Monitoring should be used to identify real bottlenecks and user-facing problems. Changes to production infrastructure or application code should be evaluated for their effect on speed, reliability, and cost.

## 12. Documentation Deliverables

The project documentation will be organized as follows:

```text
docs/
├── project-specification.md
├── system-architecture.md
├── database-and-api.md
├── ui-design.md
└── testing-deployment.md
```

This document defines the overall project purpose, agreed scope, phases, technology direction, and quality requirements.

The other documents will provide the detailed technical and implementation decisions:

- **system-architecture.md:** application architecture, monorepo organization, module boundaries, authentication and authorization approach, infrastructure decisions, and key technical trade-offs.
- **database-and-api.md:** database entities and relationships, data constraints, API endpoints, request/response contracts, validation, and API conventions.
- **ui-design.md:** user journeys, page structure, layouts, responsive behavior, brand application, and Amharic/English interface considerations.
- **testing-deployment.md:** testing strategy, performance measurement, deployment configuration, monitoring, backups, release process, and maintenance procedures.

Performance requirements in this specification must be carried into the relevant detailed documents. They must not be weakened or treated as optional during implementation.

## 13. Items Deliberately Deferred

The following details are not fixed by this initial project specification and should be decided when the relevant design work begins:

- Exact product and service catalog.
- Product-specific customization fields and options.
- Pricing models and quotation calculation rules.
- Detailed order and production status transitions.
- Supported upload formats, file-size limits, and file-retention rules.
- Detailed pickup and delivery rules and charges.
- Exact payment-recording workflow.
- Notification channels and message templates.
- Exact shop address, opening hours, and published location presentation.
- Final hosting providers, infrastructure sizing, and API latency budgets.
- Detailed database schema, API contracts, and page-by-page UI designs.

These items are intentionally deferred because the current stage is to establish the project's direction and scope. They must be resolved in the appropriate design or planning stage before the affected functionality is implemented.

## 14. Definition of Project Success

The project will be considered successful when:

1. Zuma has a professional, mobile-first, responsive, bilingual public website that clearly presents its business and services, with mobile treated as the primary user experience.
2. Customers can use the later ordering features to submit and follow up on their requests.
3. The business owner can manage the supported operations through a secure admin dashboard.
4. The application is maintainable and can accommodate new products and services.
5. Customer and business data are handled securely and consistently.
6. The system is deployed with suitable monitoring, backups, and maintenance procedures.
7. Performance is measured throughout development and operation, and the application consistently works toward the agreed performance targets.

**Performance is a continuing acceptance criterion for every phase and release.** A feature or release that introduces avoidable performance problems must be investigated and corrected rather than allowing speed to become a deferred or optional concern.
