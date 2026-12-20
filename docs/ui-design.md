# Zuma Printing and Advertising — UI Design Specification

**Document:** `ui-design.md`  
**Project:** Zuma Printing and Advertising Website
**Scope:** Phase 1 — Business Website  
**Status:** Initial design specification  
**Related documents:** `project-specification.md`, `system-architecture.md`, `database-and-api.md`

---

## 1. Purpose

This document defines the user-interface and user-experience requirements for Phase 1 of the Zuma Printing and Advertising website. It provides a consistent design direction before frontend implementation begins.

It describes the website's page structure, visual identity, responsive behavior, reusable interface components, bilingual presentation, image requirements, accessibility expectations, and performance considerations.

This document is a design specification, not a finished visual design. Actual page mockups should be prepared in Figma, and the real business logo, product photographs, and portfolio images should be collected separately.

## 2. Phase 1 Scope

Phase 1 is a public-facing business website. Its purpose is to introduce Zuma, present its printing services and previous work, and make it easy for potential customers to contact the business.

### 2.1 Pages in scope

1. **Home** — Introduces Zuma, highlights key services, presents selected work, and directs visitors to contact the business.
2. **Services / Catalog** — Displays available printing products and services, organized by category.
3. **Category view** — Shows catalog items belonging to a selected category.
4. **Catalog item details** — Presents information and images for an individual product or service.
5. **Portfolio / Gallery** — Displays selected examples of completed printing and design work.
6. **About Us** — Introduces the business and its work.
7. **Contact** — Provides contact information, location details when confirmed, and contact actions such as WhatsApp.

The final navigation labels and whether some views are separate pages or sections should be confirmed during Figma design. The page list above defines the required content, not a mandatory URL structure.

### 2.2 Not part of Phase 1

The following belong to later phases and must not be presented as completed Phase 1 functionality:

- Customer registration, login, and profiles.
- Online order submission and order tracking.
- Customer artwork uploads and design approvals.
- Quotation workflows.
- Admin dashboard and catalog management interface.
- Online payments.

Phase 1 may include clear contact or WhatsApp calls to action, but these must not imply that a complete online ordering system already exists.

## 3. Design Principles

### 3.1 Mobile-first

The website must be designed for mobile screens first but this doesn't mean that tab, desktop and other screen page will not be developed. The business estimates that approximately 99% of visitors will use mobile devices; this is a planning estimate and should be validated with website analytics after launch.

Design and implementation must therefore prioritize:

- Common smartphone viewport sizes and portrait orientation.
- Clear, readable text without horizontal scrolling.
- Touch-friendly controls with adequate spacing.
- Simple navigation that works comfortably with one hand.
- Fast access to services, portfolio examples, and contact options.
- Efficient use of limited screen space.
- Good usability on slower mobile connections and less powerful devices.

Tablet and desktop layouts should progressively enhance the mobile experience rather than dictate it.

### 3.2 Clear and simple

Visitors should quickly understand what Zuma offers and how to contact the business. Avoid unnecessary decoration, complicated navigation, oversized animations, and visual effects that make the website slower or harder to use.

### 3.3 Consistent

Use a consistent visual system for colors, typography, spacing, buttons, cards, image ratios, and interaction states across all pages.

### 3.4 Content and photography first

Printing is a visual service. Real examples of Zuma's work should be more prominent and useful than generic decorative graphics. Use genuine business photographs wherever possible.

### 3.5 Performance is a design requirement

Visual decisions must account for loading speed and responsiveness. Do not introduce large background videos, oversized images, heavy animation libraries, or unnecessary visual effects.

## 4. Brand and Visual Direction

### 4.1 Brand identity

- **Business name:** Zuma Printing and Advertising
- **Existing logo:** Available; use the original logo supplied by the business.
- **Primary brand colors:** White and green.
- **Languages:** English and Amharic.

The exact green shade, secondary colors, typography, and logo variants should be sampled or confirmed from the existing logo and brand materials before the final Figma design.

### 4.2 Color system

The initial direction is a clean, white-dominant interface with green used for important actions and brand emphasis.

Define design tokens in Figma and later implement matching CSS variables or theme tokens. The final values should be selected after inspecting the logo; do not assume an arbitrary green is the official brand color.

Suggested semantic roles:

| Role | Intended use |
|---|---|
| Primary | Main brand green; primary buttons and key actions |
| Primary hover / pressed | Interactive states for primary actions |
| Page background | Main page background, generally white or a subtle neutral |
| Surface | Cards, navigation surfaces, and content panels |
| Text primary | Main headings and body text |
| Text secondary | Supporting descriptions and metadata |
| Border | Subtle separators and component outlines |
| Success / warning / error | Feedback and validation states |

Color contrast must remain readable in both languages. Do not use color alone to communicate status.

### 4.3 Typography

Choose fonts that support both Latin and Amharic (Ethiopic) characters clearly.

Typography requirements:

- Use a legible body font at mobile sizes.
- Establish a clear hierarchy for page titles, section headings, card titles, and descriptions.
- Avoid overly small text for descriptions, navigation, or contact details.
- Verify Amharic line wrapping, character rendering, and line height in the selected font.
- Prefer a small number of font weights and font files to reduce download cost.
- Use local or efficiently served font files where appropriate, and load only required weights and character subsets if available.

The final font family and type scale are to be confirmed during visual design.

## 5. Navigation and Shared Layout

### 5.1 Main navigation

The main navigation should provide access to:

- Home
- Services
- Portfolio
- About
- Contact

Include a clearly discoverable language selector for English and Amharic.

On mobile, use a compact header. If a menu is required, it must be easy to open and close, keyboard accessible, and usable with touch. Keep the most important contact action easy to find without allowing it to obstruct page content.

On tablet and desktop, the navigation may be displayed horizontally when space allows.

### 5.2 Header

The header should contain:

- Zuma logo linking to the home page.
- Main navigation or mobile menu control.
- Language selector.
- Optional primary contact action, if it fits without crowding the mobile header.

The logo must remain legible at small sizes and must not be stretched or distorted.

### 5.3 Footer

The footer should provide:

- Zuma name and a short business description.
- Links to the main pages.
- Confirmed phone number and other contact channels.
- Confirmed physical address or location information, if the business supplies it.
- Social links only for accounts that the business actually uses.
- Language-appropriate text.

Do not invent contact details, opening hours, social accounts, or an address. Add them after the business confirms the information.

## 6. Page-Level Design Requirements

### 6.1 Home page

The home page should communicate what Zuma does and guide visitors toward services, examples of work, and contact.

Recommended sections, in this order or a similarly clear order:

1. **Hero section**
   - Short, clear headline explaining the printing business.
   - Supporting sentence describing the main value or service.
   - Primary action leading to services.
   - Secondary action leading to contact or WhatsApp, once the real contact link is available.
   - A relevant, optimized photograph or composition using genuine Zuma work where possible.
2. **Featured services**
   - A small selection of important service categories or catalog items.
   - Each item should have a clear name, concise description, and relevant image where available.
   - Link to the full catalog.
3. **Selected portfolio work**
   - A preview of completed work.
   - Link to the full portfolio.
4. **Why choose Zuma**
   - Only include business strengths that Zuma can confirm. Avoid unsupported claims such as “number one” or guaranteed turnaround times.
5. **Contact call to action**
   - A clear route to contact the business.
6. **Footer**

On mobile, the hero content and primary action should be visible without requiring excessive scrolling. Avoid a very tall hero that pushes all useful information far below the fold.

### 6.2 Services / Catalog page

The catalog page should make it easy to discover what Zuma offers.

Requirements:

- Display available categories in a clear, scannable layout.
- Display catalog items with their name, relevant image, short description where appropriate, and a link to details.
- Provide a clear way to return to all categories or the full catalog.
- Use pagination or another efficient loading approach if the catalog becomes large.
- Do not display prices unless the business has confirmed that prices are fixed and suitable for public display.
- Do not imply that every item can be ordered online during Phase 1.

On mobile, category and item cards should use a compact single-column or carefully tested two-column layout. Images and text must remain readable and tappable.

### 6.3 Category view

A category view should include:

- Category name in the selected language.
- Optional category description.
- Catalog items assigned to that category.
- A clear navigation path back to the full catalog.

If a category has no published items, show a helpful empty state rather than a broken or blank page.

### 6.4 Catalog item details

An individual catalog item or service detail view should include:

- Item or service name.
- Relevant description.
- One or more optimized images, if available.
- Related category.
- A contact action for questions or inquiries.

Only show specifications, available sizes, materials, turnaround times, or prices when the business has supplied and confirmed those details. Product-specific customization and pricing rules are deferred to later requirements work.

### 6.5 Portfolio / Gallery

The portfolio should demonstrate the quality and range of Zuma's completed work.

Requirements:

- Use actual photos of completed projects supplied or approved by the business.
- Provide a consistent image presentation and sensible aspect ratios.
- Include a title and short description when useful.
- Support category or type filtering only if it can be implemented simply and the portfolio content is organized accordingly.
- Make images accessible with meaningful alternative text.
- Optimize images and load below-the-fold gallery items lazily.

Do not use stock images and present them as Zuma's own work. If genuine portfolio images are not yet available, use clearly identified temporary placeholders during development and replace them before launch.

### 6.6 About Us

The page should communicate:

- A concise introduction to Zuma Printing and Advertising.
- The business's confirmed background and services.
- Any confirmed values, experience, or differentiators.
- Relevant real photographs, if available.

Do not invent the founding date, years of experience, staff size, customer count, or business history.

### 6.7 Contact

The contact page should make it easy to reach Zuma.

Possible content, subject to confirmation:

- Business phone number.
- WhatsApp contact link.
- Email address, if used.
- Physical address and map, if supplied.
- Opening hours, if confirmed.
- Social media links, if active.

WhatsApp links must use the business's verified number and should open the appropriate WhatsApp conversation. Do not invent a phone number or use a placeholder link in production.

A contact form is optional and should only be added if the business has decided who will receive and respond to submissions. A form must provide validation, clear success and error feedback, and spam protection.

## 7. Reusable UI Components

Build the interface from reusable components where this improves consistency and maintainability.

| Component | Purpose |
|---|---|
| `SiteHeader` | Shared logo, navigation, and language selector |
| `MobileNavigation` | Compact mobile navigation menu |
| `SiteFooter` | Shared business information and page links |
| `LanguageSwitcher` | Switches between English and Amharic |
| `PrimaryButton` / `SecondaryButton` | Consistent action styles |
| `CategoryCard` | Displays a catalog category |
| `CatalogItemCard` | Displays an individual product or service |
| `PortfolioCard` | Displays a completed project |
| `SectionHeading` | Consistent section title and optional supporting text |
| `Breadcrumbs` | Shows the visitor's location in nested catalog views |
| `EmptyState` | Explains when no content is available |
| `LoadingState` | Communicates that content is loading |
| `ErrorState` | Explains a loading or request failure and offers a retry where appropriate |
| `WhatsAppContactLink` | Opens the verified business WhatsApp contact |

Component names are implementation suggestions, not mandatory names. Avoid creating abstractions for one-off elements that do not benefit from reuse.

## 8. Responsive Behavior

Use a mobile-first CSS approach. Start with the smallest supported layout and add breakpoints when the content requires them, rather than designing around device-specific model names.

The exact breakpoints should be selected during implementation and documented in the frontend design tokens. The following are test ranges, not mandatory CSS breakpoint values:

| Test range | Design expectation |
|---|---|
| Small phones (approximately 320–374 px) | No horizontal overflow; essential content and controls remain usable |
| Common phones (approximately 375–430 px) | Primary design target; comfortable reading and touch interaction |
| Large phones (approximately 431–767 px) | Use additional width without excessively stretching text |
| Tablets (approximately 768–1023 px) | Adapt grids and navigation for wider screens |
| Desktop (1024 px and above) | Use balanced content widths and wider layouts without overly long text lines |

Responsive requirements:

- No horizontal scrolling at supported viewport widths.
- Images preserve their intended aspect ratio and do not overflow containers.
- Text remains readable and does not become too wide on large screens.
- Navigation works at every supported width.
- Cards and grids adapt without awkward gaps or excessively narrow columns.
- Interactive controls remain usable with touch, mouse, and keyboard.

## 9. English and Amharic Localization

The interface must support both English (`en`) and Amharic (`am`).

Requirements:

- All user-facing interface text must come from the localization system rather than being hard-coded throughout components.
- Catalog categories, catalog items, and portfolio content should use their corresponding translation records from the API.
- The language selector should make the current language clear.
- Changing language should preserve the visitor's current page or content context when a matching translation exists.
- Provide a defined fallback when a translation is missing, preferably English as the default fallback.
- Test Amharic font rendering, line height, button sizing, navigation width, and text wrapping.
- Do not assume that translated strings have the same length as English strings.
- Use the correct language metadata on the page and appropriate accessibility labels.

The initial supported locales are `en` and `am`. Right-to-left layout is not required for these languages.

## 10. Images and Visual Assets

### 10.1 Assets to collect

Before finalizing the visual design, request the following from the business:

1. Original Zuma logo file, preferably SVG or a high-quality transparent PNG.
2. Real photographs of printing products and services.
3. Approved photographs of previous projects for the portfolio.
4. Any existing brand guidelines, if available.
5. Contact number +251964639021 and business location Hadero, Kambata,Ethiopia for the contact page.

The exact product and service catalog is intentionally not finalized in this document.

### 10.2 Asset preparation

- Prefer SVG for logos and simple vector icons.
- Use modern image formats such as AVIF or WebP where browser support and the image pipeline allow.
- Resize images to the actual display dimensions; do not send full-resolution originals to small mobile cards.
- Generate appropriate responsive image sizes.
- Specify image dimensions or aspect ratios to reduce layout shifts.
- Lazy-load images that are below the initial viewport.
- Prioritize the main hero image only when it is an important above-the-fold visual.
- Use descriptive file names and meaningful alternative text.
- Avoid large uncompressed images and unnecessary image variants.

### 10.3 Temporary assets

Temporary placeholders may be used while developing layouts. They must be clearly treated as placeholders and must not be mistaken for real Zuma products or completed work. Replace them with approved assets before launch.

## 11. Interaction and State Requirements

Every interactive element must have a clear purpose and visible state.

Define and design:

- Default, hover, focus, active, and disabled states where applicable.
- Mobile menu open and closed states.
- Language selector behavior.
- Loading, empty, and error states for API-driven content.
- Form validation and submission feedback if a contact form is included.
- Clear feedback when an action cannot be completed.

Do not use hover as the only way to reveal important information because mobile users do not have hover interaction.

Use lightweight transitions only where they improve understanding. Respect the user's reduced-motion preference.

## 12. Accessibility

The website should follow practical WCAG 2.2 AA accessibility principles.

- Use semantic page structure and correct heading order.
- Ensure sufficient text and interface contrast.
- Provide visible keyboard focus.
- Make all navigation and controls keyboard operable.
- Use descriptive link and button labels.
- Provide alternative text for meaningful images; decorative images should not create unnecessary screen-reader noise.
- Associate form labels and validation messages with their inputs.
- Do not communicate information through color alone.
- Ensure touch targets are comfortably sized and spaced.
- Test both English and Amharic content with keyboard and screen-reader navigation where possible.

## 13. Performance Requirements for the UI

Performance is a mandatory design constraint, not a final optimization task.

- Keep page layouts and components lightweight.
- Avoid autoplay video and large animated backgrounds.
- Avoid unnecessary animation and heavy third-party UI libraries.
- Load only the JavaScript required for the current page.
- Lazy-load non-critical routes or components when this provides a real benefit.
- Optimize fonts and avoid loading unused weights.
- Use responsive, compressed images with explicit dimensions.
- Lazy-load below-the-fold images.
- Avoid rendering large amounts of catalog or portfolio content at once.
- Provide skeletons or lightweight loading indicators only when they improve perceived responsiveness.
- Prevent layout shifts by reserving space for images and asynchronous content.
- Avoid unnecessary client-side state and re-rendering.

### 13.1 Core Web Vitals targets

Use Google's “good” Core Web Vitals thresholds as the target, measured at the 75th percentile when sufficient real-user data is available:

| Metric | Target |
|---|---:|
| Largest Contentful Paint (LCP) | ≤ 2.5 seconds |
| Interaction to Next Paint (INP) | ≤ 200 milliseconds |
| Cumulative Layout Shift (CLS) | ≤ 0.1 |

These are field-performance targets, not guarantees for every device or network. Test using both lab tools and real-user measurements after launch.

## 14. Figma Design Deliverables

Prepare the following Figma work before implementing the corresponding page layouts:

1. **Design foundation**
   - Confirmed logo usage.
   - Color styles and typography.
   - Spacing, grid, radius, and shadow conventions.
   - Button, input, card, and navigation components.
2. **Mobile page designs**
   - Home page.
   - Services / catalog.
   - Category view.
   - Catalog item details.
   - Portfolio.
   - About Us.
   - Contact.
3. **Wider-screen adaptations**
   - Tablet and desktop versions of the main pages.
   - Responsive behavior for navigation, cards, and image grids.
4. **Component and state designs**
   - Mobile navigation open and closed.
   - Language selector.
   - Loading, empty, and error states.
   - Interactive and focus states for key controls.
5. **Handoff**
   - Component dimensions and spacing.
   - Typography and color tokens.
   - Image aspect ratios and asset requirements.
   - Responsive notes and interaction behavior.

Start with the mobile home page and shared header/footer. Validate the visual direction before designing every remaining page. Then complete the catalog and portfolio designs, followed by the supporting pages and wider-screen adaptations.

## 15. Design and Implementation Workflow

1. Inspect the existing Zuma logo and confirm the exact brand colors.
2. Collect available business photographs, portfolio examples, and verified contact information.
3. Establish the Figma design foundation and reusable components.
4. Design the mobile home page and review it with the business owner.
5. Design the mobile catalog, category, item detail, and portfolio views.
6. Design About and Contact pages.
7. Create tablet and desktop adaptations.
8. Review English and Amharic versions for layout and readability.
9. Hand off the approved designs and assets for React implementation.
10. Compare the implementation against the Figma designs at representative viewport sizes.
11. Test on an actual mobile phone and on a slower mobile connection.
12. Measure performance and correct issues before launch.

## 16. Design Review Checklist

### Content and brand
- [ ] Existing Zuma logo is used correctly.
- [ ] Final brand colors are confirmed from the logo or business owner.
- [ ] No unverified business claims or contact details are shown.
- [ ] Real portfolio work is used, or temporary placeholders are clearly identified.

### Mobile usability
- [ ] Mobile layouts are designed before wider-screen layouts.
- [ ] No horizontal overflow occurs at tested phone widths.
- [ ] Navigation and language selection are easy to use.
- [ ] Text and controls are readable and touch-friendly.
- [ ] Important services and contact actions are easy to find.

### Localization
- [ ] English and Amharic layouts are both reviewed.
- [ ] Fonts render Amharic characters correctly.
- [ ] Longer translated text does not break the layout.
- [ ] Missing translations have a defined fallback.

### Accessibility and interaction
- [ ] Keyboard focus is visible.
- [ ] Interactive controls have clear labels and states.
- [ ] Images have appropriate alternative text.
- [ ] Contrast and touch target usability are checked.
- [ ] Loading, empty, and error states are designed.

### Performance
- [ ] Images are sized and compressed appropriately.
- [ ] Below-the-fold images are lazy-loaded.
- [ ] Fonts and visual effects are kept lightweight.
- [ ] Layout space is reserved for images to reduce layout shifts.
- [ ] The design avoids unnecessary scripts, video, and animation.

## 17. Decisions Deferred

The following details are intentionally left for later confirmation or design:

- Exact catalog categories and complete product/service list.
- Product-specific options, sizes, materials, and customization.
- Whether public prices will be displayed.
- Final page copy and business story.
- Exact brand color values and font family.
- Confirmed business address, phone number, opening hours, and social accounts.
- Whether a contact form is needed.
- Exact Figma layouts, component dimensions, and breakpoints.
- Final image inventory and image storage/delivery approach.

These items should be confirmed when the relevant design or implementation work begins. Do not invent business information to fill these gaps.

---

**End of document**
