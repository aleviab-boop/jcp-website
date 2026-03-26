# JioCommerce Website TODO

## Phase 2: Database & Dependencies
- [x] Write full database schema (homepage_content, blog_posts, dynamic_pages, nav_items, content_topics, scraped_content, change_detection)
- [x] Run DB migration via webdev_execute_sql
- [x] Install extra npm packages (cheerio, node-cron, axios)

## Phase 3: Design System & Shared Components
- [x] Custom JioCommerce CSS design system (jio-blue, jio-teal, jio-gold, jio-red, jio-navy, gradients, typography)
- [x] Update index.html with fonts and meta
- [x] LandingPageSections.tsx (HeroSection, FeatureGrid, BenefitsSection, MetricsSection, FAQSection, CTASection)

## Phase 4: Site Layout & Static Pages
- [x] SiteLayout.tsx (wrapper)
- [x] SiteHeader.tsx (nav with Platform, Solutions, Resources, Editions, Pricing dropdowns)
- [x] SiteFooter.tsx
- [x] Platform pages: EcommerceSolutions, InStoreCommerce, OmniPOS, OrderManagement, CatalogManagement, WarehouseManagement, TransportManagement, MarketingPromotions
- [x] Solutions pages: AIForCommerce, InventoryAggregation, GlobalCommerce, SupplyChainLogistics, CartCheckout, ReturnRefund, FulfillmentOptimization, EndlessAisle, AbandonedCart, MultiStorefront, ModularAPI, Architecture, ExtensionEcosystem, Channels
- [x] Company pages: AboutUs, CaseStudies, ProfessionalServices, Status
- [x] Resources pages: Blog, BlogDetail, Editions2024, Editions2025, Products
- [x] Other pages: Pricing, ContactUs, CoPilot, OrderRouting, PickAndPack, Solutions (overview)

## Phase 5: Dynamic Pages
- [x] Home.tsx (dynamic homepage with DB content)
- [x] DynamicLandingPage.tsx (/page/:slug)
- [x] AdminDashboard.tsx (admin approval workflow)
- [x] UpdateLog.tsx

## Phase 6: Backend Services
- [x] aiContentGenerator.ts (LLM-powered content)
- [x] blogEngine.ts (blog generation pipeline)
- [x] dynamicContent.ts (homepage + landing page refresh)
- [x] scraper.ts (jiocommerce.io scraping)
- [x] changeDetection.ts (content change tracking)
- [x] dailyScheduler.ts (cron-based automation)
- [x] automation.ts (orchestration)
- [x] scheduler.ts (job queue)

## Phase 7: tRPC Routers
- [x] contentRouter.ts (public content endpoints)
- [x] approvalRouter.ts (admin approval workflow)
- [x] automationRouter (automation.ts - trigger automation)
- [x] Register all routers in server/routers.ts

## Phase 8: App Wiring & Tests
- [x] App.tsx with all 40+ routes
- [x] Fix TypeScript/build errors (0 errors)
- [x] vitest tests passing (auth.logout.test.ts)
- [x] CSS import order fixed (gradient text working)

## Phase 9: Delivery
- [x] Verify website running - homepage matches original design
- [x] Save checkpoint and deliver to user

## Admin Dashboard Enhancement
- [x] Audit current AdminDashboard.tsx and ApprovalWorkflow.tsx
- [x] Add admin tRPC procedures: blog CRUD, dynamic pages CRUD, automation triggers, site config
- [x] Build Admin layout with sidebar (Dashboard, Blog Posts, Pages, Approvals, Automation, Settings)
- [x] Dashboard overview: stats cards, recent activity, system health
- [x] Blog management: list, create, edit, delete, publish/unpublish blog posts
- [x] Dynamic pages management: list, create, edit, delete, publish/unpublish
- [x] Approval queue: review pending AI-generated content, approve/reject with comments
- [x] Automation controls: trigger scrape, generate blog, refresh homepage, view job history
- [x] Site settings: nav items management, homepage section editor, system config
- [x] Role-based access: admin-only routes protected by role check
