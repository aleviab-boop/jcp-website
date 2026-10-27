# Content audit and rewrite priorities

Audit date: 26 October 2026. Scope: repository source and the anonymous public-content snapshot in `local-review/data/public-content.json` (captured 26 October 2026). Preserve the existing theme, visual hierarchy and components. This document changes no application content or production records.

Default audience: enterprise retail leaders, commerce operations teams and technology buyers evaluating a connected storefront, store, catalog and fulfillment platform. This is inferred from existing positioning, not validated by sales interviews. Priorities reflect buyer usefulness, clarity and evidence risk; no traffic, keyword-volume or conversion data was supplied. No product-marketing context file was found in the repository or parent workspace.

The user has approved a whole-site content revamp and supplied `https://aria.fynd.com` and `https://glass.jiocommerce.io` as reference sources. Those sources are being examined separately. The coordinating review reports that Glass is marked internal/confidential; its supported product-family descriptions can guide factual research, but internal metrics, rollout dates and security internals must not be copied into public pages. Carry permitted findings into the source register before rewriting. A feature documented for Fynd or an Aria product is not automatically a JCP capability, commercial entitlement or deployed customer result: record the product, owner, context and explicit connection to JCP. Update: the user subsequently confirmed that the full Fynd portfolio is also JCP and authorized JCP naming. Use that scope for the portfolio; deployment status, evidence and contractual inclusion still need to be accurate.

## Decisions to make first

1. Give each buyer question one primary URL. Consolidate duplicate `/landing/` content before adding more product pages.
2. Separate approved product capabilities, customer outcomes, platform-wide scale and illustrative dashboard data. They currently appear together without consistent scope or attribution.
3. Retain the existing design while rewriting sections around concrete operations: who uses a capability, what inputs it needs, what happens, what exceptions require intervention, and where proof is available.
4. Establish one approved explanation of **JioCommerce / Jio Commerce / JCP / Fynd** and the operating legal entity. The About page currently says both “powered by Fynd” and “built and operated by Fynd (Shopsense Retail Technologies).” Confirm that relationship before reusing it across search-facing answers.

## Prioritized existing-page matrix

| Priority | Existing page / evidence | Rewrite job | Why it comes first |
|---|---|---|---|
| P0 | Published `/landing/*`; snapshot `content.getDynamicPage` records; `client/src/pages/DynamicLandingPage.tsx` | Inventory and retire, redirect or rewrite imported promotional pages; consolidate hero-only copies using the mapping below. Preserve a copy for review before removing records. | Competing product identities and duplicate destinations undermine the intended JioCommerce story. |
| P0 | `/`, `client/src/pages/Home.tsx` | Lead with audience + platform scope; retain current modules but replace unsupported superlatives with concrete workflows. Add scope/date/source to approved metrics and link proof cards to customer stories. | Primary entry point repeats platform claims throughout the buyer journey. The “78 Channels Live” card also says “68 live · 5 pilot · 5 build,” an internal inconsistency at lines 4980–4983. |
| P0 | `/pricing`, `client/src/pages/Pricing.tsx:81` | Explain quote inputs, modules, implementation scope, third-party costs and what an evaluation includes. Align metadata with the existing guided proof-of-concept answer. | Metadata promises a “free trial”; FAQ describes a qualified enterprise proof of concept. Current cards all say “Custom,” so buyers need the process and boundaries. Do not invent prices or package entitlements. |
| P0 | `/case-studies` and four existing child stories; `CaseStudies.tsx`, `CaseStudyJioMart.tsx`, `CaseStudyTira.tsx`, `CaseStudyAjio.tsx`, `CaseStudyNetmeds.tsx` | Use challenge → deployed scope → workflow → measured result → period/baseline → limitations. Label animated dashboard counters and feeds as illustrative. Add source/approval for quotations. | These pages should substantiate claims on commercial pages; current rotating sample figures are not proof of live customer performance. |
| P0 | `/ai-commerce-engine`, `/ai-for-commerce`, `/platform/agentic-commerce`; corresponding page files | Define separate intents: AI capabilities overview; operational AI use cases; agent execution, supervision and controls. Add prerequisites, data boundaries and human review. | Three overlapping promises need distinct buyer answers. AgenticCommerce claims cross-brand learning; AICommerceEngine includes named executive testimonials requiring attribution evidence. |
| P1 | `/order-management-system`, `OrderManagement.tsx:9` | Replace “leading / best” language with order lifecycle, routing constraints, split orders, exceptions, returns and integration responsibilities. Cite any retained speed/cost numbers. | High-intent product page currently leads with generalized 20% cost and 35% speed outcomes. Keep `/order-routing` focused on decision rules, not another OMS overview. |
| P1 | `/professional-services`, `ProfessionalServices.tsx:13` | Explain discovery, configuration, migration validation, testing, cutover and support ownership; distinguish example planning stages from guaranteed duration. | “6 weeks Avg Go-Live,” “0 Failed Implementations” and broad migration promises need evidence; FAQ also describes 6–8 weeks or 3–6 months. |
| P1 | `/modular-api`, `/architecture`, `/platform/composable-commerce`; corresponding files | Explain supported integration contracts and responsibility boundaries; give verified documentation destinations and an example integration flow. | “View API Docs” currently leads to `/contact-us`; APIs, SDKs, latency and lock-in promises require documentation. Label a contact CTA as a request, not a docs link. |
| P1 | `/global-commerce`, `/solutions/global-expansion`; `GlobalCommerce.tsx`, `GlobalExpansion.tsx` | Keep the former capability-specific (currency, catalog, payments, localization); make the latter a market-entry operating plan. Confirm supported regions per capability. | Substantial overlapping intent; avoid creating a third global-commerce page. Blanket compliance and country-coverage claims need scoped evidence. |
| P1 | `/about-us`, `AboutUs.tsx:59` and `:158` | State entity, product relationship, audience and approved company history once; link to public corporate evidence. | Gives people and answer engines an unambiguous organization/product definition. |
| P1 | `/blog/*`; snapshot `content.getBlogPost` | Expand the checkout article into a practical diagnostic; complete or clearly identify the Fynd Horizon item as a short announcement. Add named reviewer, review date and sources to technical material. | Checkout article body has approximately 141 regex-counted words; Fynd Horizon 38. These are body-field counts, not total rendered page words, and brevity alone is not a ranking diagnosis. |
| P2 | Remaining catalog, warehouse, transport, POS, inventory and fulfillment pages | Replace repeated broad benefit lists with a specific workflow, exceptions, configuration needs, related modules and evidence. | Improve depth systematically after the main commercial journey is consistent. Do not add arbitrary word-count padding. |

## Duplicate and competing destinations

The snapshot contains **22 published dynamic landing pages**. Ten have `sectionsJson: null`, leaving a hero/CTA-style destination instead of differentiated detail. These are actual parallel URLs, not proof of search-index inclusion or search cannibalization.

| Competing dynamic URL | Existing primary destination to retain |
|---|---|
| `/landing/ai-commerce-engine` | `/ai-commerce-engine` |
| `/landing/catalog-management` | `/catalog-management` |
| `/landing/ecommerce-solutions` | `/ecommerce-solutions` |
| `/landing/global-expansion` | `/solutions/global-expansion` |
| `/landing/hyperlocal-commerce` | `/solutions/quick-commerce` |
| `/landing/in-store-commerce` | `/in-store-commerce` |
| `/landing/marketplace-scale` | `/solutions/marketplace` |
| `/landing/omnichannel-retail` | `/solutions/omnichannel-retail` |
| `/landing/order-management` | `/order-management-system` |
| `/landing/warehouse-management` | `/warehouse-management` |

Additional published imports needing editorial decisions:

- `/landing/woocommerce-com` and `/landing/woocommerce-com-` repeat WooCommerce positioning and its customer outcomes under JioCommerce navigation. Their `sourceUrl` values differ only by a trailing slash.
- `/landing/www-shopify-com-blog`, `/landing/www-shopify-com-retail`, `/landing/www-bigcommerce-com-blog`, `/landing/www-bigcommerce-com-articles` reproduce other vendors' content positioning. These are not clearly framed original comparisons. Do not reattribute their metrics to JioCommerce.
- `/landing/www-jiocommerce-io`, `/landing/www-jiocommerce-io-blog` and `/landing/www-jiocommerce-io-editions` overlap `/`, `/blog` and `/editions`. The editions import has zero sections; the blog import contains one subscription CTA item.
- `/landing/fynd-com-blog`, `/landing/platform-fynd-com`, `/landing/www-jiocommerce-io-resources` need an explicit relationship/usefulness decision rather than automatic publication from a source URL.

`client/src/App.tsx:228` also exposes same-component aliases: `/about` and `/about-us`; `/contact` and `/contact-us`; `/editions-2026` and `/editions/2026`; `/privacy` and `/privacy-policy`; `/terms` and `/terms-and-conditions`. Choose one destination per pair and align navigation, redirects and canonical URLs. The existing `useSEO` hook sets title/description/keywords, not canonical URLs. Actual indexing and backlink impact require separate search-console evidence.

## New pages worth creating

All suggested paths were checked against `client/src/App.tsx` and snapshot dynamic slugs. These are proposed editorial briefs, not claims of search demand. Start with the first three; add industry pages when their source material is ready.

| Priority / new path | Reader question and title | Intent / format | Minimum useful content and links |
|---|---|---|---|
| P1 `/resources/commerce-platform-evaluation` | “How should an enterprise retailer evaluate a commerce platform?” | Consideration; searchable evaluation guide, shareable RFP checklist | Requirements matrix for channels, catalog, orders, integrations, operations and support; questions and demo acceptance criteria. Link `/products`, `/architecture`, `/pricing`. Distinct from product feature marketing. |
| P1 `/resources/commerce-migration-plan` | “What should our replatforming plan include?” | Implementation; searchable planning guide | Data inventory, dependencies, reconciliation checks, pilot scope, rollback decision, operational ownership. Link `/professional-services`, `/modular-api`. Explain a planning process without inventing JCP duration guarantees. |
| P1 `/resources/commerce-integration-planning` | “How do ERP, POS, OMS and storefront systems connect?” | Technical consideration; searchable checklist | System of record, data ownership, sync direction, failure recovery and sign-off questions. Link `/architecture`, `/modular-api`, `/inventory-aggregation`. Do not invent endpoint names, SDK support or connector availability. |
| P1, evidence-dependent `/trust-center` | “What assurance information can our security team review?” | Decision; assurance index | Named assurance owner, reviewed controls, scope/date of available reports, data-processing information and request process. Publish only verified statements. This is distinct from `/privacy-policy` and the current `/status` page. |
| P2 `/industries/fashion-apparel` | “How do fashion retailers manage variants, stores and returns together?” | Consideration; industry workflow page | Size/color inventory examples, split fulfillment, assisted selling and returns; link `/catalog-management`, `/solutions/omnichannel-retail`, approved AJIO story. Distinct from another generic omnichannel page. |
| P2 `/industries/beauty-personal-care` | “How can beauty retailers connect discovery, catalog and store experiences?” | Consideration; industry workflow page | Product-attribute quality, discovery workflows, store availability and merchandising operations; link AI/catalog pages and approved Tira story. Avoid clinical efficacy or unverified personalization results. |

Do not create fresh generic pages for B2B, quick commerce, marketplace, omnichannel, global expansion, composable commerce or agentic commerce: those routes already exist.

## Evidence register before copy approval

Existing repository text demonstrates that a claim is published; it does not establish that the claim is true.

| Claim family | Current evidence location | Required substantiation / editorial action |
|---|---|---|
| Scale: 700K orders/day, 100+ brands, 200M customers, 78 channels | `Home.tsx:1300`, `:1401`, `:4980` | Approved period, definitions and scope. Resolve 78 labeled live versus 68 live + 5 pilot + 5 build. Do not confuse customer counts with active users. |
| Conversion, fulfillment and AI outcomes | `Home.tsx:2705`, `:2734`, `:2755`; `OrderManagement.tsx:11` | Customer/cohort, baseline, period, measurement method and attribution. Distinguish measured test results from general product promises. |
| Named customer testimonials | `AICommerceEngine.tsx:497` and surrounding testimonial data | Quote approval, speaker identity/role at time, original statement and metric source. Rewrite as unattributed product explanation if evidence cannot be supplied; never invent speakers. |
| SOC 2 Type II / PCI DSS Level 1 / GDPR | `Home.tsx:2762`, `:4623`; `GlobalCommerce.tsx:28` | Report/certificate, legal entity, covered services, validity period and approved phrasing. Do not imply universal certification or automatic customer compliance. |
| API protocols, SDKs, 200+ endpoints, <50ms latency, rate limits | `ModularAPI.tsx:13`, `:49`, FAQ | Current technical docs, supported versions and benchmark conditions. Phrase unverified capabilities as evaluation questions, not features. |
| Countries, currencies, languages, residency | `GlobalCommerce.tsx:15`, `:49` | Supported capability-by-region matrix and operating constraints; distinguish platform configuration from legal/regulatory advice. |
| 100+ implementations, six-week average, 98% CSAT, zero failures | `ProfessionalServices.tsx:13`, `:40` | Cohort, time range, survey definition and documented delivery history. Remove absolutes without defensible scope. |
| “All Systems Operational” and 30-day uptime | `Status.tsx:7`, `:43`, `:105` | A real monitoring source and time window; hardcoded status arrays are not operational evidence. |
| Plans, SLAs and evaluation terms | `Pricing.tsx:8`, `:81`, pricing FAQ | Approved commercial packaging and eligibility; align advertised free trial with actual evaluation offer. |

## Editorial structure and sequence

Whole-site rollout, including pages beyond the initial rewrite priorities:

| Wave | Existing areas covered | Required editorial outcome |
|---|---|---|
| 1 — identity and buying journey | Home, About, Products, Solutions, Pricing, Contact, Demo | Consistent JCP definition, buyer routing, scoping questions, evaluation expectations and approved claims. Keep forms and theme intact. |
| 2 — commerce products | Ecommerce, In-Store, OmniPOS, OMS, Order Routing, Pick & Pack, Catalog, Warehouse, Transport, Marketing & Promotions, Multi-Storefront | Each page owns one operational job, workflow, exceptions, dependencies and links to adjacent modules. Verify Aria/Glass applicability per module. |
| 3 — architecture and ecosystem | Modular API, Architecture, Channels, Extension Ecosystem, Composable Commerce, Professional Services | Verified capabilities and documentation destinations; distinguish native features, integrations, configurable behavior and services. |
| 4 — solution depth | Inventory Aggregation, Global Commerce, Supply Chain Logistics, Cart & Checkout, Returns & Refunds, Fulfillment Optimization, Abandoned Cart, Endless Aisle; B2B, Omnichannel, Marketplace, Quick Commerce, Global Expansion | Explain distinct use cases and handoffs. Consolidate broad overlaps without losing specialized buyer answers. |
| 5 — AI and product adjacency | AI for Commerce, AI Commerce Engine, Agentic Commerce, Co-Pilot, Influencer Intel | Clear product relationship, supported operations, data inputs, human controls and evidence. Do not treat adjacent ecosystem products as bundled JCP features. |
| 6 — proof and knowledge | Case Studies and four child stories; Blog and eight published posts; Editions 2024/2025/2026, update log | Review scope/date/source; distinguish release history from current availability; attribute imported update material. Preserve original release dates when editing history. |
| 7 — new resources and industries | Six proposed new paths above, plus a navigable resource index if needed | Publish useful decision/implementation content; source capabilities before creating industry-specific feature claims. |
| 8 — operational and editorial boundaries | Status, Privacy, Terms, unsubscribe; aliases and `/landing/*`; public design/section showcases | Status must reflect real evidence; legal wording requires an authorized source and should not be inferred from marketing references. Separate utility/showcase/admin material from the commercial content map and resolve duplicate URLs. |

This rollout includes editorial review of every public page family. It does not authorize changing legal obligations, publishing external content, deleting records or redesigning components.

Use four connected content pillars: **unified retail operations** (omnichannel → inventory/OMS/store); **commerce architecture and migration** (architecture → API/integration planning/migration); **AI for retail workflows** (AI overview → supervised agent operations → approved case evidence); **enterprise evaluation and proof** (evaluation guide → pricing/services → case studies/trust material).

For each rewritten page retain the visual system and use its existing sections for: a direct definition, audience/problem, workflow, scope/dependencies, evidence, specific buyer questions and the next useful destination. A statistic should carry its source and period beside the statement, not only in a distant disclaimer. Keep primary answer text consistent between the hero, metadata, visible FAQ and structured data.

Sequence: resolve imported/duplicate pages and claims → rewrite home/pricing/proof → deepen OMS/AI/architecture/services → publish the three planning resources → add industry detail backed by customer material. Measure organic entry pages, qualified inquiries and navigation into product/proof pages once analytics access exists; no performance baseline or expected uplift is asserted here.
