# Dedicated portfolio products

Delivered locally on 26 October 2026. No external publication.

## Pages

Twenty portfolio entries previously linked straight to Contact Us. They now have independent routes:

- Plan: `/products/retailvista`, `/products/retailjarvis`, `/products/ai-marketing`, `/products/customer-platform`.
- Buy & Make: `/products/create`, `/products/horizon`, `/products/impetus`.
- Sell: `/products/storeops`, `/products/kiosk`, `/products/granary`, `/products/swapeasy`.
- Shared capabilities: `/products/konnect`, `/products/kaily`, `/products/pixelbin`, `/products/glamar`, `/products/asset-lifecycle`, `/products/academy`, `/products/autri`, `/products/boltic`, `/products/ratl`.

Existing product routes remain linked. The Products directory includes all 29 portfolio entries with text search, retail-stage filters, a result count and a resettable empty state. Portfolio overview and section cards link directly to the products.

## Page content and design

Each new product has a direct product-specific headline, audience information, a substantial overview, four capabilities, three workflow steps, three use cases, three FAQs and related next steps. A labeled illustrative workflow makes the product journey visible without presenting a mockup as a real software screen. Pages preserve the Jio font, navy/blue palette and shared navigation.

Content was adapted from all 20 individual Aria dossiers; see sources/aria.md. Review excluded internal economics, private accounts, unsupported proof metrics, pricing and certification claims. The raw authenticated source cache was moved outside the repository after review.

## Search and discovery

New products have canonical metadata, sitemap entries and four-level breadcrumbs. Contextual links come from the product record. Route graph tests cover real directory and portfolio cards, in addition to related links. Unknown or nested product URLs return 404/noindex. This does not change the previously documented limitation that the React body is client-rendered.

## Verification

Production build, typecheck and all 77 focused SEO, discovery and analytics tests passed. The repository has no lint script; `git diff --check` passed. Browser checks covered all 20 products at 1440px and 390px (40 page/viewport combinations), directory search/filter/reset/navigation at both sizes, and three compact 360px views. Checks included HTTP status, a single correct H1, canonical, breadcrumbs, three valid related links, no horizontal overflow, no browser errors, local GA exclusion, anchor navigation and keyboard-operated FAQs. An unknown product path returned 404/noindex.

Visual evidence and machine-readable results: local-review/product-expansion/. The preview remains http://localhost:3101/products. Forms are read-only in this preview; production GA receipt and live crawl verification still require deployment/access described in traffic-and-analytics.md.
