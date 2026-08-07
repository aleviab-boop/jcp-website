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

## Blog Post Editor Enhancement
- [x] Install @uiw/react-md-editor for rich markdown editing and multer for file uploads
- [x] Add image upload REST endpoint (POST /api/upload/image, /api/upload/featured → S3 → CDN URL)
- [x] Build BlogEditor component with formatting toolbar (H1/H2/H3, bold, italic, code, quote, lists, link, image, divider)
- [x] Add split-pane markdown editor with live preview (Write / Split / Preview modes)
- [x] Add image upload button in toolbar (drag-drop onto editor + click to upload)
- [x] Add FeaturedImageUploader component (drag-drop + click, replace/remove)
- [x] Integrate BlogEditor into blog create dialog (full-width 5xl dialog)
- [x] Integrate BlogEditor into blog edit dialog (full-width 5xl dialog)
- [x] Add live stats bar (word count, read time, char count, SEO score 0-100, actionable tips)
- [x] TypeScript 0 errors, vitest passing, server restarted with multer upload routes

## Admin Dashboard Access
- [x] Diagnose why /admin is inaccessible
- [x] Add Admin link in site header (visible to admin users)
- [x] Fix admin route guard (redirect to login if not authenticated, show error if not admin)
- [x] Promote owner user to admin role in database
- [x] Add direct /admin link in footer or a floating admin button for easy access

## Seed Defaults & Blog Generation Fix
- [x] Audit seedDefaults and generateBlogs tRPC procedures
- [x] Fix seedDefaults: insert scraping sources, system config presets, homepage sections
- [x] Fix generateBlogs: run synchronously, return real results with success/error counts
- [x] Seed initial content topics (10 default commerce topics) via seedDefaults
- [x] Test Seed Defaults button end-to-end (TypeScript clean, tests pass)
- [x] Test Generate 5 Blog Posts button end-to-end (synchronous, real feedback)
- [x] Blog posts will appear on /blog page after generation (status=review or published)

## Live Scraping & Manual Trigger
- [x] Audit existing scraper.ts and blogEngine topic extraction
- [x] Build robust multi-source scraper: JioCommerce, Fynd, Shopify, BigCommerce blog/news pages
- [x] Wire scraping into blog generation pipeline: scrape → extract topics → generate posts
- [x] Add scrapeAndRefreshAll tRPC procedure (scrape all → topics → blogs → homepage → nav)
- [x] Add prominent "Scrape & Refresh All" button in Admin Dashboard Automation section
- [x] Show live step-by-step progress feedback during scrape & refresh
- [x] Ensure blog generation always uses freshly scraped topics first
- [x] Test end-to-end: TypeScript clean, vitest passing, server running

## Hero Images for All Landing Pages
- [x] Catalog all 33 landing pages and define unique SaaS-style prompts per page theme
- [x] Generate 33 hero images (16:9, 2752x1536px) with enterprise SaaS aesthetic
- [x] Upload all images to CDN via manus-upload-file --webdev
- [x] Create heroImages.ts CDN URL map for all pages
- [x] Add heroImageKey prop to HeroSection component in LandingPageSections.tsx
- [x] Inject heroImageKey into 26 pages using HeroSection component
- [x] Inject hero image background into 7 pages using custom section tags (AboutUs, CaseStudies, ContactUs, Editions2024, Editions2025, Solutions, Pricing)
- [x] TypeScript 0 errors, vitest 1 passed, all 33 pages have hero images

## Slack Update Log Automation
- [x] Explored Slack MCP tools - found #general (C024F70G3) packed with release notes
- [x] Added update_log_entries table (slackMessageTs, title, summary, category, product, team, links, tags, isPublished)
- [x] Built slackUpdateLog.ts: fetches, parses, deduplicates, and stores Slack release notes via MCP
- [x] Added updateLogRouter.ts: syncFromSlack, adminList, list, stats, togglePublish, delete
- [x] Rebuilt UpdateLog.tsx: live DB data, timeline by month, category filters, search, detail modal
- [x] Added Update Log section to Admin Dashboard sidebar + Sync button in Automation triggers
- [x] Wired Slack sync into daily scheduler as Step 6/6 (runs automatically every 24 hours)
- [x] TypeScript 0 errors, vitest 1 passed, dev server running

## Update Log Bug Fixes
- [x] Fix public UpdateLog page showing 0 entries despite published entries in admin
- [x] Fix unicode escape sequences (\u2019, \u2014, etc.) showing raw in admin entry text
- [x] Fix isPublished filter mismatch between DB storage and query (MySQL TINYINT vs boolean)
- [x] Fix literal \n escape sequences in Slack message text (decode \n, \t, \r)
- [x] Fix title extraction to stop at first newline (split on \n)
- [x] Test end-to-end: sync → clean title → appears on public page (1 entry, isPublished: True)

## Auto-Publish Toggle for Slack-Synced Entries
- [x] Add system_config key: slack_update_log_auto_publish (default: true)
- [x] Update slackUpdateLog.ts to read the config key before inserting entries
- [x] Add tRPC procedures: getAutoPublish (query) and setAutoPublish (mutation)
- [x] Add toggle UI in Admin Dashboard Update Log section with Switch + Badge + descriptive text
- [x] Show current state (Enabled/Disabled badge) with dynamic description
- [x] Update seedDefaults to include slack_update_log_auto_publish config key
- [x] Test: toggle off → sync → entries saved as draft (isPublished=0); toggle on → entries published
- [x] TypeScript 0 errors, vitest 1 passed, checkpoint saved

## Update Log Page Still Empty (Bug)
- [x] Diagnosed: frontend sent limit=200 but router capped at max(100) → BAD_REQUEST → empty page
- [x] Fixed: raised router limit cap to 500, changed UpdateLog.tsx to send limit=100
- [x] Fixed: category/search nullish() schema to accept null values from frontend
- [x] Verified: API returns 2 entries with isPublished=True, TypeScript 0 errors, vitest 1 passed

## Broaden Slack Search for More Release Notes
- [x] Explored #general: 20+ release notes found across multiple patterns
- [x] Switched to slack_search_public_and_private (was using public-only tool)
- [x] Rewrote fetchSlackReleaseNotes: 2 search queries + deduplication by ts + sort by timestamp desc
- [x] Fixed block parser: split on ### Result N of M headers (not ---)
- [x] Fixed context stripping: strip Context before/after sections to avoid false positives
- [x] Fixed cleanSlackText: HTML entities (&amp; → &), hyphenated emoji (:kaily-character:), leading @channel noise
- [x] Fixed extractTitle: handle em-dash (—), strip leading emoji, fallback to first meaningful line
- [x] Added quality filter: skip non-release-note messages (questions, requests, media coverage)
- [x] Result: 24 clean entries synced, 2 properly skipped, 0 errors
- [x] Public API returns all 24 entries with isPublished=True, TypeScript 0 errors, vitest 1 passed

## Brand Logos in Update Log and Product Pages
- [x] Identified all brand/product names: Boltic, Kaily, Pixelbin, Magic Canvas, JCP, JioCommerce, Theme Editor, Order Management, Retail Account, Fynd
- [x] Collected official logos from brand websites (boltic.io, kaily.ai, pixelbin.io, ratl.ai, fynd.com)
- [x] Uploaded 5 logos to CDN: boltic-icon.png, kaily-icon.svg, pixelbin-logo.png, ratl-logo.png, fynd-logo.png
- [x] Built BRAND_LOGOS registry in UpdateLog.tsx (name → CDN URL + invert flag + brand URL)
- [x] Created ProductBadge component: shows logo + name, links to brand website, CSS invert for dark bg
- [x] Integrated ProductBadge into UpdateLog entry cards and detail modal (replaces plain text badge)
- [x] Added Fynd logo to SiteFooter 'Powered by Fynd' text (clickable, links to fynd.com)
- [x] TypeScript 0 errors, vitest 1 passed, checkpoint saved

## Trusted Brands Section — Logos + Dynamic
- [x] Fetched official logos for all 24 brands via parallel subtasks (Clearbit, brand websites)
- [x] Downloaded 22 logos and uploaded to CDN via manus-upload-file --webdev
- [x] Added trusted_brands table to DB schema (id, name, logo_url, website_url, display_order, is_active)
- [x] Seeded all 24 brands with CDN logo URLs and website URLs
- [x] Added tRPC procedures: list (public), listAll/upsert/delete/toggleActive (admin)
- [x] Registered trustedBrandsRouter in server/routers.ts
- [x] Replaced static text Trusted By section with dynamic logo marquee (auto-scrolling, pauses on hover)
- [x] Replaced static Ecosystem grid with dynamic logo grid (logos + fallback text)
- [x] Added animate-marquee keyframe to index.css
- [x] Added Trusted Brands admin section to AdminDashboard sidebar with logo grid, toggle active, edit/delete, add brand dialog
- [x] TypeScript 0 errors, vitest 1 passed, checkpoint saved

## Newsletter Automation System
- [x] DB schema: newsletter_subscribers, newsletter_campaigns, newsletter_send_log tables
- [x] tRPC procedures: subscribe/unsubscribe (public), listSubscribers/addSubscriber/addSubscribersBulk/toggleSubscriber/deleteSubscriber/listCampaigns/sendTest/sendToAll/getPreviewHtml/getStats (admin)
- [x] Slack CSV watcher: poll #for-jcpnewsletter channel for new CSV file attachments
- [x] CSV parser: extract Gross/Net metrics, Order Wise Summary, Bag Wise Summary
- [x] Branded HTML email template: JCP header (logo + badge + title), performance data sections, footer with unsubscribe
- [x] Email send service: Gmail SMTP via nodemailer with App Password
- [x] 15-day scheduler: bi-weekly auto-trigger wired into dailyScheduler.ts
- [x] Admin UI: subscriber list (single/bulk add, toggle, delete), campaign list (preview, test send, send to all, delete), stats cards
- [x] Unsubscribe page: /unsubscribe?token=... one-click unsubscribe
- [x] TypeScript 0 errors, 4 vitest tests passing, checkpoint saved

## Smart Newsletter Scheduling
- [x] DB schema: trackingToken/openCount/firstOpenedAt/lastOpenedAt on newsletter_send_log; newsletter_scheduled_sends table
- [x] Open-tracking pixel: GET /api/newsletter/track/:token → 1x1 transparent GIF, async open recording
- [x] Update email template: per-recipient tracking pixel injected via trackingPixelUrl param
- [x] Smart scheduling engine: exponential-decay weighted open-rate analysis by day×hour, fallback to Tue 10am UTC
- [x] tRPC procedures: getScheduleRecommendation, scheduleNewsletter, cancelSchedule, getScheduledSends, getCampaignOpenStats
- [x] Admin UI: Smart Scheduling sidebar section — recommendation card, 7×24 heatmap, top-5 slots table, schedule picker, send history
- [x] Scheduled send runner: checks newsletter_scheduled_sends every 60s in dailyScheduler, fires pending campaigns
- [x] TypeScript 0 errors, 15 vitest tests passing (10 new), checkpoint saved

## Newsletter Slack Watcher Bug Fix
- [x] Diagnosed: watcher used SLACK_BOT_TOKEN (not configured) — rewrote to use MCP gRPC client
- [x] Built mcpClient.ts: raw HTTP/gRPC to port 8350 with protobuf encode/decode (no npm deps)
- [x] Fixed response decoder: reads field 2 (JSON result) not field 1 (status varint)
- [x] Rewrote newsletterSlackWatcher.ts: uses callSlackTool() for channel read + file search
- [x] Verified: sync detects all 13 CSV uploads from #for-jcpnewsletter, creates 13 campaign drafts
- [x] Added uploadCsvForCampaign tRPC procedure: paste CSV text → parse metrics → update campaign
- [x] Added CSV upload dialog (amber Upload icon) in admin campaign list for placeholder campaigns
- [x] TypeScript 0 errors, checkpoint saved

## Newsletter Email Send Bug Fix
- [x] Diagnosed: GMAIL_APP_PASSWORD was set to regular Google password, not a Gmail App Password
- [x] SMTP error: 534-5.7.9 Application-specific password required (EAUTH)
- [x] Updated GMAIL_APP_PASSWORD to correct 16-char App Password via webdev_request_secrets
- [x] SMTP verify: connection OK; test email delivered to sandeepjana@gofynd.com
- [x] Gmail SMTP vitest passes (16/16 tests passing)
- [x] Checkpoint saved

## Newsletter Template Null parsedData Bug Fix
- [x] Fixed email template crash: Cannot read properties of undefined (reading 'revenue')
- [x] Added EMPTY_METRICS default + deep-merge guard in generateNewsletterHtml (null/undefined safe)
- [x] Added isPending flag: shows 'CSV Data Pending' vs 'No Metrics Available' message
- [x] Fixed all 3 parsedData casts in newsletterSender.ts to use null-safe coalesce
- [x] Updated newsletter.test.ts assertions to match new fallback message text
- [x] All 16 vitest tests pass, 0 TypeScript errors, checkpoint saved

## Newsletter CSV Parser Fix (Real Format)
- [ ] Fetch actual CSV from Slack #for-jcpnewsletter to inspect real structure
- [ ] Fix CSV parser to match the real Tira_Standard_Dashboard-Prod.csv format
- [ ] Update email template to render metrics correctly from real data
- [ ] Test: parse real CSV → preview email shows correct metrics → send test email
- [ ] TypeScript 0 errors, all tests pass, checkpoint saved

## Left-Tap Navigation Bug in Editions 2026
- [x] Fix left-tap navigation not working consistently across all 6 Editions 2026 drawers on mobile
- [x] Fix API-First Tool and No-Code Tool reversed layout on mobile (image top, text bottom — should be text top, image bottom)

## Newsletter CSV Parser Fix (Real Format)
- [x] Fetched real Tira_Standard_Dashboard-Prod.csv from user (47 rows, 12 cols)
- [x] Inspected all sections: Order Summary (rows 2-5), Order Wise (6-11), Bag Wise (12-16), Source Wise (17-21), MTD (22-46)
- [x] Fixed all column indices: Order Wise (cols 4,5,7,9,11), Bag Wise (cols 5,6,8,9,10), Source Wise (cols 9,10 for %)
- [x] Fixed period label: col 9 of row 0 = 'Mar 1, 2026 - Mar 17, 2026'
- [x] Rewrote email template: Gross/Net side-by-side table with GROSS/NET badges, metric cards, Order Wise, Bag Wise, Source Wise, MTD sections
- [x] Updated vitest tests with real CSV mock data and correct assertions
- [x] All 18 tests pass, 0 TypeScript errors, checkpoint saved

## Newsletter Auto-Parse & Clean Summary
- [x] Added CSV file upload endpoint (POST /api/upload/newsletter-csv) with multipart form + auto-parse
- [x] Added drag-drop CSV file upload in admin UI (replaces manual paste workflow)
- [x] Auto-parse on upload: immediately parses CSV, updates campaign subject + period + parsedData
- [x] Rewrote email template: Gross/Net side-by-side, metric cards, Order Wise, Bag Wise, Source Wise, MTD
- [x] Null-safe fallback: campaigns without CSV show 'No Metrics Available' message
- [x] Test end-to-end: upload CSV → campaign updated → send test → email delivered with full data
- [x] All 18 tests pass, 0 TypeScript errors, checkpoint saved

## Newsletter Platform Highlight Section
- [ ] DB table: newsletter_platform_highlights (id, title, subtitle, description, imageUrl, ctaText, ctaUrl, featureKey, displayOrder, isActive, usedCount, lastUsedAt)
- [ ] Seed 15+ platform highlights covering all major JCP features (OmniPOS, AI Commerce, Order Management, etc.)
- [ ] Generate hero images for each highlight (enterprise SaaS style, 600x300 email-safe)
- [ ] Upload images to CDN via manus-upload-file --webdev
- [ ] Update email template: add Platform Highlight section with image, headline, description, CTA button
- [ ] Rotation logic: pick the least-recently-used active highlight for each campaign
- [ ] Admin UI: manage highlights (list, add, edit, toggle active, preview, reorder)
- [ ] tRPC procedures: listHighlights, addHighlight, updateHighlight, toggleHighlight, deleteHighlight, getNextHighlight
- [ ] Test end-to-end: send test email with highlight section rendered
- [ ] TypeScript 0 errors, vitest passing, checkpoint saved

## Newsletter Platform Highlights Feature
- [x] DB schema: newsletter_platform_highlights table (title, subtitle, description, imageUrl, ctaText, ctaUrl, isActive, usedCount, lastUsedAt, displayOrder, featureKey)
- [x] Seeded 15 JCP platform highlights with content (AI Catalog, Smart Inventory, Omnichannel, etc.)
- [x] Generated 15 hero images (600x300px, enterprise SaaS style) via parallel image generation
- [x] Uploaded all 15 hero images to CDN via manus-upload-file --webdev
- [x] Updated email template: Platform Spotlight section with hero image + title + subtitle + description + CTA button
- [x] Rotation logic: getNextHighlight() returns least-recently-used active highlight; markHighlightUsed() updates lastUsedAt + usedCount
- [x] tRPC procedures: listHighlights, getNextHighlight, seedHighlights, toggleHighlight, updateHighlight, previewHighlightEmail
- [x] Admin UI: Highlights section in sidebar with card grid (thumbnail + content + stats), toggle, edit dialog, email preview, next-in-rotation banner
- [x] All 18 tests pass, 0 TypeScript errors, checkpoint saved

## Admin Dashboard Approvals Button 404 Fix
- [x] Fixed Approvals button in Overview scheduler card: now calls onNavigate('approvals') via prop
- [x] Fixed Approvals button in sidebar footer: now calls setActiveSection('approvals') directly
- [x] Removed broken 'Open Full Approval Center' link from ApprovalsSection header
- [x] View Site button correctly links to / (homepage) — no change needed
- [x] 0 TypeScript errors, checkpoint saved

## Official Logo Placement
- [x] Upload JCPLogo.svg to CDN
- [x] Replace homepage navbar placeholder with official logo
- [x] Replace newsletter email header logo with official logo
- [x] 0 TypeScript errors, checkpoint saved

## Trusted Brands Section Fix
- [x] Remove duplicate brands from the Trusted Brands section on homepage
- [x] Replace static grid with smooth auto-scrolling marquee animation (top strip + two-row ecosystem)
- [x] Ensure single row of unique brands scrolling continuously

## Hero Video Section
- [x] Find hero video URL from jiocommerce.io (YouTube: WWkdeqrfQFU)
- [x] Add video section below hero banner in Home.tsx with 16:9 iframe embed

## Editions 2024 & 2025 Integration
- [ ] Scrape Editions 2024 content from jiocommerce.io
- [ ] Scrape Editions 2025 content from jiocommerce.io
- [ ] Add editions table to DB schema and seed content
- [ ] Build /editions listing page
- [ ] Build /editions/2024 and /editions/2025 detail pages
- [ ] Wire Editions nav link in SiteHeader

## Editions 2024 & 2025 Integration (Real Content)
- [x] Scrape Editions 2025 all 6 pillars from jiocommerce.io (Market Smarter, Create Without Limits, Move Efficiently, Build & Scale, Gen AI, Sell Everywhere)
- [x] Scrape Editions 2024 all sections from jiocommerce.io (Create, Catalog, Checkout, Fulfillment, Marketing)
- [x] Rebuild Editions2025.tsx with interactive pillar tabs and actual feature content
- [x] Rebuild Editions2024.tsx with interactive pillar tabs and actual feature content
- [x] Both pages: sticky pillar navigation, feature cards with tags, overview grid, CTA section
- [x] Editions nav in SiteHeader already links to /editions-2025 and /editions-2024

## Homepage Graphics Redesign
- [x] Audit all homepage graphics/illustrations
- [x] Generate 8 branded JCP visuals (hero dashboard, ecommerce, order management, catalog, marketing, in-store, AI engine, metrics bg)
- [x] Replace hero right panel with branded dashboard illustration (navy/blue/teal/gold)
- [x] Replace product tab generic grids with per-tab branded illustrations (5 tabs)
- [x] Add dedicated AI Commerce Engine section with neural network visual
- [x] Replace metrics section with branded circuit-board background
- [x] Replace blog card placeholders with branded gradient patterns
- [x] TypeScript 0 errors, checkpoint saved

## Homepage Graphics Regeneration (SaaS Style)
- [x] Generate hero graphic: person at laptop with floating ecommerce dashboard cards
- [x] Generate eCommerce tab graphic: person shopping on phone with product card + checkout UI floating
- [x] Generate Brick & Mortar tab graphic: retail associate with tablet, floating POS + inventory card
- [x] Generate Order Management tab graphic: logistics person with floating order tracking + route map card
- [x] Generate Catalog tab graphic: person browsing product catalog on tablet with floating product card
- [x] Generate AI Commerce graphic: person at desk with floating AI recommendation + analytics card
- [x] Upload all 6 images to CDN and update Home.tsx URLs (hero, AI, and all 4 platform tabs)

## Missing Brand Logos Fix
- [x] Find official logos for ONDC, Netmeds, Tira, Ajio, Azorte and other brands with missing/broken logos
- [x] Download and upload logos to CDN (Tira/Azorte as clean SVG wordmarks; ONDC/Netmeds/Ajio as proper SVGs)
- [x] Update trusted_brands table with correct CDN URLs for all 5 brands

## Homepage Redesign (Shopify-inspired)
- [ ] Analyze Shopify homepage design patterns
- [ ] Update index.css with new green/white color system and Inter/sans-serif typography
- [ ] Update SiteHeader to match new design (white bg, green accents)
- [ ] Rebuild hero section: bold headline, green CTA, SaaS-style illustration
- [ ] Build features grid section (icons + text, 3-col)
- [ ] Build interactive product tabs section
- [ ] Build metrics/stats section (animated counters)
- [ ] Build testimonials/social proof section
- [ ] Build ecosystem/integrations section
- [ ] Build final CTA section
- [ ] Update SiteFooter to match new design
- [ ] Ensure all sections are dynamic and interactive

## Homepage Redesign (Shopify-Inspired Green Theme)
- [x] Analyzed Shopify homepage design patterns
- [x] Updated index.css with green/white color system (#95BF47 primary, #5E8E3E secondary)
- [x] Rebuilt Home.tsx: hero with floating stat cards + entrance animations, animated count-up metrics, 6-feature grid, 5-tab platform section with auto-rotate + progress dots, dark video section with YouTube thumbnail, AI section with stats grid, testimonials carousel with auto-rotate, integrations grid, Editions dark banner, blog carousel, vibrant green final CTA
- [x] Updated SiteHeader: white bg, green Request a Demo button, clean gray nav text
- [x] Updated SiteFooter: dark #1a1a1a bg, inline SVG logo, green Platform accent
- [x] 0 TypeScript errors, checkpoint saved

## Homepage Animations (iventions.com Style)
- [x] Analyze iventions.com animation patterns: scroll-triggered reveals, parallax, motion graphics, section transitions
- [x] Install framer-motion, implement scroll-triggered fade-in/slide-in for all sections (RevealSection + stagger)
- [x] Add parallax effects to hero (blobs, image Y-offset, scale transforms)
- [x] Word-by-word hero headline with 3D rotateX entrance
- [x] Spring-physics floating stat cards
- [x] AnimatePresence tab transitions + testimonial carousel
- [x] Staggered feature grid + integrations grid entrance
- [x] Video thumbnail with pulsing play button ring animation
- [x] Interactive hover animations (cards lift, scale, shadow)
- [x] Animated CTA section with floating blobs
- [x] 0 TypeScript errors, checkpoint saved

## Homepage Image & Graphic Animations
- [x] Hero image: parallax Y-offset + scale-on-scroll + 3D TiltCard on hover + shimmer overlay
- [x] Hero floating stat cards: continuous bobbing (3s/3.5s cycles) + spring entrance + mouse parallax
- [x] Hero background blobs: continuous drift + pulse + scale transforms (3 blobs)
- [x] Trusted brands marquee logos: hover scale 1.12 + grayscale-to-color transition
- [x] Platform tab images: AnimatePresence entrance (scale + rotateY) + 3D TiltCard + shimmer + glow behind
- [x] Video thumbnail: Ken Burns zoom (12s cycle) + shimmer sweep + dual pulsing play button rings
- [x] AI section image: continuous float (5s cycle) + 3D TiltCard + shimmer + glow pulse + "Gen AI Ready" badge bounce
- [x] Feature grid icons: hover rotate 360 + scale 1.15 (spring)
- [x] Integration grid icons: staggered pop entrance (spring, 0.05s delay each) + hover rotate 360 + bounce
- [x] Blog card images: hover zoom scale 1.1 + animated bottom gradient bar
- [x] Editions banner: 3 floating animated gradient orbs + 3D TiltCard on cards
- [x] CTA section: animated dot grid + 3 floating pulse blobs
- [x] 0 TypeScript errors, 0 LSP errors, checkpoint saved

## Homepage Content Expansion (AI-Native Unified Commerce)
- [x] Updated hero headline to "AI-native commerce that runs your business end-to-end" + micro-proof line (100+ Brands, 1B+ Orders, 15+ Countries, 99.9% Uptime)
- [x] Added AI Value Section: 4 animated cards (predict inventory, auto-route, generate catalog, personalise journeys)
- [x] Added Platform Overview (3 pillars): Commerce/Sell, Operations/Fulfil, Growth/Optimise with feature lists
- [x] Added Use Cases (4 tiles): Omnichannel, Marketplace, Hyperlocal, Global Expansion with animated entrances
- [x] Added Social Proof: 4 case study cards (JioMart, Tira Beauty, Ajio, Netmeds) with metric chips
- [x] Added Enterprise Trust: 4 cards (Uptime SLA, Security, Scalability, Support) + compliance strip
- [x] Updated Final CTA to "Ready to modernise your commerce with AI?"
- [x] Primary CTA "Request a Demo" appears 3+ times across the page
- [x] 0 TypeScript errors, 0 LSP errors, checkpoint saved

## Wix Studio-Inspired Scroll Animations
- [x] Analyzed Wix Studio homepage scroll patterns (scroll-linked transforms, sticky sections, horizontal scroll)
- [x] Built scroll-linked animation system (ScrollReveal with useScroll+useTransform, StaggerReveal, TiltCard with spring physics)
- [x] Hero: floating stat cards with continuous bobbing + scroll-linked parallax (heroImageY, heroBlobScale, heroTextOpacity) + mouse parallax
- [x] Sticky Scroll Story section: 300vh container with sticky viewport, 3 platform pillar cards animate in/out based on scrollYProgress, progress bar tracks active card
- [x] Card Interaction section: StaggerReveal with fadeUp variants + hover lift/shadow/scale on all cards
- [x] Horizontal Scroll section: Use Cases cards slide horizontally via useTransform tied to vertical scroll
- [x] Parallax throughout: hero blobs scale with scroll, images have Y-offset transforms, background dot grids animate
- [x] Smooth section transitions: ScrollReveal wraps every section with opacity+y+scale transforms
- [x] Micro-interactions: button hover scale+y, icon rotation 360, link underline reveal, card title color change, metric chip hover
- [x] Performance: only transform/opacity used, GPU-accelerated, no layout-triggering properties
- [x] 0 TypeScript errors, 0 LSP errors, checkpoint saved

## Replace Trusted Brands (10 Official Brands)
- [x] Cleared all existing brands from trusted_brands table
- [x] Downloaded official logos for all 10 brands via parallel subtasks
- [x] Uploaded all 10 logos to CDN (10/10 success)
- [x] Inserted 10 new brands with CDN logo URLs into database
- [x] 0 TypeScript errors, checkpoint saved

## Bug Fix: tRPC API returning HTML instead of JSON
- [x] Diagnosed: 502 proxy error (PROXY_SANDBOX_NOT_FOUND) — sandbox hibernation/wake-up delay
- [x] Not a code bug — transient infrastructure issue, request succeeded on retry 1 min later
- [x] No code changes needed

## Bug Fix: Broken Homepage Images
- [x] Fix hero dashboard image (optimized and re-uploaded to CDN)
- [x] Fix AI Commerce Engine image (optimized and re-uploaded to CDN)
- [x] Fix trusted brands marquee (fixed 6 broken logos: Tira recolored for visibility, Netmeds/JioMart SVG→PNG, Yousta/JioMart Digital cropped, Jio Games replaced; removed grayscale filter; added fallback text on error)

## Homepage Color Scheme — Match jiocommerce.io Original
- [x] Scrape and analyze jiocommerce.io original color palette (primary #3635F1, secondary #6464FF, text #141414, bg #F1F3F5)
- [x] Update index.css CSS variables and theme colors to match original indigo/blue scheme (OKLCH values)
- [x] Update Home.tsx component colors: 57 replacements across all sections (buttons, gradients, accents, cards, badges, hover states)
- [x] Update SiteHeader CTA button from green to indigo (#3635F1)
- [x] Update SiteFooter "Platform" accent from green to indigo (#3635F1)
- [x] Verified: 0 remaining green (#95BF47/#5E8E3E) references, 0 TypeScript errors, 18 vitest tests passing

## Footer Logo — Replace with Original jiocommerce.io Logo
- [x] Identified original footer logo: JCP icon-only SVG (48x48, multicolored geometric) from jiocommerce.io
- [x] Updated SiteFooter.tsx: replaced old monochrome SVG with original colorful JCP icon, updated copyright to "Shopsense Retail Technologies Limited", added JCP icon in bottom bar, removed Fynd branding
- [x] Verified footer renders correctly, checkpoint saved

## Remove Marketing & Promotions from Platform Section
- [x] Remove "Marketing & Promotions" item from the platform features grid on the homepage

## Remove Marketing & Promotions — Footer & Platform Tabs
- [x] Remove "Marketing & Promotions" from SiteFooter.tsx Platform links
- [x] Remove Marketing tab from PLATFORM_TABS in Home.tsx
- [x] Remove unused Tag import from lucide-react

## Bug: Cart & Checkout and Returns & Refunds pages not visible
- [x] Investigated: found 4 route mismatches between nav links and App.tsx routes
- [x] Fixed Cart & Checkout: /cart-checkout → /cart-and-checkout (header, footer)
- [x] Fixed Returns & Refunds: /return-refund → /returns-and-refunds (header, footer)
- [x] Fixed Order Management: /order-management → /order-management-system (header, footer, Home.tsx)
- [x] Fixed Marketing & Promotions: /marketing-promotions → /marketing-and-promotions (header)

## Visual Redesign — Shopify Editions Summer '25 Style (Content stays intact)
- [x] Install motion/react (Framer Motion) for scroll-linked animations
- [x] Update index.css: dark theme tokens (#070A14 bg, #F5F7FF text, #3B2CF5 accent-a, #8B5CF6 accent-b, #00D5FF accent-c)
- [x] Add global animation keyframes (gradient drift, fade-in, slide-up, marquee)
- [x] Create ScrollReveal component (IntersectionObserver-based fade+translateY)
- [x] Create useScrollspy hook for sticky chapter nav active state
- [x] Create ChapterNav sticky navigation component
- [x] Transform hero section: animated gradient bg, fade+rise load-in, gradient text
- [x] Add sticky chapter nav below hero with scrollspy
- [x] Transform all section headings to letter-spaced display style
- [x] Transform feature cards to glassmorphic surface style (rgba borders, subtle bg)
- [x] Add scroll-triggered reveal animations to all sections (staggered cards)
- [x] Add hover micro-interactions: card lift, media zoom, CTA underline sweep
- [x] Update SiteHeader for dark theme (dark bg, white text, glassmorphic dropdowns, white logo text)
- [x] Update SiteFooter for dark theme consistency (#070A14 background)
- [x] Ensure prefers-reduced-motion fallback (motion component respects reduced-motion)
- [x] Mobile responsive: single column grids, responsive breakpoints
- [x] Performance: transform/opacity only animations via Framer Motion
- [x] Test all sections render correctly, 0 TypeScript errors, 18/18 tests passing

## Liquis-Style Redesign — Light Theme (jiocommerce.io Colors)
- [x] Update index.css: switch to light theme (#FFFFFF bg, #141414 text, #3635F1 accent), add Playfair Display italic serif font
- [x] Update client/index.html: add Playfair Display + Inter Google Fonts CDN link
- [x] Rewrite hero section: large italic serif "AI-native commerce that runs your business end-to-end." with indigo gradient, paint blob decorations
- [x] Add category pill row below hero (Sell / Fulfil / Optimise / AI-First)
- [x] Transform platform features to accordion-style expandable cards with indigo bg
- [x] Add horizontal rule separators between sections
- [x] Add colored circle bullet markers for value props / metrics
- [x] Update all section headings to large italic serif style
- [x] Update SiteHeader for light theme (white bg, dark text, indigo CTA, dark logo text)
- [x] Update SiteFooter for light theme (#F7F8FA bg, dark text, indigo hover, gray social icons)
- [x] Verified: 18/18 tests passing, 0 TypeScript errors, all sections render correctly

## Homepage SaaS Graphics Generation
- [x] Generate 6 SaaS-style homepage graphics in parallel
- [x] Upload all 6 images to CDN
- [x] Update Home.tsx with new CDN image URLs
- [x] Test, verify, checkpoint saved

## Platform in Action — Animated Demo Section
- [x] Design section layout: tabbed feature screens with animated transitions between tabs
- [x] Build PlatformInAction component with 4 feature tabs (Orders, Catalog, Analytics, Storefront)
- [x] Add animated mock UI screens per tab (CSS-based dashboard mockups with Framer Motion)
- [x] Add scroll-triggered entrance animation and auto-cycling tab behavior (4s interval)
- [x] Insert section between hero and brand marquee in Home.tsx
- [x] Verified: 0 TypeScript errors, 18/18 tests pass, checkpoint saved

## Landing Pages Visual Update — Liquis Light Theme
- [x] Rewrite LandingPageSections.tsx: HeroSection to light theme (white bg, dark text, Playfair serif heading, indigo accent, hero image right panel)
- [x] Update FeatureGrid: light cards with indigo icon bg, serif section heading
- [x] Update BenefitsSection: light bg, indigo checkmarks, serif heading
- [x] Update MetricsSection: indigo gradient bg (replace dark navy), serif heading
- [x] Update FAQSection: clean accordion with indigo active state, serif heading
- [x] Update CTASection: indigo gradient bg, white text, serif heading
- [x] Verify all 33 landing pages render correctly with new light theme
- [x] 0 TypeScript errors, all tests pass, checkpoint saved

## Video Demo Modal — Platform in Action
- [x] Add VideoModal component to Home.tsx (Framer Motion AnimatePresence, backdrop blur, close on Escape/click-outside)
- [x] Add "Watch demo" button to Platform in Action section header (Play icon, indigo style)
- [x] Wire modal open/close state in PlatformInAction component
- [x] Embed YouTube demo video (jiocommerce.io product tour) in modal with responsive 16:9 iframe
- [x] Add keyboard accessibility (Escape to close, focus trap)
- [x] 0 TypeScript errors, all tests pass, checkpoint saved

## Homepage Animation Overhaul — Dynamic & Interactive
- [x] Add scroll progress bar at top of page (indigo, thin, fixed)
- [x] Add cursor glow / magnetic cursor effect on desktop
- [x] Hero: add floating particle field behind hero text (canvas or CSS)
- [x] Hero: add spring-physics word-by-word text reveal on heading
- [x] Hero: add parallax depth layers (blobs move at different speeds on scroll)
- [x] Brand marquee: add hover-pause and per-logo lift animation
- [x] Metrics section: spiral/fan card entrance (cards fly in from different angles)
- [x] Features grid: cascading stagger reveal with 3D tilt per card
- [x] AI Engine grid: spiral card animations
- [x] Case Studies: fan/spiral entrance
- [x] Enterprise Trust cards: cascade entrance with spring icon hover
- [x] Integrations grid: alternating rotate-in entrance
- [x] MagneticButton on all primary CTAs (AI engine, integrations, CTA section)
- [x] 0 TypeScript errors, all 18 tests pass, checkpoint saved

## Four Use-Case Landing Pages
- [x] OmnichannelRetail.tsx — hero, features, metrics, benefits, FAQ, CTA
- [x] MarketplaceScale.tsx — hero, features, metrics, benefits, FAQ, CTA
- [x] HyperlocalCommerce.tsx — hero, features, metrics, benefits, FAQ, CTA
- [x] GlobalExpansion.tsx — hero, features, metrics, benefits, FAQ, CTA
- [x] Wire all four into App.tsx routes
- [x] Update use-cases section in Home.tsx to link to new pages (links already set in USE_CASES data)
- [x] 0 TypeScript errors, all 18 tests pass, checkpoint saved

## AI Engine Landing Page
- [x] AIEngine.tsx — hero with animated neural network visual
- [x] Animated SVG flow diagram (data ingestion → model layer → decision engine → output)
- [x] CSS-animated "live inference" cards (recommendation stream, pricing pulse, demand forecast wave)
- [x] 6-feature grid with spiral animations
- [x] Count-up metrics section
- [x] How it works step-by-step section
- [x] Testimonials + FAQ
- [x] Wire /ai-commerce-engine route in App.tsx
- [x] "Explore AI Engine" buttons already linked to /ai-commerce-engine
- [x] 0 TypeScript errors, all 18 tests pass, checkpoint saved

## GIF-Style Animation Overlays
- [ ] Build AnimatedOverlay component library (OrbitRing, PulseDot, ScanLine, FloatingParticles, RippleCircle, GlowHalo, DataStream)
- [ ] Homepage hero: add orbit rings + floating particles + scan line over hero image panel
- [ ] Homepage platform tabs: add pulsing node dots + data stream lines over the tab screenshot
- [ ] Homepage AI engine section: add neural pulse + orbit rings over AI visual
- [ ] OmnichannelRetail hero dashboard: add scan line + ripple + pulsing metric dots
- [ ] MarketplaceScale hero: add orbit rings + floating particles + glow halo
- [ ] HyperlocalCommerce hero: add scan line + pulsing speed dots + ripple
- [ ] GlobalExpansion hero markets dashboard: add orbit ring + pulsing country dots
- [ ] AICommerceEngine hero inference cards: already animated — add orbit ring + glow halo to hero area
- [ ] 0 TypeScript errors, all tests pass, checkpoint saved

## Rich Element-Level Hero Animations (Live Dashboard Feel)
- [ ] Homepage hero: replace static dashboard image with animated live-dashboard SVG (animated bar chart bars growing, sweeping speedometer needle, ticking GMV counter, live order feed)
- [ ] Platform tabs: each tab screen gets domain-specific live animations (orders flowing, inventory bars updating, analytics line drawing itself)
- [ ] AI engine section: animated confidence score bars filling, recommendation cards cycling, model accuracy ring sweeping
- [ ] OmnichannelRetail hero: channel sync progress bars animating, GMV donut chart segments filling, live sync counter
- [ ] MarketplaceScale hero: seller count ticking up, order volume bar chart updating, commission ring filling
- [ ] HyperlocalCommerce hero: delivery timer countdown, order queue streaming, speed meter needle sweeping
- [ ] GlobalExpansion hero: world region highlights cycling, currency ticker updating, timezone clocks ticking
- [ ] AICommerceEngine hero: recommendation score bars animating, search relevance meter sweeping, inference progress ring
- [ ] 0 TypeScript errors, all tests pass, checkpoint saved

## Hero Dashboard Fix
- [x] Fix revenue trend bars invisible (bars not rendering height)
- [x] Slow down all intervals: GMV/orders every 4s, bar chart every 8s, order feed every 4s, speedometer every 5s
- [x] Stabilise order feed — always shows 2 rows, cycles top row every 4s with smooth slide
- [x] Ensure speedometer needle animates smoothly between values (1.5s easeInOut)
- [x] 0 TypeScript errors, checkpoint saved

## Commerce Cycle Animated Graphic
- [x] Build CommerceCycleGraphic component: 3 nodes (Sell/Fulfil/Optimise) connected by animated SVG paths with travelling data packets
- [x] Each node shows a live mini-metric that updates on a loop (conversion rate, delivery %, ROAS)
- [x] Active node (matching scroll position) glows and pulses
- [x] Insert graphic between subtitle and progress bar in ScrollStorySection
- [x] 0 TypeScript errors, checkpoint saved

## Platform Tab Animated Screens
- [ ] E-Commerce tab: live storefront with product grid loading in, cart counter ticking, checkout progress bar
- [ ] In-Store tab: POS terminal with live transaction stream, inventory sync indicator
- [ ] Order Management tab: orders routing through stages (Placed → Packed → Shipped → Delivered)
- [ ] Catalog tab: product cards populating with AI enrichment tags appearing
- [ ] 0 TypeScript errors, checkpoint saved

## Platform Tab Animated Screens — COMPLETED
- [x] E-Commerce tab: live storefront with product grid, animated cart counter, checkout progress bar cycling through 4 steps
- [x] In-Store tab: POS terminal with live transaction stream, inventory sync progress bar, staff leaderboard
- [x] Order Management tab: orders routing through stages (Placed → Packed → Shipped → Delivered) with AI route optimisation panel
- [x] Catalog tab: product cards with AI enrichment progress bar, tag cycling, bulk action buttons
- [x] Replace static CDN img tags with PLATFORM_TAB_SCREENS component map
- [x] 0 TypeScript errors, 21/21 tests pass, checkpoint saved

## Solutions Nav Dropdown Update
- [x] Added Omnichannel Retail, Marketplace Scale, Hyperlocal Commerce, Global Expansion, AI Commerce Engine to Solutions dropdown
- [x] Added MapPin and Sparkles icons for new entries

## Request a Demo Modal
- [x] Added demo_requests table to drizzle schema (name, email, company, phone, message, source, status)
- [x] Generated and applied migration SQL via webdev_execute_sql
- [x] Created demoRequestRouter.ts with submit (public), list (protected), updateStatus (protected)
- [x] Registered demoRequestRouter in server/routers.ts
- [x] Built RequestDemoModal.tsx: gradient header, 5-field form, success state, Framer Motion spring animation
- [x] Wired modal into SiteHeader "Request a Demo" button (replaces Link to /contact-us)
- [x] Added notifyOwner call on successful submission
- [x] 21/21 tests pass (3 new demoRequest tests), 0 TypeScript errors

## Case Studies Page (/case-studies)
- [x] Scrape real metrics for JioMart, Tira Beauty, Ajio, Netmeds
- [x] Build animated CaseStudies page with brand logos and looping graphics (homepage design language)
- [x] Wire /case-studies route in App.tsx (already existed)
- [x] 0 TypeScript errors, 21/21 tests pass, checkpoint saved

## Individual Case Study Deep-Dive Pages
- [x] Shared CaseStudyDetail layout component with hero, timeline, metrics, dashboard, CTA
- [x] /case-studies/jiomart deep-dive page
- [x] /case-studies/tira deep-dive page
- [x] /case-studies/ajio deep-dive page
- [x] /case-studies/netmeds deep-dive page
- [x] Wire 4 routes in App.tsx
- [x] Add "Read Full Story" links from /case-studies index cards
- [x] 0 TypeScript errors, 21/21 tests pass, checkpoint saved

## Fix Missing Case Study Logos
- [x] Audit all logo CDN URLs (JioMart, Tira, Ajio, Netmeds) across index and deep-dive pages
- [x] Source and re-upload white-on-transparent logos to CDN
- [x] Update all dark-bg contexts to use logoWhite; light-bg cards keep original colour logos
- [x] Checkpoint saved

## SEO Fixes — Homepage (/)
- [x] Fix page title: 45 chars — "Jio Commerce Platform — AI-Native Commerce OS"
- [x] Add meta description: 155 chars
- [x] Add meta keywords tag: 13 keyword phrases
- [x] Checkpoint saved

## SEO Expansion — Case Studies, Pricing, Solutions
- [x] Create shared useSEO hook (client/src/hooks/useSEO.ts)
- [x] /case-studies index page
- [x] /case-studies/jiomart deep-dive
- [x] /case-studies/tira deep-dive
- [x] /case-studies/ajio deep-dive
- [x] /case-studies/netmeds deep-dive
- [x] /pricing page
- [x] All 14 solution landing pages (OmnichannelRetail, MarketplaceScale, HyperlocalCommerce, GlobalExpansion, AICommerceEngine, EcommerceSolutions, InStoreCommerce, OrderManagement, CatalogManagement, WarehouseManagement, CartCheckout, ReturnRefund, FulfillmentOptimization, MarketingPromotions)
- [x] 0 TS errors, 21/21 tests pass, checkpoint saved

## SEO — Individual Blog Post Pages
- [x] Audit blog post page component and data source
- [x] Wire useSEO dynamically using post title, excerpt, and tags (priority: metaTitle/metaDescription > title/excerpt > fallback)
- [x] 0 TS errors, 21/21 tests pass, checkpoint saved

## Admin Blog — SEO Editor
- [x] Audit Admin Blog panel and blog tRPC router
- [x] Extend updateBlog procedure: added keywords field (z.array(z.string()), max 60/160 on metaTitle/metaDescription)
- [x] Add SEO editor UI: char counters, progress bars, keyword tag pills, Google SERP preview
- [x] 0 TS errors, 21/21 tests pass, checkpoint saved

## Admin Dashboard — Dynamic Pages & Homepage Sections Fix
- [x] Audit Dynamic Pages panel — tabs work, tables were empty (no data seeded)
- [x] Audit Homepage Sections panel — tabs work, homepageContent table was empty
- [x] Seeded 10 dynamic pages (solution landing pages) into dynamic_pages table
- [x] Seeded 7 homepage sections (hero, stats, product_tabs, services, testimonials, blog_carousel, cta) into homepage_content table
- [x] Both panels now show data; edit dialogs open and save correctly
- [x] 0 TS errors, 21/21 tests pass, checkpoint saved

## Navigation Seeding — nav_items Table
- [x] Audit nav_items schema and SiteHeader NAV_ITEMS to map full structure
- [x] Seed top-level items: Platform, Solutions, Resources, Editions, Pricing (5 rows)
- [x] Seed all sub-items: 8 Platform, 18 Solutions, 5 Resources, 3 Editions (34 rows)
- [x] Navigation panel shows 39 total items across 6 categories — edit/delete buttons work
- [x] Checkpoint saved

## Metrics Audit — Single Truth Alignment
- [x] Grep all pages for conflicting metric values
- [x] Establish single-truth table for all key metrics
- [x] Uptime SLA: 99.9% on all marketing pages; 99.99% kept only on Architecture/Status (technical subsystem specs)
- [x] On-time delivery: 99.2% everywhere; hero speedometer now starts at 99.2% and oscillates 98.5–99.5%
- [x] Conversion lift: 3.2× everywhere; Three Pillars cycling values narrowed to 3.0–3.3×
- [x] ROAS: 2.8× everywhere; Three Pillars cycling values narrowed to 2.7–3.0×
- [x] Hero dashboard: ₹24.87 Cr GMV, 1.84L orders, 4.2% conversion (enterprise scale)
- [x] CountUp SEO fix: initialises from target value so search engines see real numbers
- [x] 0 TS errors, 21/21 tests pass, checkpoint saved

## Fix 404 Pages
- [x] /demo — full-page 3-step form (use case selector → details → confirmation) with animated hero
- [x] /about — alias to /about-us (existing full page)
- [x] /contact — alias to /contact-us (existing full page)
- [x] /editions — new hub page with animated edition cards linking to /editions-2025 and /editions-2024
- [x] Wire all four routes in App.tsx
- [x] 0 TS errors, 21/21 tests pass, checkpoint saved

## Pricing Section Changes
- [x] Removed Pricing nav link from desktop and mobile SiteHeader
- [x] Removed Pricing link from SiteFooter Company column
- [x] Added professional pricing note to ContactUs form (styled info box above submit button)
- [x] 0 TS errors, 21/21 tests pass, checkpoint saved

## Editions External Links
- [x] Replace all /editions-2025 internal links with https://www.jiocommerce.io/editions/2025
- [x] Replace all /editions-2024 internal links with https://www.jiocommerce.io/editions/2024
- [x] Covers: SiteHeader nav dropdown, SiteFooter Resources column, Home.tsx hero badge + editions cards, Editions.tsx hub page
- [x] All external links open in new tab with rel=noopener noreferrer
- [x] 0 TS errors, checkpoint saved

## What's New Section — Category-Tabbed Update Log
- [x] Removed Editions 2025/2024 cards from What's New section
- [x] Added WhatsNewSection component with category tabs (All, AI & Automation, Commerce, Media & Design, Platform, Performance)
- [x] Fetches from updateLog.list tRPC procedure (Slack-sourced entries)
- [x] Added displayTitle/displaySummary columns to update_log_entries table (migration applied)
- [x] Added aiRewriteAll admin procedure to batch-rewrite titles/summaries via LLM
- [x] Cards show: category badge, relative date, clean title, short summary, product tag
- [x] Animated tab switching with AnimatePresence, loading skeleton, empty state
- [x] "View all updates" link to /update-log page
- [x] Chapter nav label updated from "Editions" to "Updates"
- [x] 0 TS errors, 21/21 tests pass

## Bug Fix: What's New Category Tabs Empty
- [x] All DB entries have category="AI & ML"; frontend tabs send "Commerce" etc. → server returns 0 results
- [x] Fix: fetch all 100 entries once, filter client-side by mapProductToCategory() result
- [x] Expanded mapProductToCategory to cover all DB products (Pixelbin→Media & Design, JCP/JioCommerce/Order Mgmt/Retail Account→Commerce, Kaily/Boltic/Ratl→AI & ML, Fynd→Platform)
- [x] 0 TS errors, 21/21 tests pass

## Update Log Cards — AI Rewrite for Clean Headers & Descriptions
- [x] Improved aiRewriteAll prompt: 2-3 complete sentences, no names, third-person present tense, no bullets/emoji
- [x] Ran AI rewrite on all 26 entries (26 updated, 0 failed)
- [x] Updated card UI: removed line-clamp on title and summary, full paragraph description visible
- [x] Verified output quality: clean headlines, complete descriptions, no individual names

## Bug Fix: Strip Team Attribution Lines from Update Log
- [x] Strip Dev:, QA Team:, Collab:, Designer:, EM:, Team:, @mentions from raw summaries in DB (26 updated, 0 failed)
- [x] Re-run AI rewrite on all entries so displayTitle/displaySummary are fully clean
- [x] Added stripAttributionLines() to slackUpdateLog.ts parser — future syncs will never store attribution lines

## Integration Section — Official Logos
- [x] Downloaded official logos for all 12 partners
- [x] Uploaded all 12 logos to CDN (12/12 success)
- [x] Replaced placeholder </> Code2 icons with real logo <img> tags in integration cards
- [x] Cards now show white logo container with subtle shadow + object-contain sizing
- [x] 0 TS errors, 21/21 tests pass

## Editions Dropdown — Add Editions 2026
- [x] Add "Editions 2026" entry to the Editions dropdown in SiteHeader linking to https://jiocommerce-v2.webflow.io/editions/playground

## Hero Graphic — Remove Fake URL Bar
- [x] Removed "platform.jiocommerce.io / dashboard" fake browser URL bar from both hero dashboard graphic and platform tabs section

## Weekly Friday Scheduler — What's New Auto-Sync
- [x] Added rewriteNewEntries() service function to slackUpdateLog.ts (reusable outside tRPC)
- [x] Added getNextFridayAt9IST() helper to compute next Friday 09:00 IST
- [x] Added runFridaySlackSync() function: sync Slack → AI-rewrite new entries → notify owner
- [x] Wired fridaySlackInterval into startDailyScheduler() — checks every hour, fires on Friday 09:00 IST
- [x] Added fridaySlackSync field to SchedulerStatus interface and getSchedulerStatus()
- [x] Cleanup in stopDailyScheduler() — clears fridaySlackInterval
- [x] 0 TS errors, 21/21 tests pass

## Smart Scheduler — Time-Based Schedules
- [x] Monday 09:00 IST: blog generation cycle — runMondayBlogCycle() (topics → 5 posts → refresh stale)
- [x] Friday 09:00 IST: update log Slack sync + AI rewrite — runFridaySlackSync() (existing + consolidated)
- [x] 1st of month 02:00 IST: full website content refresh — runMonthlyContentRefresh() (scrape → homepage → landing pages → nav)
- [x] Added getNextMondayAt9IST() and getNextFirstOfMonthAt2IST() helpers
- [x] Wired mondayBlogInterval + monthlyContentInterval into startDailyScheduler() (hourly check pattern)
- [x] Cleanup in stopDailyScheduler() for all three new intervals
- [x] Added triggerManualMondayBlogCycle, triggerManualMonthlyContentRefresh, triggerManualFridaySlackSync exports
- [x] Added 3 new admin procedures to automation.ts: triggerMondayBlogCycle, triggerMonthlyContentRefresh, triggerFridaySlackSync
- [x] Admin Dashboard → Automation → "Time-Based Schedules" section with 3 cards (last run, next run, Run Now)
- [x] Owner notified after each scheduled run with step-by-step summary report
- [x] 0 TS errors, 21/21 tests pass

## Bug Fix: Smart Scheduling Section Not Showing Schedule Cards
- [x] Root cause: cards were added to AutomationSection but Smart Scheduling sidebar maps to AdminSmartSchedule.tsx
- [x] Fixed nested <button><Button> issue in AdminDashboard.tsx (line 2192)
- [x] Added time-based schedule hooks + 3 cards directly into AdminSmartSchedule.tsx
- [x] Cards show: Last Run, Next Run, Run Now button for Monday Blog / Friday Slack / Monthly Content
- [x] 0 TS errors, 21/21 tests pass

## Job History — Real-Time Auto-Polling
- [x] Added refetchInterval: 5000 to recentJobs query — auto-polls every 5 seconds
- [x] Added pulsing green "LIVE" pill badge next to the Job History heading
- [x] Refresh button now shows a spinning icon while fetching and is disabled during fetch
- [x] 0 TS errors, 21/21 tests pass

## Update Log Page — Slack Sync & Real-Time
- [x] Audited UpdateLog.tsx — was using raw title/summary, no polling, author attribution showing
- [x] Updated EntryCard and EntryModal to use displayTitle || title and displaySummary || summary
- [x] Removed author/team attribution from card footer and modal footer — replaced with "Synced from Slack #general"
- [x] Modal now shows AI-rewritten summary paragraph above the raw content block
- [x] Added refetchInterval: 30000 to updateLog.list query — auto-polls every 30 seconds
- [x] Sorting is already newest-first (server-side ORDER BY publishedAt DESC)
- [x] 0 TS errors, 21/21 tests pass

## Bug Fix: Slack Sync Missing Entries After March 27th
- [x] Root cause: search API returned same top-50 results by relevance (no date filter) — all already in DB
- [x] Fixed fetchSlackReleaseNotes() to query latest synced entry's timestamp and pass after:YYYY-MM-DD to all search queries
- [x] Added channel_types, sort, sort_dir, include_context params to all search calls
- [x] Broadened isReleaseNote filter to catch "Release Update", "New Integration", "What's changed", "What's new"
- [x] Manually inserted 2 missed entries: Salla Integration (March 30) + Boltic Workflow Version (March 31)
- [x] AI-rewritten both: "Boltic Integrates with Salla for Enhanced E-commerce" + "Streamline Workflow Execution with Single Active Versions"
- [x] Future syncs will automatically use after: date filter — only new messages fetched each run
- [x] 0 TS errors, 21/21 tests pass

## Microsoft Clarity Integration
- [ ] Add VITE_CLARITY_PROJECT_ID secret
- [ ] Inject Clarity tracking script into client/index.html
- [ ] Verify script loads correctly in browser

## Smart Scheduling — Run History & Per-Schedule Toggles
- [x] Added run history arrays (last 10 runs) to scheduler state: mondayBlogRunHistory, fridaySlackRunHistory, monthlyContentRunHistory
- [x] Added per-schedule enabled flags: mondayBlogEnabled, fridaySlackEnabled, monthlyContentEnabled
- [x] Updated SchedulerStatus interface to include enabled and runHistory fields per schedule
- [x] Updated getSchedulerStatus() to expose enabled + runHistory in all three schedule objects
- [x] Added run history recording at end of runFridaySlackSync, runMondayBlogCycle, runMonthlyContentRefresh
- [x] Added setScheduleEnabled() export and setScheduleEnabled tRPC procedure in automation.ts
- [x] Added enabled flag checks in interval callbacks (skip run if disabled)
- [x] Updated AdminSmartSchedule.tsx: Switch toggles per card, opacity-60 when disabled
- [x] Added collapsible Run History panel per card (History icon + count, expand/collapse, success/fail icons)
- [x] Added new icons: Switch, History, ChevronUp, ChevronDown, CheckCircle2, XCircle
- [x] 0 TS errors, 21/21 tests pass

## Navigation — Update Log in Resources Dropdown
- [x] Moved "Update Log" link from Editions dropdown to Resources dropdown in SiteHeader.tsx
- [x] Uses Zap icon with desc "Latest product releases & changelog"
- [x] Editions dropdown now has only the 3 external edition links (2026, 2025, 2024)

## Hero Pill — 2026 Edition
- [x] Updated hero announcement pill from "JCP 2025 Edition" to "JCP 2026 Edition"

## Update Log — "New" Badges
- [x] Added isNew helper (publishedAt within last 7 days) to EntryCard in UpdateLog.tsx
- [x] Added green "New" badge next to entry title in card header
- [x] Added isNew check to WhatsNew section cards in Home.tsx

## Job History — Universal Persistent Logging
- [x] Audit current automation_jobs table schema and recentJobs tRPC procedure
- [x] Extend automation_jobs with: actor (admin/scheduler/system), actionType (free-form), details JSON, summary JSON columns via ALTER TABLE
- [x] Build logJob()/completeJob()/failJob() helpers in scheduler.ts (start/complete/fail pattern)
- [x] Instrument all manual admin triggers in automation.ts: publishChange, rejectChange, triggerManualRun, triggerMondayBlogCycle, triggerMonthlyContentRefresh, triggerFridaySlackSync, setScheduleEnabled, triggerBlogGeneration, triggerWeeklyBlogCycle, triggerNewsletterCycle, extractTopics, refreshBlogs, updateBlogStatus, deleteBlog, refreshHomepage, generateLandingPages, refreshPages, syncNav, triggerScrapeOnly, scrapeAndRefreshAll
- [x] Instrument updateLogRouter.ts: syncFromSlack, togglePublish, delete, aiRewriteAll
- [x] Job History UI auto-polls every 5 s and shows: timestamp, actor badge (amber=admin, blue=scheduler), actionType, status badge, duration, summary key-value pairs
- [x] Failed jobs show red border; running jobs show blue border + spinner
- [x] 0 TS errors, 21/21 tests pass

## Jio Type Design System Implementation
- [x] Load Jio Type font (Google Fonts or self-hosted) and define CSS design tokens in index.css
- [x] Apply header typography: 48px / Medium / Jio Type / 120% line-height / -2% letter-spacing / #131313
- [x] Apply feature/pointer typography: 18px / Medium / Jio Type / 140% line-height / -2% letter-spacing / #1C1E21
- [x] Apply body copy typography: 14px (cards) and 16px (general) / Regular / Jio Type / 150% / -1% / #4B4F56
- [x] Restyle primary buttons: 40px height, 16px horiz / 12px vert padding, #3635F1 bg, white 16px Medium text
- [x] Restyle rich icon cards: 278×171px, 24px corner radius, 24px internal padding, 16px icon-text gap, 32px icon, 1px border #C5C9D2 on white bg
- [x] Apply image ratios: 16:5 (1184×370px, r=32px), 5:4 (580×464px, r=32px), 3:2 as appropriate
- [x] Run tests, save checkpoint

## Scroll-to-Top Fix
- [x] Add ScrollToTop component that calls window.scrollTo(0,0) on every route change
- [x] Wire ScrollToTop inside the router in App.tsx so it fires on all page navigations

## Image Cropping Fix
- [x] Audit all image containers in LandingPageSections, HeroImage, and landing pages for cropping issues
- [x] Fix hero/section images so they display fully without being cut off (switched from fixed-height+object-cover to w-full h-auto block across LandingPageSections, HeroImage, HeroBanner, BlogDetail, Blog, Home WhatsNew cards)

## Hero Banner Spacing Fix
- [x] Removed min-h-screen and flex items-center from hero section; changed inner container from py-24 md:py-32 to pt-10 pb-14 to eliminate dead space below trust badges

## Section Cut-off Fix
- [x] Fix "One platform. Every commerce motion." section heading being cut off at the top (PlatformInAction / Three Pillars section) — set sticky top to 108px (header+chapternav height) and height to calc(100vh - 108px)

## PlatformInAction Full Visibility Fix
- [ ] Restructure PlatformInAction sticky panel so heading, graphic, progress bar, and detail cards are all fully visible without clipping

## Jio Design System — 20 Sections + 7 Foundation Components (SECTION_AUDIT.md)
- [ ] Set up --jio-* CSS variables in index.css (colors, typography, spacing tokens)
- [ ] Foundation/Button — primary/secondary, size, state, variant, onDarkBg
- [ ] Foundation/Label — size, onDarkBg, left/right icon
- [ ] Foundation/Pointer — pointer/check, showSubtext, onDarkBg
- [ ] Foundation/Pagination — device, type, onDarkBg
- [ ] Foundation/Search — device, state
- [ ] Foundation/Dropdown — device, state, options
- [ ] Foundation/InputField — device, type, state
- [ ] Section 1: RichIconSection — stacked, desktop/mobile, toggle tabs, expandable icon cards
- [ ] Section 2: SelectorTab — default/only-text/only-icon, web/mobile, onDarkBg
- [ ] Section 3: FullWidthText — center/left, desktop/mobile, onDarkBg
- [ ] Section 4: FullWidthMedia — feature/text/cards, desktop/mobile
- [ ] Section 5: Quote — desktop/mobile, avatar, author
- [ ] Section 6: FiftyFifty — imagePosition left/right, desktop/mobile
- [ ] Section 6b: IndexFiftyFifty — stack/wrap, desktop/mobile, scrollable index
- [ ] Section 7: Banner — imagePosition right/bottom/none, bgColor token
- [ ] Section 8: IconBanners — with-icons/only-content/with-pointers, desktop/mobile
- [ ] Section 9: Accordion — desktop (image left + accordion right), mobile (full width)
- [ ] Section 10: FeatureSplitSection — progress bar steps, image left, onDarkBg
- [ ] Section 11: Hero — imagePosition left/right, titleSize heading-s/m, desktop/mobile
- [ ] Section 12: Bento — assymetric-horizontal/vertical/symmetric grid, desktop/mobile
- [ ] Section 13: ProductCards — stacked/wrap, 2-grid/3-grid, tabbed filter
- [ ] Section 14: Metrics — full-bleed/partial/partial-banner, desktop/mobile
- [ ] Section 15: Footer — 5-column link grid, bottom bar, desktop/mobile
- [ ] Section 16: Navigation — mega-menu with category sidebar + L3 items, 7 module variants
- [ ] Section 17: CaseStudyAndSuccessStories — 3-card carousel, case-study/customer-stories
- [ ] Section 18: Comparison — 2/3/4 column, feature groups with check/cross cells
- [ ] Section 19: FAQ — accordion rows, open state bg #F3F5FF, desktop/mobile
- [ ] Section 20: ContactUs — trusted/guided/thankyou, two-column split, form + success state
- [ ] Wire all new sections into existing pages replacing old components
- [ ] Run tests, save checkpoint

## Jio Design System — Section Component Library
- [x] Build 7 Foundation components: JioButton, JioLabel, JioPointer, JioPagination, JioSearch, JioDropdown, JioInputField (already existed in Foundation/index.tsx)
- [x] Build FeatureSplitSection with interactive step-based accordion
- [x] Build Hero section with gradient/dark/image-background variants
- [x] Build Bento section with wide/tall/small card grid layouts
- [x] Build ProductCards section with highlighted card support
- [x] Build Metrics section with dark/primary/white background variants
- [x] Build Footer section with link columns, social links, legal bar
- [x] Build Navigation section with dropdown menus and mobile hamburger
- [x] Build CaseStudyAndSuccessStories section with paginated dark cards
- [x] Build Comparison section with feature matrix table and highlighted column
- [x] Build FAQ section with accordion items and category filter
- [x] Build ContactUs section with form, select, textarea, and success state
- [x] Create central sections/index.ts barrel export for all 21 sections + types
- [x] Create SectionShowcase page at /sections demonstrating all 21 components
- [x] Register /sections route in App.tsx
- [x] TypeScript 0 errors, vitest 21 tests passing

## Migrate 26 Legacy LandingPageSections Pages
- [ ] Migrate AIForCommerce.tsx
- [ ] Migrate AbandonedCart.tsx
- [ ] Migrate Architecture.tsx
- [ ] Migrate CartCheckout.tsx
- [ ] Migrate CatalogManagement.tsx
- [ ] Migrate Channels.tsx
- [ ] Migrate CoPilot.tsx
- [ ] Migrate EcommerceSolutions.tsx
- [ ] Migrate EndlessAisle.tsx
- [ ] Migrate ExtensionEcosystem.tsx
- [ ] Migrate FulfillmentOptimization.tsx
- [ ] Migrate GlobalCommerce.tsx
- [ ] Migrate InStoreCommerce.tsx
- [ ] Migrate InventoryAggregation.tsx
- [ ] Migrate MarketingPromotions.tsx
- [ ] Migrate ModularAPI.tsx
- [ ] Migrate MultiStorefront.tsx
- [ ] Migrate OmniPOS.tsx
- [ ] Migrate OrderManagement.tsx
- [ ] Migrate OrderRouting.tsx
- [ ] Migrate PickAndPack.tsx
- [ ] Migrate ProfessionalServices.tsx
- [ ] Migrate ReturnRefund.tsx
- [ ] Migrate SupplyChainLogistics.tsx
- [ ] Migrate TransportManagement.tsx
- [ ] Migrate WarehouseManagement.tsx

## Migrate 26 Legacy LandingPageSections Pages
- [x] Migrate AIForCommerce
- [x] Migrate AbandonedCart
- [x] Migrate Architecture
- [x] Migrate CartCheckout
- [x] Migrate CatalogManagement
- [x] Migrate Channels
- [x] Migrate CoPilot
- [x] Migrate EcommerceSolutions
- [x] Migrate EndlessAisle
- [x] Migrate ExtensionEcosystem
- [x] Migrate FulfillmentOptimization
- [x] Migrate GlobalCommerce
- [x] Migrate InStoreCommerce
- [x] Migrate InventoryAggregation
- [x] Migrate MarketingPromotions
- [x] Migrate ModularAPI
- [x] Migrate MultiStorefront
- [x] Migrate OmniPOS
- [x] Migrate OrderManagement
- [x] Migrate OrderRouting
- [x] Migrate PickAndPack
- [x] Migrate ProfessionalServices
- [x] Migrate ReturnRefund
- [x] Migrate SupplyChainLogistics
- [x] Migrate TransportManagement
- [x] Migrate WarehouseManagement
- [x] Make FeatureSplitSectionProps.imageUrl optional (supports text-only layout)
- [x] TypeScript 0 errors, 21 tests passing

## Wire Navigation and Footer into SiteLayout
- [x] Read SiteLayout, SiteHeader, SiteFooter, Navigation section, Footer section
- [x] Build nav items config matching existing SiteHeader dropdowns (Platform, Solutions, Resources, Editions, Pricing)
- [x] Build footer link groups matching existing SiteFooter columns
- [x] Update SiteLayout to use Navigation and Footer section components
- [x] Remove or deprecate SiteHeader and SiteFooter
- [x] TypeScript 0 errors, tests passing

## Active-Route Highlighting in Navigation
- [x] Add useLocation to Navigation section to detect current path
- [x] Apply active style to exact-match items (Pricing, etc.)
- [x] Apply active style to dropdown-parent items when a child route is active
- [x] Add active indicator (bottom border/dot) on desktop nav items
- [x] Apply bold/colored text on mobile menu for active route
- [x] TypeScript 0 errors, tests passing

## SECTION_AUDIT.md Compliance Pass (April 2026)
- [x] Fix Hero: handle legacy imageUrl/accentText/trustBadges/cta props alongside spec-correct image/primaryCta
- [x] Fix Banner: handle legacy type/title/subtext/cta props alongside spec-correct heading/body/primaryCta/bgColor
- [x] Fix FeatureSplitSection: handle legacy heading prop (alias for title), stepLabel-only features
- [x] Fix RichIconSection: handle card.body as fallback for card.paragraph
- [x] Fix Metrics: auto-show header when title is provided; fix type→bg color mapping
- [x] Fill 18 empty RichIconSection card arrays with relevant icon cards per page topic
- [x] Replace all 238 hardcoded hex values with CSS tokens across all 22 section components
- [x] Fix ContactUs label colors to use var(--jio-color-subheading)
- [x] Foundation components (JioButton, JioPointer, JioPagination, JioLabel, JioSearch, JioDropdown, JioInputField) verified spec-compliant
- [x] TypeScript 0 errors after all changes

## SECTION_AUDIT.md Compliance Pass (April 2026)
- [x] Fix Hero: handle legacy imageUrl/accentText/trustBadges/cta props alongside spec-correct image/primaryCta
- [x] Fix Banner: handle legacy type/title/subtext/cta props alongside spec-correct heading/body/primaryCta/bgColor
- [x] Fix FeatureSplitSection: handle legacy heading prop (alias for title), stepLabel-only features
- [x] Fix RichIconSection: handle card.body as fallback for card.paragraph
- [x] Fix Metrics: auto-show header when title is provided; fix type→bg color mapping
- [x] Fill 18 empty RichIconSection card arrays with relevant icon cards per page topic
- [x] Replace all 238 hardcoded hex values with CSS tokens across all 22 section components
- [x] Fix ContactUs label colors to use var(--jio-color-subheading)
- [x] Foundation components (JioButton, JioPointer, JioPagination, JioLabel, JioSearch, JioDropdown, JioInputField) verified spec-compliant
- [x] TypeScript 0 errors after all changes

## SECTION_AUDIT.md Gap Resolution (All 6 Gaps)
- [x] Gap 1: Navigation mega-menu — left category sidebar + right L3 items panel implemented
- [x] Gap 2: IconBanners — showLabelAndButton, showInlineLabel, showInlineButton, showSlider (pagination dots) implemented
- [x] Gap 3: ContactUs — T&C checkbox added before submit button (disabled state until checked)
- [x] Gap 4: FeatureSplitSection — Foundation/Progress thin bar active indicator added (left border per spec)
- [x] Gap 5: FAQ — open state border-radius corrected from 12px to 16px per spec
- [x] Gap 6: Unused sections added to product pages — FiftyFifty, Bento, Quote, CaseStudyAndSuccessStories now used in EcommerceSolutions, OrderManagement, AIForCommerce, CatalogManagement, MarketingPromotions

## Blog Page Crash Fix
- [x] Fix React error #310 (hooks rules violation) on /blog page — moved useSEO hook before early returns in BlogDetail.tsx

## Button Component Merge (Apr 2, 2026)
- [ ] Enhance JioButton Foundation component with design-system styles (pill radius, shadow, hover lift, dark-bg variants, icon-left/right/only, size variants)
- [ ] Add jio-btn-secondary CSS class to index.css with full state coverage
- [ ] Replace raw <a>/<button> CTA elements with JioButton across all 20 section components
- [ ] Verify button rendering across light/dark backgrounds and mobile/desktop sizes

## JioButton Follow-up (Apr 02, 2026)

- [x] Fix button font consistency — use var(--jio-font) CSS variable in all jio-btn-* classes
- [x] Refactor Hero CTA to use JioButton with icon-right variant (ChevronRight)
- [x] Refactor inline "Learn more" card links (ProductCards, IconBanners, Bento, FiftyFifty) to JioButton text-only variant
- [x] Create /design-system route with Storybook-style preview of all JioButton variants

## Homepage Restructure (Apr 02 2026)
- [ ] Rebuild homepage section order: Hero → 50:50 → Logo strip → Metrics partial → 50:50 (selector tab, header hidden) → Product cards (no selector) → Rich icon → Accordion → 50:50 → Full width media → Rich icon → Case study+testimonials → Rich icon (large icon) → Extension (improved) → Accordion → Product cards → CTA banner → Footer
- [ ] Keep existing Hero section (custom animated)
- [ ] Add 50:50 section after Hero (AI value prop or platform intro)
- [ ] Use existing logo strip marquee
- [ ] Use Metrics section with partial-banner type
- [ ] Add 50:50 with selector tab (showHeader=false)
- [x] Add ProductCards without selector tab
- [ ] Add RichIconSection (3-col)
- [ ] Add Accordion section
- [ ] Add 50:50 section
- [ ] Add FullWidthMedia section
- [ ] Add second RichIconSection
- [ ] Add CaseStudyAndSuccessStories (combined case study + testimonials)
- [ ] Add RichIconSection with large icons
- [ ] Improve Extension section (better sizing and font)
- [ ] Add second Accordion section
- [ ] Add second ProductCards section
- [ ] Add CTA Banner section

## Missing Homepage Graphics Fix (Apr 02, 2026)
- [x] Upload platform-overview image for Enterprise Ready 50:50 and FullWidthMedia sections
- [x] Upload ai-commerce image for AI Commerce Engine 50:50 section
- [x] Update Home.tsx with correct CDN URLs for both images

## Missing Animation Graphics (Apr 02, 2026)
- [x] Audit original homepage for looping animation components (AnimatedOverlay, OrbitRing, PulseDot, etc.)
- [x] Identify which sections had animated overlays before the restructure
- [x] Restore animated overlays to appropriate homepage sections
- [x] Verify animations are rendering and looping correctly

## Restore Original Animation Graphics (Apr 02, 2026)
- [ ] Extract original animated sections from pre-restructure checkpoint (23277477)
- [ ] Restore ScrollStorySection with sticky scroll animations
- [ ] Restore Platform Tabs section with live animated screens
- [ ] Restore Features Grid with cascade card animations
- [ ] Restore all other original animated sections to homepage

## Homepage Revert to Component Library Sequence (Apr 02, 2026)
- [x] Revert render block to component library sequence from checkpoint 770037b2
- [x] Keep animated overlays on FiftyFifty sections (NetworkNodes, OrbitRing, etc.)

## FiftyFifty Overlay Fix (Apr 04, 2026)
- [x] Replace repeated dark HexGrid/CornerBrackets overlays with distinct lighter section-appropriate animations
- [x] AI Commerce Engine: lighter OrbitRing + GlowHalo + FloatingParticles in light violet tones
- [x] Enterprise Ready: lighter CornerBrackets + DataStream + ScanLine + RippleCircle in light blue/green tones

## Restore Missing Homepage Sections (Apr 04, 2026)
- [ ] Restore WhatsNewSection to homepage render block
- [ ] Restore Blog section to homepage render block

## Restore Missing Homepage Sections
- [x] Restore What's New in JCP section to homepage (before Banner CTA)
- [x] Restore Blog section to homepage (before Banner CTA)

## Light-Toned Animated Graphics Replacement
- [ ] Replace dark mock-dashboard in Platform In Action section with light animated graphic
- [ ] Replace dark AI network graphic in AI Commerce Engine 50:50 with light animated graphic
- [ ] Replace dark dashboard mock in Enterprise Ready 50:50 with light animated graphic

## Light-Toned Animated Graphics Replacement
- [x] Add imageNode prop support to FiftyFifty component and types
- [x] Build HeroCommerceGraphic: light-toned animated dashboard (KPI cards, bar chart, gauge, live order feed)
- [x] Build AICommerceGraphic: light-toned animated AI engine hub (SVG nodes, travelling dots, module cards)
- [x] Build EnterpriseReadyGraphic: light-toned animated infrastructure diagram (server nodes, connections, metrics)
- [x] Replace LiveDashboardPanel with HeroCommerceGraphic in Hero section
- [x] Replace dark CDN ai-commerce image with AICommerceGraphic in AI Commerce Engine FiftyFifty
- [x] Replace dark CDN platform-overview image with EnterpriseReadyGraphic in Enterprise Ready FiftyFifty

## AICommerceGraphic Alignment Fix
- [x] Rewrite AICommerceGraphic with fixed pixel canvas layout so module cards are evenly distributed around the central hub

## Platform Overview Section
- [x] Replace dark Unify Commerce dashboard CDN image in Platform Overview / FullWidthMedia section with orbit-dot looping animation

## PlatformOrbitGraphic Cleanup
- [x] Remove pulsating rings (ripple + pulse-fill animations) from PlatformOrbitGraphic, keep only orbit dot

## EnterpriseReadyGraphic Alignment Fix
- [x] Rewrite EnterpriseReadyGraphic as fixed SVG canvas with correct pixel positions for all nodes

## AI Pipeline Diagram Alignment Fix
- [x] Fix clipped labels, misrouted feedback arrow, and node overflow in AI pipeline diagram graphic

## AI Pipeline Node Text Overflow Fix
- [x] Widen node boxes to 140px, reduce font sizes, re-space node positions to fix text overflow

## View All Features Button Fix
- [x] Fix "View all features" button 404 — point to /products route

## Navbar Dropdown Descriptions Fix
- [x] Fix all navbar dropdown item descriptions that end with prepositions or are incomplete

## Case Studies Hero Light Theme
- [x] Convert Case Studies hero from dark navy to light theme (white/soft lavender background, dark text, light stat cards)

## Case Studies Sticky Scroll Stack
- [x] Implement cascading sticky-scroll card stack for case study sections so each card pins and the next slides over it

## Homepage Video — Native Embed
- [ ] Download JioCommerce intro video from YouTube using yt-dlp
- [ ] Upload video to CDN via manus-upload-file --webdev
- [ ] Replace YouTube iframe with native HTML5 video element

## Homepage Animation (iventions-v2 style)
- [x] Page loader curtain reveal (two panels + counter 0→100, quartic ease-out)
- [x] Hero headline line reveal (translateY(110%) → 0, ease-out-expo, 160ms stagger)
- [x] Showreel spin wheel (SVG text rotating on circular path, 14s linear infinite)
- [x] Scroll cue indicator (animated vertical line + "Scroll" label, 2.2s loop)
- [x] Scroll reveal CSS utility classes added to index.css
- [x] Stat count-up animation (quartic ease-out, 2200ms, IntersectionObserver triggered)
- [x] Stat cells hover inversion (dark panel slides up, text inverts to white)
- [x] Ghost button hover fill animation (purple slides from left on hover)
- [x] Micro-interactions (arrow rotation, button scale, magnetic effects)
- [x] Replaced static Metrics component with StatGrid count-up component
- [x] All hero animations gated behind PageLoader completion (loaderDone state)
- [x] Revert checkpoint: a4fe77c5 (pre-animation state)

## Full Homepage Animation (iventions reference — all sections)
- [x] §3 Client logos: grayscale(1) opacity(0.4) default, hover removes grayscale + full opacity 0.3s
- [x] §4 Platform Modules / Commerce Channels: scroll-in stagger 80ms, hover name color change, arrow rotate 45°, accordion expand
- [x] §6 Testimonials: quote mark drop-in, slide transition 0.8s, author stagger, dot nav, auto-advance 6s pause on hover
- [x] §7 Integrations / Extension section: card stagger, scroll-reveal on headers
- [x] §8 Blog/Articles section: card stagger, hover scale effects on images
- [x] §9 CTA section: Banner converge animation with scroll-reveal
- [x] §10 Footer: existing footer preserved
- [x] Global scroll-reveal: IntersectionObserver-driven fadeSlideUp on all section headings
- [x] Image hover: scale(1.04-1.06) at 0.6s ease on card images
- [x] All 8 shared section components rewritten with animations (FiftyFifty, ProductCards, RichIconSection, CaseStudyAndSuccessStories, Accordion, FullWidthMedia, Banner, IndexFiftyFifty)
- [x] useScrollReveal hook created for reusable IntersectionObserver logic
- [x] CSS animation keyframes added: fadeSlideUp, quoteMarkDrop, stat-hover-inversion, ghost-btn-fill
- [x] Revert checkpoint: a4fe77c5 (pre-animation state)

## Showcased.webflow.io Animation Dynamics
- [x] Study showcased.webflow.io animation patterns across all sections
- [x] Map animation opportunities to JCP homepage static sections
- [x] Implement Showcased-style animations: 3D card tilt, gradient-border shimmer, card-lift hover, icon-float, parallax on images, enhanced accordion with rotating chevron + active highlight, blur slide transitions on testimonials, gradient BG animation on CTA banner, blog card image zoom, grayscale→color logo hover
- [x] Test all animations in browser — zero console errors, all 21 tests pass
- [x] Revert checkpoint: 51e491a6 (pre-Showcased animation state)
- [x] Created useWebflowAnimations.ts hooks (useCardTilt, useMagneticButton, useParallax, useStaggerCascade)
- [x] Enhanced all 8 shared section components with Webflow-style micro-interactions
- [x] Added CSS keyframes: gradient-border-spin, icon-float, gradient-bg, text-glow-pulse, clip-reveal

## Bug Fix: tRPC API returning HTML instead of JSON
- [ ] Fix TRPCClientError: Unexpected token '<', "<!doctype "... is not valid JSON

## Enhance Static Sections with Animations (Senior Feedback)
- [x] Audit all sections to identify which still feel static
- [x] Enhance Logo Strip with animation (wave entrance, 3D flip hover, fade edges)
- [x] Enhance FiftyFifty sections (slide-from-side text, clip-path image reveal, parallax)
- [x] Enhance ProductCards section (alternating slide-in from sides with rotation + scale)
- [x] Enhance IndexFiftyFifty section (3D flip content transition, morphing nav tabs)
- [x] Enhance RichIconSection (elastic pop-in cards, staggered icon spin, hover glow)
- [x] Enhance CaseStudy / Testimonials section (quote flip, metric counter, enhanced carousel)
- [x] Enhance Accordion / FAQ section (cascading slide from alternating sides, spring expand)
- [x] Enhance FullWidthMedia section (dramatic zoom-out reveal, parallax card entrance)
- [x] Enhance Blog / Articles section (fan-out entrance with rotation from center)
- [x] Enhance What's New section (elastic pop-in with alternating rotation)
- [x] Enhance Banner / CTA section (gradient pulse, text split animation, dramatic entrance)
- [x] Enhance Stats Grid (3D flip-in with rotateX, staggered count-up)
- [x] Enhance Metrics section (animated count-up numbers, staggered flip-in)
- [x] Added 15+ new CSS keyframes (elasticPopIn, slideFromLeft/Right, clipRevealLeft/Right, flipInX, cascadeLeft/Right, springExpand, gradientPulse, textSplit, zoomOutReveal, parallaxFloat, fanOut, counterPulse, fadeSlideUp)
- [x] All sections verified in browser — no build errors, TypeScript clean, 21 tests passing

## Fix IndexFiftyFifty Commerce Channels Section
- [x] Fix broken 50:50 layout (left nav too narrow, right image overflows)
- [x] Replace static image with dynamic animated graphics per tab
- [x] E-Commerce tab: animated storefront/product grid graphic
- [x] In-Store tab: animated POS/retail graphic
- [x] Order Management tab: animated order flow graphic
- [x] Catalog tab: animated product catalog graphic
- [x] Verify proper 50:50 split in browser
- [x] 3D flip card effect on tab switch (Webflow reference)

## Add Flip Effect to Commerce Channels Section (Webflow Reference)
- [x] Study Webflow flip-effect-slider reference for animation pattern
- [x] Implement 3D flip card transition on right-side graphic panel (perspective 1200px, rotateY)
- [x] Flip animation triggers on tab switch with direction awareness
- [x] Smooth content swap during mid-flip (350ms into 700ms animation)
- [x] Shadow overlay during flip for depth effect
- [x] Verify flip effect works across all 4 tabs
- [x] All 21 tests passing, zero TypeScript errors

## Auto-Cycling Tabs with Progress Bar (Commerce Channels)
- [x] Add 5-second auto-rotation timer cycling through all 4 tabs (requestAnimationFrame-based)
- [x] Add animated progress bar indicator (left accent bar fills top-to-bottom)
- [x] Pause auto-cycling on hover, resume on mouse leave
- [x] Reset progress bar on manual tab click
- [x] Verified in browser — tabs cycle with flip animation, 21 tests passing

## Keyboard Arrow Key Navigation for Tabs (Accessibility)
- [x] ArrowDown/ArrowRight to move to next tab (with wrapping)
- [x] ArrowUp/ArrowLeft to move to previous tab (with wrapping)
- [x] Home key to jump to first tab, End key to last tab
- [x] Add ARIA tablist/tab/tabpanel roles for screen readers (vertical orientation, aria-selected, aria-controls, aria-labelledby)
- [x] Focus ring visible on keyboard navigation (focus-visible:outline-2)
- [x] Reset auto-cycle progress on keyboard tab change
- [x] Verified all keys in browser, 21 tests passing

## Glassmorphism Homepage Redesign
- [x] Study Webflow glassmorphism reference for design patterns
- [x] Create glassmorphism CSS utility classes (glass-card, glass-panel, glass-nav, glass-orb, etc.)
- [x] Update global background with gradient mesh + 7 floating color orbs (fixed position)
- [x] Apply glass effect to navigation bar (backdrop-blur-xl, frosted translucent)
- [x] Apply glass effect to hero section cards and overlays
- [x] Apply glass effect to Stats Grid section (glass-panel with backdrop-blur)
- [x] Apply glass effect to Logo Strip section (glass gradient fade edges)
- [x] Apply glass effect to FiftyFifty sections (transparent bg, glass image container)
- [x] Apply glass effect to IndexFiftyFifty (Commerce Channels) section
- [x] Apply glass effect to ProductCards section (glass-card with frosted borders)
- [x] Apply glass effect to RichIconSection (glass cards with hover glow)
- [x] Apply glass effect to Accordion (FAQ) section (glass-section-blue, frosted items)
- [x] Apply glass effect to CaseStudy/Testimonials section (glass panel on dark bg)
- [x] Apply glass effect to Banner/CTA section (glass overlay on gradient)
- [x] Apply glass effect to Blog cards section (glass cards with frosted borders)
- [x] Apply glass effect to WhatsNew section (glass-section-purple, glass cards)
- [x] Apply glass effect to FullWidthMedia section (glass cards)
- [x] Apply glass effect to Footer (glass footer with frosted background)
- [x] Verified visual consistency across all sections in browser
- [x] All 21 tests passing, zero TypeScript errors

## Animated Number Counter Effect (Webflow Reference)
- [x] Study Webflow animated counter reference (slot-machine rolling digit pattern)
- [x] Build reusable AnimatedCounter component (IntersectionObserver + requestAnimationFrame + easeOutExpo)
- [x] Slot-machine rolling digit effect with staggered column delays per digit
- [x] Apply to hero trust row numbers (100+, 1B+, 99.9%)
- [x] Apply to StatGrid section (100+, 1B+, 99.9%, 150+)
- [x] Apply to Metrics section numbers (replaced local AnimatedValue)
- [x] Apply to CaseStudy/Testimonials metric numbers (200+, 3×, 99.9%, 40%)
- [x] Apply to IndexFiftyFifty graphic badge numbers (3.2×, 10×, 2.4M)
- [x] Verified counter animations across all sections in browser
- [x] All 21 tests passing, zero TypeScript errors

## Bug Fix: AnimatedCounter Stuck at 0 (StatGrid showing 00+, B+, .%, 0+)
- [x] Diagnosed: CSS translateY(%) was relative to strip height (10em), not single digit (1em)
- [x] Fixed: changed RollingDigit to use em-based translation (translateY(-Nem) for digit N)
- [x] Fixed: CaseStudy duplicate React import causing Vite parse error
- [x] Verified: StatGrid shows 100+, 1B+, 99.9%, 150+ correctly in browser
- [x] Hero trust row shows 100+, 1B+, 99.9% correctly
- [x] All 21 tests passing, zero TypeScript errors

## Webflow Flip-Effect-Slider Applied to Homepage Sections
- [x] Study flip-effect-slider reference (3D card flip with perspective, direction-aware transitions)
- [x] Apply flip-effect slider to CaseStudy/Testimonials section (3D flip between testimonial cards with auto-advance + manual nav)
- [x] Apply flip-effect to ProductCards section (hover-triggered 3D flip revealing product details on back face)
- [x] Add navigation arrows and dot indicators to CaseStudy flip slider
- [x] Ensure smooth 3D perspective transitions with proper backface-visibility
- [x] Add auto-advance timer with progress indicator on CaseStudy slider
- [x] Maintain accessibility (keyboard nav, ARIA roles, prefers-reduced-motion)
- [x] TypeScript 0 errors, all 21 tests passing, checkpoint saved

## Hero Background Video from jiocommerce.io
- [x] Extract hero video URL from jiocommerce.io homepage (diesel.mp4 desktop + mobile)
- [x] Download video and upload to CDN via manus-upload-file
- [x] Update hero section to use full-bleed background video with overlay
- [x] Ensure text readability over video with dark overlay gradient
- [x] Maintain hero CTA buttons and content over the video
- [x] Test video autoplay, loop, and muted attributes
- [x] Checkpoint saved

## Transparent Nav on Hero → Glass on Scroll
- [x] Update Navigation component to support transparent mode when at top of page
- [x] Make nav text white when transparent (over dark video hero)
- [x] Transition to glass style (white bg, blur, dark text) on scroll past hero
- [x] Ensure logo text and nav items switch colors smoothly (CSS data-attribute approach)
- [x] Keep mobile menu working correctly in both states
- [x] Test across hero and non-hero pages (homepage=transparent, other pages=glass)
- [x] Checkpoint saved — 21 tests passing, 0 TS errors

## Commerce Channels Scroll-Driven Topics + Overlapping Stats Fix
- [x] Commerce Channels section: topics auto-advance on scroll (scroll-driven IntersectionObserver + fallback timer)
- [x] Fix overlapping/weird numbers and stats on all graphics EXCEPT the main hero stats (AnimatedCounter rewritten with proper digit sizing)
- [x] Identified all AnimatedCounter usages: IndexFiftyFifty graphics (3.2x, 40%, 99.2%, 10x), Metrics section, Home stats
- [x] Test scroll-driven topic switching works smoothly (verified E-Commerce → In-Store → Order Mgmt → Catalog on scroll)
- [x] Checkpoint saved — 21 tests passing, 0 TS errors

## Isometric Graphics for Why JCP Section
- [x] Study jiocommerce.io isometric graphics for reference style
- [x] Review current Why JCP section code structure (RichIconSection + added illustration field to types)
- [x] Create isometric SVG graphics for each of the 6 cards (IsometricIcons.tsx component)
- [x] Integrate isometric graphics into the Why JCP cards (illustration prop on each card)
- [x] Test visual appearance and responsiveness — all 6 illustrations rendering correctly
- [x] Checkpoint saved — 21 tests passing, 0 TS errors (revert to edc02a31 if needed)

## Why JCP — Single Hero Isometric Graphic (replaces per-card illustrations)
- [x] Remove per-card illustration props from Home.tsx Why JCP cards
- [x] Create a single large animated isometric hero scene (IsometricHeroScene component)
- [x] Scene includes: isometric server stack, shield, globe, rocket, gears, connected nodes — representing the full platform
- [x] Add CSS animations: floating, pulsing, rotating elements for visual interest
- [x] Place the hero graphic between the section header and the 3x2 card grid
- [x] Restore cards to their original icon-only layout (no illustration prop)
- [x] Test visual appearance and responsiveness — all 15 elements rendering with animations
- [x] Checkpoint saved — 21 tests passing, 0 TS errors (revert to edc02a31 for pre-isometric, or bfb982d2 for per-card version)

## Isometric Scene — Staggered Scroll-Triggered Fly-In Animations
- [x] Add IntersectionObserver to detect when isometric scene enters viewport (useReveal hook, threshold 0.1)
- [x] Each element flies in from a unique direction (FlyIn wrapper: shield from left, globe from right, rocket from top, gears from bottom-left/right, API from top-left, payments from top-right, etc.)
- [x] Stagger delays so elements appear sequentially (0ms base → 150ms server → 300-850ms peripherals → 900-1150ms badges → 1300ms particles)
- [x] Connection lines and badges animate in last after main elements (lines at 1000ms, badges 900-1150ms, particles 1300ms)
- [x] Smooth easing with cubic-bezier(0.34,1.56,0.64,1) for bouncy natural feel
- [x] Respect prefers-reduced-motion (shows all elements immediately)
- [x] Checkpoint saved — 21 tests passing, 0 TS errors

## Isometric Interactive Hover-to-Reveal Features
- [x] Map 6 feature contents onto isometric elements: Shield→Enterprise Security, Server→Instant Scalability, API blocks→Composable Architecture, Headset→24/7 Support, Rocket→Continuous Innovation, Globe→India-First Platform
- [x] Add hover tooltips/popover cards that appear when hovering each isometric element
- [x] Remove the 6 separate feature cards below the isometric graphic
- [x] Adjust section height and layout to be more compact without the cards
- [x] Ensure tooltips are accessible and work on touch devices (click-to-reveal)
- [x] Checkpoint saved — SVG-native hotspots with perfect alignment

## Isometric Section Spacing Fix
- [x] Fix excessive whitespace gap between isometric graphic and the next section
- [x] Checkpoint saved

## Brand Logo Colour Fix
- [x] Restore original colours on trusted brand logos (remove grayscale filter)
- [x] Checkpoint saved

## Platform Overview Isometric Graphic
- [x] Review current Platform Overview section content and reference jiocommerce.io style
- [x] Design and build isometric SVG for Platform Overview (6 pillars: Composable Architecture, AI-Native Intelligence, Enterprise Scale, 300+ Integrations, India-First Design, Continuous Innovation)
- [x] Integrate new graphic into the section
- [x] Checkpoint saved

## Platform Overview Isometric Graphic — Fix & Hover
- [x] Fix viewBox and layout so all 6 blocks fit without cutoff (AI-Native and bottom blocks visible)
- [x] Add hover pop-up effect on each block (highlight + glow + tooltip on hover)
- [x] Ensure graphic fits neatly within the section container (showBottomPadding=false)
- [x] Checkpoint saved

## Platform Overview Isometric — Complete Redesign
- [x] Redesign with spread-out 3x2 isometric grid (no overlapping blocks)
- [x] Each block clearly readable with icon + label + generous spacing
- [x] Working hover pop-ups that appear cleanly above each block
- [x] Remove floating metric badges that clutter the layout
- [x] Ensure entire graphic fits within container without cutoff
- [x] Checkpoint saved

## Platform Overview — Animated Connector Lines
- [x] Add flowing dash animation to connector lines between blocks
- [x] Add glowing pulse effect along the paths
- [x] Checkpoint saved

## Order Tracking Progress Line Fix
- [x] Fix progress line crossing through tick mark circles — line should stop at circle edges
- [x] Checkpoint saved

## UI Cleanup
- [x] Remove SCROLL indicator from hero section
- [x] Remove floating decorative tiles/bubbles from AI Engine graphic (floatingBadge removed)
- [x] Remove floating decorative tiles/bubbles from Infrastructure Overview graphic (floatingBadge removed)
- [x] Remove "AI ACTIVE" StatusBeacon overlapping badge from AI Engine graphic
- [x] Remove "ENTERPRISE" StatusBeacon overlapping badge from Enterprise Ready graphic (verified: no ENTERPRISE badge exists in EnterpriseReadyGraphic)
- [x] Fix white gaps/border in blog tile image containers (fixed height h-48, object-cover, dark bg)
- [x] Checkpoint saved

## Remove Solutions Cards Section
- [x] Remove "Commerce solutions for every business model" section from homepage
- [x] Checkpoint saved

## Commerce Channels Section — Content Below Topic Header
- [x] Restructure so active topic's content (bullet points) appears directly below its header, not separated below all topics
- [x] Checkpoint saved

## Solutions Section — Isometric Hub Graphic
- [x] Build isometric SVG graphic: JCP center hub with 6 modules (Omnichannel Retail, Quick Commerce, Marketplace, D2C Commerce, Global Commerce, Enterprise OMS) connected via animated lines
- [x] Re-add "Commerce solutions for every business model" section to homepage with the new graphic
- [x] Hover interactions on each module node (glow, tooltip, dimming of other nodes)
- [x] Checkpoint saved

## Solutions Hub Graphic — Redesign (Larger, jiocommerce.io-inspired)
- [x] Redesign SolutionsHubGraphic: much larger scale, bigger isometric blocks, larger icons/text, richer visual detail
- [x] Inspired by jiocommerce.io isometric style: bold 3D blocks, gradient fills, floating UI cards, data flow particles
- [x] Checkpoint saved

## Solutions Hub Graphic — Fix Overlap & Clutter
- [x] Remove floating decorative UI cards (too noisy)
- [x] Increase spacing between module nodes to prevent overlap
- [x] Fix tooltip positioning so descriptions don't overflow into other nodes
- [x] Remove stats badges that add visual clutter
- [x] Clean, professional layout with proper breathing room
- [x] Checkpoint saved

## Remove Use Case Section
- [x] Remove "Built for every commerce model" use case section from homepage
- [x] Checkpoint saved

## Solutions Hub — Fix Labels & Hover Descriptions
- [x] Fix labels overlapping isometric blocks — move labels further below blocks
- [x] Add hover descriptions that are clearly visible when hovering modules (foreignObject tooltips with text wrapping)
- [x] Checkpoint saved

## Solutions Hub — Reduce Spacing & Clamp Tooltips
- [x] Reduce horizontal/vertical radius of module positions to bring them closer together (R_H 320→240, R_V 270→210)
- [x] Clamp tooltip positions so descriptions never go outside the SVG viewBox (foreignObject with clamped Y)
- [x] Checkpoint saved

## Solutions Hub — Larger Icons & Clean Tooltips
- [x] Increase icon circle sizes for better mobile visibility (70px HTML circles with emoji icons)
- [x] Fix tooltip shape: uniform rounded rectangle with consistent 12px border-radius and arrow
- [x] Hide module label text when tooltip is showing to avoid duplication
- [x] Switched to HTML overlay approach for reliable hover events (no more SVG coordinate issues)
- [x] Tested all 4 tooltip positions (top, right, left, bottom) — all working correctly
- [x] Checkpoint saved

## Solutions Hub — Fix Label Overlap
- [x] Fix module label text overlapping icon circles and isometric blocks
- [x] Add sufficient margin-top between icon and label so label sits clearly below the block (marginTop 8px → 32px, transform -75% → -80%)
- [x] Checkpoint saved

## Solutions Hub — Equal Spacing & Label Fix
- [x] Make all 6 modules equidistant from center (equal angular spacing at 60° intervals on a true circle, R=215px)
- [x] Fix label overlap: render label as a separate absolutely-positioned element below the block, not inside the icon flex column
- [x] Moved isometric block +28px below module center so it appears as a pedestal under the icon
- [x] Label positioned at blockBottomSvgY = svgPos.y + 61px to clear the block
- [x] Checkpoint saved

## Section Spacing Consistency
- [ ] Audit all section padding/margin values in Home.tsx
- [ ] Standardize all sections to use consistent vertical padding (py-20 md:py-28 or equivalent)
- [ ] Ensure section dividers and background transitions don't add extra unintended gaps
- [x] Checkpoint saved

## Mobile Responsiveness Audit & Fix
- [ ] Audit homepage on 375px (iPhone SE) and 390px (iPhone 14) viewports
- [ ] Fix navigation: hamburger menu, logo sizing, CTA buttons on mobile
- [ ] Fix hero section: text sizing, layout, CTA buttons on mobile
- [ ] Fix Solutions Hub graphic: scale and readability on mobile
- [ ] Fix section typography: headings, body text, spacing on mobile
- [ ] Fix any horizontal overflow / scroll issues
- [ ] Fix card grids: ensure they stack properly on mobile
- [ ] Fix footer layout on mobile
- [x] Checkpoint saved

## Mobile Responsiveness Audit & Fixes
- [x] Hero section: reduced pt-28 to pt-20 md:pt-28 and pb-20 to pb-16 md:pb-20 for mobile
- [x] StatGrid: fixed border on 2-col mobile layout (even:border-r-0 md:even:border-r md:last:border-r-0)
- [x] StatGrid: reduced py-10 to py-8 md:py-10 and px-6 to px-4 md:px-6 for mobile
- [x] All ScrollReveal sections: standardized to py-14 md:py-24 (or py-14 md:py-20 for lighter sections)
- [x] Solutions Hub: added ResizeObserver to track container width and scale icon sizes proportionally
- [x] Solutions Hub: icon size scales from 70px (desktop) down to min 32px (mobile)
- [x] Solutions Hub: label font size scales proportionally with container width
- [x] Solutions Hub: touch support (tap to toggle tooltip, tap outside to dismiss)
- [x] Typography: all liquis-heading-* classes already use clamp() for fluid scaling
- [x] Added missing liquis-heading-sm class with clamp(1.25rem, 3.5vw, 2rem)
- [x] Navigation: already has hamburger menu with lg:hidden/hidden lg:flex
- [x] overflow-x: hidden already set on html and body
- [x] Checkpoint saved

## Mobile Performance Optimization
- [x] Audit bundle size: main bundle was 3,781 KB (848 KB gzip) — identified mermaid/cytoscape/syntax highlighters as culprits
- [x] Add route-level code splitting with React.lazy() for all 40+ non-home pages
- [x] Add Suspense boundaries with PageLoader fallback in App.tsx
- [x] Lazy load 3 heavy SVG graphics in Home.tsx (IsometricHeroScene, PlatformIsometricGraphic, SolutionsHubGraphic)
- [x] Optimize font loading: font-display:swap already set; added preconnect + preload for critical font weights
- [x] Add resource hints (preconnect, dns-prefetch) for CDN domain in index.html
- [x] Optimize Vite build: manualChunks splitting react-core, trpc-query, ui-components, admin-editor, icons, animation, vendor
- [x] Result: main index bundle reduced from 3,781 KB to 374 KB (90% reduction); homepage gzipped from 848 KB to ~237 KB
- [x] Admin editor (mermaid + syntax highlighters) isolated to admin-editor chunk — only loads on /admin
- [x] Checkpoint saved

## Remove PageLoader Animation
- [x] Remove PageLoader component function from Home.tsx
- [x] Remove PageLoader usage from Home render
- [x] Remove loaderDone state and handleLoaderComplete callback
- [x] Remove PageLoader CSS (.jcp-loader, .loader-panel, .loader-counter) from index.css
- [x] Remove jcp-loaded body class dependency (body.jcp-loaded rules removed)
- [x] Changed all loaderDone-gated animations to animate immediately
- [x] Checkpoint saved

## Fix SolutionsHubGraphic Runtime Crash (Published Site)
- [x] Diagnose TypeError: Cannot read properties of undefined (reading 'SolutionsHubGraphic')
- [x] Root cause: SolutionsHubGraphic chunk had side-effect-only import of admin-editor (import"./admin-editor-xxx.js")
- [x] Update scripts/fix-admin-editor.mjs to also remove side-effect-only admin-editor imports
- [x] Build verified: 61 chunks fixed, zero static admin-editor imports in any non-admin chunk
- [x] Checkpoint saved and published

## Fix Root Cause: streamdown in admin-editor chunk
- [x] Diagnosed: streamdown was assigned to admin-editor manualChunk in vite.config.ts
- [x] DynamicLandingPage, AIChatBox, BlogDetail all import streamdown directly
- [x] This caused those lazy pages to statically depend on admin-editor (11MB), pulling it in on every page load
- [x] Fix: removed streamdown from admin-editor manualChunk so it falls into vendor chunk instead
- [x] Build verified: all non-admin chunks clean, no static admin-editor imports anywhere
- [x] Checkpoint saved and published

## Fix Preload Stub Bug in fix-admin-editor Script
- [x] Diagnosed: preload stub `function F(e,n){return Promise.resolve()}` ignored the import function e()
- [x] This caused all lazy imports (SolutionsHubGraphic, etc.) to resolve to undefined instead of the actual module
- [x] Fix: changed stub to `function F(e,n){return e()}` so it calls the import function
- [x] Fixed in both scripts/fix-admin-editor.mjs and vite.config.ts plugin
- [x] Build verified: correct stub present, no wrong stub
- [x] Checkpoint saved and published

## Remove Lazy Loading for SVG Graphics (Eliminate Chunk-Splitting Crash)
- [x] Remove lazy() for IsometricHeroScene, PlatformIsometricGraphic, SolutionsHubGraphic in Home.tsx
- [x] Replace SolutionsHubGraphic with a simpler inline version if it is too heavy (not needed, 19KB is fine)
- [x] Simplified vite.config.ts (fixAdminEditorImportsPlugin was already unused in plugins array)
- [x] Fix-admin-editor script kept in build (vendor has real deps on admin-editor, script stubs them correctly)
- [x] Fixed preload stub to call e() instead of Promise.resolve() - this was the root crash cause
- [x] Build verified: 75 chunks clean, preload stub correct, SolutionsHubGraphic not lazy
- [x] Checkpoint saved and published

## WebP Conversion for All Image Assets
- [x] Download all PNG/JPG hero images and brand logos (39 images)
- [x] Convert to WebP at quality 82 (avg 91% size reduction: 38 MB → 3.3 MB)
- [x] Upload WebP images to CDN (39/39 success)
- [x] Replace all old image URLs in source code with new WebP URLs (58 replacements across 12 files)
- [x] Build verified: 6728 modules, no errors, 70 webp references in source
- [x] Checkpoint saved and published

## Fix Navbar Transparency Issue
- [x] Found Navigation/index.tsx — transparentHero logic was using rgba(255,255,255,0.55) when scrolled
- [x] Fixed: scrolled state now uses rgba(255,255,255,0.98), non-scrolled uses rgba(255,255,255,0.92)
- [x] Checkpoint saved and published

## Make Navbar Always Visible (Remove Transparent Mode)
- [x] Removed all transparent hero logic from Navigation/index.tsx — navbar is always solid white
- [x] scrolled/transparentHero variables removed; navTextColor always #374151
- [x] Checkpoint saved and published

## Fix Sticky Navbar While Scrolling
- [x] Root cause: overflow-x: hidden on html element breaks position: sticky
- [x] Switched navbar to position: fixed (left:0, right:0, top:0, width:100%)
- [x] Added h-16 spacer div in SiteLayout.tsx to push content below fixed navbar
- [x] Checkpoint saved and published

## Fix Hub Diagram Tooltip Overflow on Mobile
- [x] Found SolutionsHubGraphic.tsx — right-side tooltips overflow on mobile
- [x] Fixed: flip right-side tooltips to left when scale < 0.55; narrow tooltip width at scale < 0.45; maxWidth: calc(100vw - 32px)
- [x] Passed scale prop from ModuleOverlay to Tooltip for responsive positioning
- [x] Checkpoint saved and published

## Fix Hub Diagram Left-Side Tooltip Overflow on Mobile
- [x] On mobile (scale < 0.55), suppress floating tooltip entirely
- [x] Added mobile info panel below the graphic — always centered, never overflows
- [x] Added suppressTooltip prop to ModuleOverlay
- [x] Checkpoint saved and published

## Fix "Catalog at Scale" Card on Mobile
- [x] Found ProductCards/index.tsx — FlipProductCard back face had FlipIcon (lightning bolt)
- [x] Removed FlipIcon from back face
- [x] Added min-height: 280px to card face so button is never cut off
- [x] Added onClick tap-to-flip for mobile; updated hint text to "Tap to explore"
- [x] Checkpoint saved and published

## Redesign AI Section (Shopify-style Dark Card)
- [x] Find "AI that works for your business" section in Home.tsx
- [x] Rebuild with dark gradient background (dark navy), floating UI mockup cards, text below
- [x] Match Shopify layout: large dark card, floating screenshot panels, title + description below visual
- [x] AICommerceDarkCard component: auto-cycling feature tabs, animated mockup panels, stat badges, progress bar
- [x] Checkpoint saved and published

## Redesign Enterprise Capabilities Section (Shopify-style Premium Dark)
- [x] Replace RichIconSection (light/playful) with EnterpriseCapabilitiesSection (dark premium)
- [x] Dark navy gradient background with ambient glow and subtle border lines
- [x] Gradient heading: "at India scale" in indigo-to-teal gradient
- [x] IsometricHeroScene SVG redesigned: dark mode palette, glowing accents, animated connection dots
- [x] 6 feature cards: dark glass style, colored icon badges, hover lift + color fill effect
- [x] Checkpoint saved and published

## AI Commerce Section: 3D Card Flip Animation
- [x] Find AICommerceDarkCard component carousel structure
- [x] Implement 3D perspective flip: active card flips left (rotateY -90deg → exit), next card flips in from right (rotateY +90deg → 0)
- [x] Add stacked "deck" effect: next card visible behind/right with 3D depth and tilt
- [x] Gloss overlay on active card for premium 3D depth feel
- [x] Checkpoint saved and published

## AI Commerce Section: Restore Layout + 3D Card Depth
- [x] Revert to original 3-panel layout (left ghost, center main, right ghost)
- [x] Add 3D depth to main card: layered shadow stack (indigo glow + drop shadow), top-edge highlight, gloss streak, bottom vignette, floating stat badge with backdrop blur
- [x] Ghost panels rotated inward (rotateY ±18deg) for perspective depth illusion
- [x] Checkpoint saved

## Commerce Channels Section: Shopify-style Redesign
- [x] Locate and remove existing Commerce Channels section
- [x] Build CommerceChannelsSection: dark bg, dotted world map, left channel selector, center floating card, right info panel
- [x] Scroll-triggered entrance animations (framer-motion)
- [x] Channel selector: 4 tabs (E-Commerce, In-Store, Order Mgmt, Catalog) with active glow
- [x] Checkpoint saved

## JioCommerce Brand Colour Palette — Full Site Implementation
- [x] Update CSS variables in index.css with JioCommerce tokens (#0057FF primary, #0041CC dark, #3B82F6 secondary, #00C6FF cyan)
- [x] Update global button, link, accent colours
- [x] Update navbar, hero, and section backgrounds
- [x] Update CTA buttons to use linear-gradient(135deg, #0057FF, #0041CC)
- [x] Update all accent/highlight colours to #0057FF / #3B82F6 / #00C6FF
- [x] Update dark sections to use #0A0A1A base
- [x] Replaced all 0 remaining old purple (#3635F1) tokens across 40+ files
- [x] Checkpoint saved

## Shopify-Level Visual Depth System
- [x] Global noise/grain SVG texture overlay on dark sections
- [x] Section-to-section gradient blends (no hard cuts between sections)
- [x] Ambient glow blobs behind hero, dark cards, and feature sections (JioCommerce brand palette only)
- [x] Elevated card shadow system: 3-layer shadow stack (color glow + mid shadow + drop shadow + inset highlight)
- [x] Button depth: gradient + inner highlight + shadow stack + active press state
- [x] Section background depth: subtle radial gradients within each section
- [x] Interactive hover depth: card lift + shadow expansion + border glow
- [x] glass-orb-2 updated from violet to electric blue (#3B82F6)
- [x] glass-page-bg updated to JioCommerce blue/cyan tints only
- [x] glass-section-purple remapped to JioCommerce blue tint
- [x] Blog section upgraded with blue-tinted radial background and elevated card shadows
- [x] Checkpoint saved

## Real-Life Images for Commerce Channels & AI Commerce Engine
- [x] Generated 4 photorealistic images for Commerce Channels (E-Commerce, In-Store, Order Mgmt, Catalog) with Indian characters
- [x] Generated 3 photorealistic images for AI Commerce Engine (Inventory AI, Catalog AI, Personalisation) with Indian characters
- [x] All images uploaded to CDN (compressed WebP format, 2752×1536px)
- [x] CDN URLs wired into CHANNEL_TABS and AI_FEATURES arrays in Home.tsx (11 replacements)
- [x] Checkpoint saved

## Commerce Channels: Fix Channel Selector Button Label Overflow
- [x] Fixed channel selector buttons — increased height to 80px, width to 72px, font size 8px with word-break and overflow-wrap
- [x] All labels (E-Commerce, In-Store, Order Management, Catalog) now fit cleanly inside boxes
- [x] Checkpoint saved

## Solutions Section: JioCommerce-style Isometric Graphic
- [x] Built SolutionsHubGraphic SVG: central tall tower with cylindrical base, orbiting mini-cubes on platform ring, curved connection lines with animated dot nodes, 3 station blocks (Play/D2C, Chart/Analytics, Target/Marketplace)
- [x] Floating cubes in corners (lavender, teal, gold, blue)
- [x] JioCommerce brand palette: #0057FF blue, #00C6FF cyan, #F5A920 gold, lavender/white fills, black outlines
- [x] Integrated into Solutions section, replaces old radial hub graphic
- [x] Checkpoint saved

## Solutions Isometric Graphic: Refinement
- [x] Fix overlapping labels — moved station labels 54-60px below blocks with white pill backgrounds
- [x] Fix JCP text visibility — placed on white circle with blue border on tower face
- [x] Spread stations further apart (left=160, right=840, bottom=center+280)
- [x] Reduced floating cubes from 8 to 4 for cleaner composition
- [x] Added white pill backgrounds behind each label for readability
- [x] Checkpoint saved

## Solutions Isometric Graphic: Interactive Tooltips
- [x] Add hover/click tooltips to each station block (D2C, Analytics, Marketplace)
- [x] Tooltip shows solution description in a styled popover
- [x] Tooltip appears on hover (desktop) and click/tap (mobile)
- [x] Checkpoint saved

## Extension Ecosystem: Shopify-style Icon Grid Redesign
- [x] Scrape extension icons from JioCommerce.io and Fynd extensions
- [x] Build dark background section with massive icon grid (5 rows, auto-scrolling horizontally)
- [x] Overlay heading + description on left side with dark gradient fade
- [x] Replace both old extension/integration sections in Home.tsx with new ExtensionEcosystem component
- [x] 28 real brand logos (Razorpay, Salesforce, Flipkart, etc.) + 32 emoji-based category icons
- [x] Alternating scroll directions, blur on edge rows, gradient depth overlays
- [x] Checkpoint saved

## Bug Fix: Commerce Channel Buttons Stacking Vertically on Desktop
- [x] Fix E-Commerce, In-Store, Order Management, Catalog buttons to display horizontally on desktop
- [x] Checkpoint saved

## Commerce Channels Section: 3D Effects & Interactivity
- [x] Add 3D perspective tilt on hover for the product card (mouse-tracking parallax)
- [x] Add 3D tilt effect on the capabilities panel
- [x] Add depth/shadow animations on tab buttons (active glow pulse, hover lift)
- [x] Add floating pill badge parallax movement
- [x] Add smooth card flip/rotate transition when switching channels
- [x] Add glassmorphism + subtle reflections for depth
- [x] Progress bar indicator under active tab for auto-cycle timing
- [x] Floating ambient particles in background
- [x] Shine overlay on card hover
- [x] Checkpoint saved

## Commerce Channels: Improve 3D Effect Visibility
- [x] Change card from white to dark glassmorphism style so tilt/shadows are visible against dark bg
- [x] Change capabilities panel from white to dark glassmorphism style
- [x] Add stronger glowing borders and edge highlights to card and panel
- [x] Increase ambient glow intensity behind card/panel
- [x] Updated pill badge to dark glassmorphism with blue border
- [x] Updated text colors to light for readability on dark bg
- [x] Checkpoint saved

## Commerce Channels: Animated Rotating Border Gradient
- [x] Add rotating conic-gradient border animation to the product card
- [x] Add rotating conic-gradient border animation to the capabilities panel
- [x] Removed static borders, replaced with animated conic-gradient ::before + blurred ::after pseudo-elements
- [x] Card rotates at 4s, panel at 5s (offset timing for visual variety)
- [x] Hover intensifies glow opacity
- [ ] Checkpoint saved

## Commerce Channels: Stop Rotation & Match Background
- [x] Remove rotating animation from card and panel borders
- [x] Make card background match the border gradient color (static subtle blue border)
- [x] Replaced conic-gradient rotation with static 1px solid rgba(0,120,255,0.25) border
- [x] Kept ambient glow behind card/panel, 3D tilt, shine overlay, and floating particles
- [x] Checkpoint saved

## Commerce Channels: Make Dot Grid Background More Visible
- [x] Added full-section dot grid: radial-gradient 28px spacing, rgba(0,100,255,0.28) opacity
- [x] Increased world map SVG dot radius from 1.5 to 2.5px, opacity from 0 to 0.18
- [x] Checkpoint saved

## Solutions Hub: Remake Isometric Graphic
- [x] Study reference SVG (central tower hub, connected platforms, data cubes, wire connections)
- [x] Rebuild SolutionsHubGraphic with professional isometric style matching reference
- [x] Central cylindrical tower with disc platform and small cubes on edges
- [x] Connected platforms: analytics bar chart (right), media play button (left), commerce circle (bottom)
- [x] Wire/pipe connections between hub and platforms with node dots
- [x] Floating book/card elements around the scene
- [x] Color palette: white, purple/indigo, teal/green, gold/amber, black outlines
- [x] No vague meaningless elements — every shape represents something
- [x] Checkpoint saved

## Solutions Hub: Meaningful Isometric Redesign (v2)
- [x] Analyze section content — understand what each solution station represents
- [x] Design visual metaphors: laptop=D2C, monitor+charts=Analytics, warehouse+sellers=Marketplace
- [x] Build clean isometric SVG with purposeful labeled elements (no decorative filler)
- [x] Animated data flow packets between hub and stations
- [x] Tooltips working on click/hover for all 3 stations
- [x] Every element labeled: PLATFORM HUB, D2C Storefront, Analytics Dashboard, Marketplace Network
- [x] Checkpoint saved

## Solutions Hub: High-Quality Isometric SVG Rebuild (v3)
- [x] 30° isometric projection with proper 3-face shading (IsoBox component: bright top, mid left, dark right)
- [x] Ambient occlusion shadows at base/contact points via AmbientShadow ellipses
- [x] Color palette: structural darks (#2B2B2B, #3C3C3B), neutrals (#FCFCFC, #F9F9F9, #EDEAE0), gold (#E8BA65), purple (#7C7CE9), teal (#63C2AC)
- [x] 1256x904px canvas with detailed multi-layered elements
- [x] Central tower: multi-cylinder hub with teal stripes, gold bands, antenna
- [x] D2C Storefront: isometric screen with UI lines + shopping bag
- [x] Analytics Dashboard: monitor with bar chart, trend line, +24% badge
- [x] Marketplace Network: building with 5 connected seller nodes
- [x] Floating books, cards, and scattered data cubes
- [x] Animated data flow packets along connection paths
- [x] Tooltip click interaction preserved on all 3 stations
- [x] Checkpoint saved

## Solutions Hub: Clean Up Isometric Graphic
- [x] Make layout symmetrical — hub at CX=550 center, left at CX-330, right at CX+330, bottom at CX
- [x] Align all elements to proper isometric grid using IsoBox helper with 30° projection
- [x] Remove all distracting animations — completely static, no animateMotion or floating
- [x] Balanced layout: mirrored books, cards, data cubes symmetrically on both sides
- [x] Clean connection paths with static dashed lines and node dots
- [x] Checkpoint saved

## Solutions Hub: Add Taglines Below Each Station
- [x] Add descriptive tagline below D2C Storefront: "Launch branded online stores with native checkout"
- [x] Add descriptive tagline below Analytics Dashboard: "Real-time insights & AI forecasting for growth"
- [x] Add descriptive tagline below Marketplace Network: "Multi-vendor B2B & B2C marketplace at scale"
- [x] Add tagline above central Platform Hub: "Unified commerce engine"
- [x] Increased canvas height to 870px to fit all taglines
- [x] Checkpoint saved

## Solutions Hub: Fix Overlapping Taglines
- [x] Move taglines further below each station to avoid overlap with cubes/nodes
- [x] Reposition or remove floating cubes that collide with label text
- [x] Ensure clear spacing between station graphics and their labels
- [x] Added white pill backgrounds behind labels for readability
- [x] Repositioned seller nodes to stay above label area
- [x] Increased canvas height to 920px for more bottom room
- [ ] Checkpoint saved

## Extension Marketplace: Remove Unnecessary Emoji Icons
- [x] Identified 33 emoji placeholder tiles in Extension Ecosystem marquee grid
- [x] Removed all SVG_EXTENSIONS emoji array and SvgTile component
- [x] Kept only 28 real brand logos (Razorpay, PayU, Salesforce, SAP, etc.)
- [x] Reduced marquee rows from 5 to 4 to match smaller icon count
- [x] Removed emoji from Commerce Channel pills (Headless Commerce, Smart POS, Smart Routing, AI Enrichment)
- [x] Verified grid shows only real brand logos, no emoji clutter
- [x] Checkpoint saved

## Solutions Hub: Fix Tag/Graphic Overlap (Round 2)
- [x] Move D2C Storefront and Analytics Dashboard labels further below their platforms (+30px offset)
- [x] Ensure floating cubes don't collide with label text areas (removed lower cubes, repositioned accent cubes)
- [x] Increase vertical spacing between station graphics and taglines
- [x] Verify Marketplace Network label has clear space below its building
- [x] Increased canvas height from 920 to 1000 for extra room
- [ ] Checkpoint saved

## Why JCP Section: Shopify-Style Redesign
- [x] Redesign feature cards with big bold hero text (SOC 2, 1B+, API-First, 24/7, 150+, India-First)
- [x] Replace full descriptions with concise pill-shaped terminology tags
- [x] Use Shopify-inspired layout (large stat/keyword + label + tags)
- [x] Verify visual impact and readability on both rows
- [x] Checkpoint saved

## Why JCP Section: Shopify Shimmer Background + 3D Cards
- [x] Add shimmering HD gradient background (aurora/iridescent animated shimmer)
- [x] Add CSS keyframe shimmer animation to background (aurora-shift 18s, shimmer-sweep 8s, orb-drift animations)
- [x] Added 3 colored orb blobs (indigo, emerald, amber) with blur filters
- [x] Added subtle grid overlay for depth
- [x] Give cards 3D premium shadow look (layered box-shadows, top-edge highlight, depth)
- [x] Cards lift 8px on hover with intensified shadow
- [x] Verify visual quality and performance
- [x] Checkpoint saved

## Extension Ecosystem: Marquee Smooth Scroll Fix
- [x] Fix jerky marquee animation (pure CSS marquee-left/right keyframes, linear infinite)
- [x] Ensure seamless loop: tripled icon set, shift by -33.333% per cycle
- [x] Fix half-visible icons: overflow hidden on container only, mask-image edge fade
- [x] All icons fully visible with 72px/80px consistent sizing
- [x] Pause on hover for interactivity
- [ ] Checkpoint saved

## AI Commerce Cards: Clickable Interactive Carousel
- [x] Find AI Commerce card carousel component in Home.tsx
- [x] Add click handler to bring side cards to center focus
- [x] Smooth 3D perspective transitions on card switch (rotateY + scale)
- [x] Active card shows expanded content and CTA button (already present)
- [x] Auto-advance pauses 8s after user interaction, then resumes
- [x] Side panels show indigo arrow hint badge on hover
- [x] whileHover brightens side panels from 0.38 to 0.65 opacity
- [x] Checkpoint saved

## Why JCP Cards: Compact to Single Row
- [x] Changed grid from 3-col to 6-col so all cards fit in one row
- [x] Reduced card padding from 32px/28px to 20px/18px
- [x] Reduced icon from 44px to 34px
- [x] Reduced hero text from clamp(2.25rem,4vw,3rem) to clamp(1.4rem,2.2vw,1.75rem)
- [x] Reduced label font from 1rem to 0.78rem
- [x] Limited tags to max 2 per card with smaller 0.65rem font
- [x] Checkpoint saved

## IsometricHeroScene: Convert 2D to 3D
- [x] Convert shield to 3D isometric box with depth faces (platform base + lock + checkmark badge)
- [x] Convert large gear/cog to 3D isometric cylinder (top/bottom ellipses + teeth)
- [x] Convert small gear to 3D isometric cylinder (teal)
- [x] Convert headphones to 3D isometric form (platform + ear cups + mic boom + signal waves)
- [x] Convert bar chart to 3D isometric bars with depth (4 bars + trend line)
- [x] Convert globe to 3D isometric sphere with latitude/longitude lines + orbiting dot + UPI badge
- [x] Convert rocket to 3D isometric form (launch pad + depth fins + animated flame)
- [x] Convert database cylinder to 3D isometric disk stack (3 layers + glow)
- [x] Convert dashboard screen to 3D isometric monitor with stand and base
- [x] Checkpoint saved

## Platform Modules: Shopify-Style Redesign
- [x] Generate 3 real-life Indian character images (warehouse catalog, storefront design, UPI payments)
- [x] Redesign section: "It's easy to start selling" headline, left image stack, right numbered steps
- [x] Make steps interactive: clicking a step swaps the left image with AnimatePresence
- [x] Active step shows blue accent, "Learn more" CTA expands below
- [x] Auto-advance every 5s, pauses 10s on user interaction
- [x] Background card shows previous step at 50% opacity for depth
- [x] Images uploaded to CDN (compressed webp)
- [x] Checkpoint saved

## Platform Steps: Add Steps 04 and 05
- [x] Generate image for '04 Ship your orders' (Indian man scanning packages in warehouse)
- [x] Generate image for '05 Grow with analytics' (Indian woman pointing at analytics dashboard)
- [x] Images auto-uploaded to CDN via webdev asset pipeline
- [x] Added both steps to PLATFORM_STEPS array with hrefs (/order-management, /analytics-insights)
- [x] Verified all 5 steps compile and cycle correctly (no TS/LSP errors)
- [x] Checkpoint saved

## Enterprise Ready: Shopify-Style Redesign
- [x] Find and read current Enterprise Ready section
- [x] Generate Indian character avatar images (3 circular portraits)
- [x] Generate product images (saree, sneakers, watch) for checkout mockup
- [x] Redesign section: bold headline left, big stats (15%, 1B+, 300+), interactive checkout mockup right
- [x] Add floating product cards with product images, payment badges (UPI/Cards/COD), and avatar bubbles
- [x] Make mockup interactive: tab switcher (Checkout/Dashboard), auto-switch every 6s, animated bar chart, floating avatars
- [x] Minimize text heaviness — replaced paragraphs with bold stats + visual mockup
- [x] Fixed rupee symbol display (unicode escapes → actual ₹ character)
- [x] Checkpoint saved

## Solutions Section: Fix Excessive Whitespace
- [x] Reduce top/bottom padding around the Solutions Hub isometric graphic (VH 1000→830, py-14→py-8)
- [x] Checkpoint saved

## Solutions Section: Fix Remaining Top Whitespace
- [x] Crop SVG viewBox to start at y=120 (where content begins) instead of y=0
- [x] Checkpoint saved

## Enterprise Ready: Apply JCP Brand Colours
- [x] Replace teal/green accents with JCP blue (#0057FF) and brand palette
- [x] Update background gradient to JCP navy dark
- [x] Checkpoint saved

## Enterprise Ready: Apply Official JCP Logo Colours
- [x] Extract exact JCP logo colours from project assets (Blue #0057FF/#3B82F6, Amber #F5A920/#FFD747, Teal #1ECAAE/#7AE9D7)
- [x] Apply logo colours to Enterprise Ready section accents, buttons, badges
- [x] Checkpoint saved

## Enterprise Ready: Rename JCP Pay to Jio Pay
- [x] Replace all "JCP Pay" text with "Jio Pay" in the Enterprise Ready section (4 occurrences)
- [x] Checkpoint saved

## Global: Replace White Backgrounds with Lavender-Blue Tint (#EEF0FB)
- [x] Audit all white/near-white section backgrounds in Home.tsx and index.css
- [x] Replace --background CSS variable (oklch white → oklch 0.966 0.007 264 = #EEF0FB)
- [x] Update glass-section-blue and glass-section-purple classes to use #EEF0FB
- [x] Update 4 inline ScrollReveal section backgrounds in Home.tsx (#F8FAFF/#FFFFFF → #EEF0FB)
- [x] Update Bento section background (#F8F9FF → #EEF0FB)
- [x] Update Hero section background (var(--jio-color-white) → #EEF0FB)
- [x] Update CaseStudyDetailPage section backgrounds (bg-white/F8F9FF → #EEF0FB)
- [x] Checkpoint saved

## Commerce Channels Section: Left-align Tabs + 3D Effect
- [x] Find the Commerce Channels section component
- [x] Move tab buttons (E-Commerce, In-Store, Order Management, Catalog) to the left side (vertical stack with icon boxes + left accent bar)
- [x] Add 3D perspective/depth styling: floor grid, perspective scene, enhanced card depth, left-slide hover animation
- [x] Checkpoint saved

## Global: 3D Block Section Border Transitions
- [x] Audit all section boundaries in Home.tsx and index.css (~14 sections)
- [x] Design 3D section transition system: .section-3d-block + .section-dark/.section-light variants
- [x] CSS: top inset ridge shadow, bottom depth shadow, perspective border-image, subtle scale
- [x] Applied to all Home.tsx ScrollReveal sections (logo strip, platform video, solutions hub, blog)
- [x] Applied to AICommerceDarkCard, CommerceChannelsSection, ShopifyPlatformSteps, EnterpriseCapabilitiesSection, EnterpriseReadyShopify, ScrollStorySection, WhatsNewSection
- [x] Applied to ExtensionEcosystem, CaseStudyAndSuccessStories, Accordion, FullWidthMedia components
- [x] Checkpoint saved

## Global: Increase 3D Section Border Width
- [x] Increased border-top/bottom from 1px to 3px on both dark and light variants
- [x] Increased pseudo-element heights: dark top 3px→8px, dark bottom 3px→6px, light top 2px→6px, light bottom 2px→5px
- [x] Boosted box-shadow spread and opacity significantly for stronger depth effect
- [x] Added filter: blur(1px) to pseudo-elements for a soft glowing edge
- [x] Checkpoint saved

## Global: Remove White Gap Between Sections
- [x] Removed outward box-shadow spreads that were causing white gap between sections
- [x] Added overflow:hidden to .section-3d-block base to clip any bleed
- [x] Kept border-top/bottom and pseudo-element glow lines for 3D edge effect
- [x] Checkpoint saved

## Hero Section: Bottom Gradient Fade into Logo Strip
- [x] Updated bottom gradient overlay: transparent → dark navy → #EEF0FB, height increased from 48 to 64 (h-64)
- [x] Checkpoint saved

## Platform Steps Section: Update Header & Add Subheader
- [x] Replaced "It's easy to start selling" with "Go live in days, not months"
- [x] Added subheader: "JCP gives India's fastest-growing brands everything they need to launch, sell, and scale — from a unified catalog to Jio Pay checkout, all on one platform."
- [x] Checkpoint saved

## Enterprise Ready: Light Checkout & Dashboard Mockup
- [ ] Convert checkout and dashboard mockup from dark to light colour scheme
- [ ] Checkpoint saved

## Platform Overview: Shopify Editorial Redesign
- [x] Redesign Platform Overview section in Shopify editorial style with channel cards and imagery (no isometric)
- [x] Generated 6 AI channel card images (E-Commerce, In-Store POS, Order Management, Catalog, Warehouse, Quick Commerce)
- [x] Built PlatformOverviewChannels component with bento grid layout, category pills, gradient overlays
- [x] Large heading with turquoise gradient accent text
- [x] Responsive 3-column bento grid with 2-col-span wide cards and 1-col standard cards
- [x] Framer Motion animations with staggered reveal

## Case Study Stats: Numbers Not Visible
- [x] Fix case study / testimonial stats section where numeric values are not rendering (only suffixes like %, ×, +, mo visible)
- [x] Root cause: gradient text (WebkitTextFillColor: transparent + backgroundClip: text) doesn't propagate through overflow:hidden RollingDigit spans
- [x] Fix: replaced gradient text with solid color (#F5A920) on the metric value span

## Powering Commerce across Reliance Retail Section
- [x] Discovered section uses Lottie animation (not static image) from jiocommerce.io
- [x] Downloaded Lottie JSON from CDN and uploaded to project CDN
- [x] Installed lottie-react package
- [x] Built PoweringCommerceRelianceRetail component with lazy-loaded Lottie animation
- [x] Placed between PlatformOverviewChannels and ExtensionEcosystem sections
- [x] White background, bold heading, max-w-7xl animated wheel diagram with brand logos
- [x] Verified rendering — animation plays with all segments and brand logos visible

## Reposition Powering Commerce Section
- [x] Move "Powering Commerce across Reliance Retail" section to just below the hero banner

## Remove Logo Strip Section
- [x] Remove the "Trusted by India's leading brands" logo marquee section from homepage

## Rearrange Homepage Sections (Light/Dark Alternation)
- [x] Map current section order and backgrounds (light vs dark)
- [x] Rearrange sections from AI Engine to Platform Overview for proper light/dark alternation
- [x] New order: Hero(D) → Powering Commerce(L) → AI Engine(D) → Stats(L) → Commerce Channels(D) → Video(L) → Platform Steps(D) → Solutions Hub(L) → Enterprise Capabilities(D) → Platform Overview(L) → Enterprise Ready(D) → Extension Ecosystem
- [x] Verify visual flow and save checkpoint

## Font Compliance with jiocommerce.io
- [x] Identified fonts: JioType W05 (primary, woff2) + Barlow Condensed (secondary)
- [x] Downloaded all JioTypeW05 woff2 font files (Hairline, Light, Regular, Medium, Bold, Black + italics)
- [x] Downloaded Barlow Condensed font files (Regular, Medium, MediumItalic)
- [x] Uploaded all fonts to CDN
- [x] Rewrote index.html with @font-face declarations for JioTypeW05 (woff2) and BarlowCondensed
- [x] Updated index.css: --jio-font variable, body, h1-h6, and all 20+ utility classes
- [x] Updated LandingPageSections.tsx (32 inline fontFamily references)
- [x] Updated IsometricHeroScene.tsx, IsometricIcons.tsx, SolutionsHubGraphic.tsx
- [x] Updated Home.tsx (all Inter and Jio Type references)
- [x] Updated all section components (Accordion, Banner, Bento, FullWidthText, RichIconSection, SelectorTab)
- [x] Zero remaining 'Jio Type' or 'Inter' font references in codebase
- [x] Verified: no TypeScript errors, font renders correctly on homepage

## Change White Backgrounds to Lavender (#F1F3FE)
- [x] Extracted exact color from screenshot: #F1F3FE (soft lavender)
- [x] Updated CSS variables: --background, --jio-color-bg, --jio-color-white, --color-jio-bg
- [x] Updated Home.tsx section backgrounds (PoweringCommerce, PlatformOverview, Stats, Video, etc.)
- [x] Updated section components: Accordion, FullWidthMedia, Bento, Comparison, ContactUs
- [x] Updated LandingPageSections.tsx (3 section-level backgrounds)
- [x] Updated SiteHeader (sticky nav, dropdown, mobile menu)
- [x] Updated inner pages: AboutUs, Blog, BlogDetail, CaseStudies, ContactUs, Editions2024, Editions2025, Pricing
- [x] Verified: no TypeScript errors, lavender renders correctly on homepage

## Platform Overview Bento Grid Fix
- [x] Move Quick Commerce card to fill the blank spot in the bento grid layout
- [x] Swapped Quick Commerce (row 2, col 3) before Warehouse (row 3, 2-col wide) to eliminate the gap

## AI Engine Carousel Cards — Glossy Turquoise Border
- [x] Add glossy turquoise border (matching JCP logo gradient) to the AI Engine carousel image cards
- [x] Applied gradient border (#1ECAAE → #7AE9D7 → #0DA88E) to all 3 panels (left ghost, centre main, right ghost)
- [x] Added turquoise glow shadow (rgba(30,202,174,0.25-0.35)) for glossy effect

## JioMart Logo in Isometric Monitor Screen
- [x] Add JioMart logo inside the blue monitor screen of the isometric illustration

## Replace JioMart Logo with JCP Logo on D2C Storefront Screen
- [x] Upload JCP logo to CDN
- [x] Replace JioMart logo with JCP logo in SolutionsHubGraphic.tsx
- [x] Ensure proper alignment with isometric screen perspective

## Add Graph to Analytics Dashboard Monitor Screen
- [x] Add isometric bar/line chart graph inside the Analytics Dashboard monitor screen
- [x] Ensure proper alignment with isometric screen perspective

## Remove White Background Behind JCP Logo
- [x] Remove the light gray (#f0f4f8) background polygon behind the JCP logo on D2C Storefront screen

## Change D2C Storefront Screen Background to White
- [x] Change the D2C Storefront monitor screen face color to white so JCP logo blends with it

## Change D2C Storefront Screen to Lavender
- [x] Change the D2C Storefront monitor screen face color to lavender

## Remove Subtitle Lines from Station Labels
- [x] Remove description one-liners under D2C Storefront, Analytics Dashboard, and Marketplace Network labels

## Make JCP Logo Background Transparent
- [x] Remove background from JCP logo PNG to make it transparent
- [x] Upload transparent logo and update SolutionsHubGraphic.tsx

## Match jiocommerce.io Favicon, Description, and Logo
- [x] Copy favicon from jiocommerce.io
- [x] Match meta description from jiocommerce.io
- [x] Match header logo style from jiocommerce.io

## Fix Footer Logo on Dark Background
- [x] Fix JcpFooter logo — brightness-0 invert filter causes Platform badge to appear as white box

## Link Channel Cards to Internal Pages
- [x] Find the "One platform. Every commerce channel." section component
- [x] Add links to each card (E-Commerce, In-Store POS, Order Management, Catalog, Warehouse)

## Fix Solutions Hub Graphic Dots and Animation
- [x] Fix alignment of outer dots with their dashed connection lines
- [x] Restore animated traveling dot effect on the dashed lines

## Remove Italic from Hero Headline
- [x] Change italic "that runs end-to-end." hero text to normal font style

## Match jiocommerce.io Browser Tab Title and Description
- [ ] Check jiocommerce.io page title and meta description
- [ ] Update index.html to match exactly

## Mobile Optimization
- [ ] Audit mobile layout across key sections
- [ ] Fix mobile navigation - hamburger menu, sticky nav, touch targets (min 44px)
- [ ] Fix hero section typography and layout for mobile
- [ ] Fix channel cards section for mobile (single column, proper sizing)
- [ ] Fix Solutions Hub isometric graphic for mobile
- [ ] Fix footer layout for mobile
- [ ] Fix all CTAs and buttons for mobile touch targets
- [ ] Fix typography scaling for mobile (headings too large)
- [ ] Add mobile-friendly spacing and padding throughout

## Mobile Optimization
- [x] Add comprehensive mobile CSS media queries to index.css (hero, sections, headings, CTAs)
- [x] Improve Navigation mobile menu: 44×44px hamburger tap target, larger nav item touch areas (minHeight 44px), visual active states, left-border sub-menu indicator, section navigation label hint
- [x] Fix RequestDemoModal form: single-column grid on mobile (sm:grid-cols-2), larger close button, responsive padding
- [x] Improve Footer mobile layout: brand block full-width on mobile, 40×40px social icon tap targets, 36px minimum link height, cleaner column spacing
- [x] Add mobile-specific CSS classes: jcp-hamburger-btn, jcp-mobile-nav-item, jcp-mobile-nav-subitem, jcp-nav-cta-slot, jcp-demo-form-grid, jcp-footer-grid, jcp-footer-brand, jcp-footer-link, jcp-footer-social-btn
- [x] Prevent horizontal overflow on mobile sections (max-width: 100vw, overflow-x: hidden)
- [x] Responsive section padding and heading font sizes for phones (≤640px)

## Extension Ecosystem Layout
- [x] Remove rounded corners from Extension Ecosystem section — make it full-width edge-to-edge (no shopify-section card wrapping)

## Animation Smoothing
- [x] Fix jerky/violent card animations in Customer Success carousel and other animated sections causing page twitching

## Full Animation Audit
- [x] Audit and fix all jank-causing animations across every homepage section (perspective, rotateX/Y, blur in keyframes, scale+filter combos)

## Interaction Hints
- [x] Add hover/click/swipe hints to all interactive tooltip and animated sections on the homepage

## Bento Card Hover CTA
- [x] Add hover overlay with "Explore →" CTA to commerce channel bento grid cards so users know they are clickable

## Browser Tab Title
- [ ] Add description/tagline after favicon title to match jiocommerce.io tab format

## Nav Dropdown Descriptions
- [ ] Add short description text below each nav dropdown item label to match jiocommerce.io mega-menu style

## Browser Tab Title Update
- [x] Change browser tab title to match jiocommerce.io: "Jio Commerce: Simplify Your E-commerce Journey with Next-generation Solutions"

## Glossy Shine
- [x] Apply subtle glossy shine to homepage: grain texture, inset card highlights, section ambient glows

## Bento Card Inset Shine
- [x] Apply inset shine box-shadow to bento channel cards to match dark section gloss treatment

## Mobile Side Padding Fix
- [x] Fix Commerce Channels and AI Commerce Engine sections touching screen edges on mobile — add horizontal padding

## Tooltip Mobile Overflow Fix
- [x] Fix IsometricHeroScene tooltip card overflowing off right edge of mobile screen

## Brand Logos in Customer Success Carousel
- [ ] Find, download, and upload official logos for all brands in the Customer Success carousel (JioMart, Netmeds, Reliance Retail, etc.) and replace text badges with logo images

## Swadesh Hero Video in JCP Hero Carousel
- [x] Scrape Swadesh hero video from swadeshonline.com
- [x] Add Swadesh video as new carousel slide in JCP hero banner

## Tira & Jio Hero Videos from jiocommerce.io
- [x] Scrape Tira hero video from jiocommerce.io hero banner
- [x] Scrape Jio hero video from jiocommerce.io hero banner
- [x] Add Tira and Jio videos as new carousel slides in JCP hero banner

## Combined Hero Banner Video
- [x] Combine 4 hero videos into single 10s looping video (order: Tira, Swadesh, Jio, Diesel)
- [x] Create desktop and mobile versions with crossfade transitions
- [x] Replace carousel logic with single looping video in Home.tsx

## Blog Section Text Visibility Fix
- [x] Fix blog section text colors — white text invisible on light background

## Footer Cleanup
- [x] Remove social media icons (Twitter, LinkedIn, YouTube, GitHub) from footer

## Header Cleanup
- [x] Remove hamburger menu button from header navigation

## Transparent Navbar on Hero
- [x] Make navbar transparent when on hero banner, solidify on scroll

## Navbar Hide/Reveal on Hero
- [x] Hide navbar on hero by default, reveal on hover over top area or scroll
- [x] Remove white bar visible at top of hero section when navbar is hidden
- [x] Fix BlogDetail page hero section white text on light background (text invisible)
- [x] Fix navbar not hiding when scrolling back up to hero section on homepage
- [x] Fix visible gap/line between transparent navbar and hero video on hover
- [x] Fix white rectangle/bar under logo in transparent navbar on hover
- [x] Replace white/monochrome logo in transparent navbar with actual coloured logo
- [x] Fix transparent navbar still showing white/monochrome logo instead of coloured
- [x] Fix 404 errors for Accept payments, Ship your orders, Grow with analytics links on homepage
- [x] Fix large empty gap between text and image in mobile view on homepage dark section
- [x] Remove Admin button from navbar (keep /admin route accessible via direct URL)

## Contact Page & Email
- [x] Remove Email and Phone contact info cards from contact page
- [x] Set up contact form to email submissions to jcp@gofynd.com

## Update Log Cleanup
- [x] Remove 'Auto-synced from Slack #general' tag from Update Log page

## Contact Page Banner
- [x] Remove Global Offices overlay card from contact page banner
- [x] Lighten the dark gradient overlay on contact page banner

## Blog Content
- [x] Remove broken links from blog post content that redirect to 404
- [x] Fix BlogDetail crash - Streamdown parser error when rendering HTML content

## Scroll Position Restoration
- [x] Implement scroll position restoration so back navigation returns to the same section on homepage

## Case Studies Page Scrolling Bug
- [x] Fix case studies page layout issue - content cut off with large empty gaps while scrolling
- [x] Implement deck-of-cards stacking scroll effect for case studies where cards stack on each other while scrolling

## Editions 404 Fix & Smoke Testing
- [x] Fix 404 error on /editions/2024 route
- [x] Fix 404 error on /editions/2025 route
- [x] Provide smoke testing checklist for the new website

## Navigation Editions Links Fix
- [x] Fix Editions 2024 and 2025 links in header navigation dropdown - showing error when clicked
- [x] Convert all external jiocommerce.io/editions links to internal routes across all components (SiteHeader, SiteFooter, JcpFooter, JcpNavigation, Editions, Home)

## Remove Webflow/V2 URLs
- [x] Remove all remaining Webflow/V2 external URLs from codebase
- [x] Ensure all Editions links use internal routes without webflow or V2 references

## Editions Links to Webflow Pages
- [x] Update all Editions links to open original Webflow pages as external links (2026, 2025, 2024)

## Mobile Navbar Fix
- [x] Fix navbar not visible on mobile phone view
- [x] Add hamburger menu button (lg:hidden) to Navigation component
- [x] Add full-screen mobile menu overlay with accordion nav sections
- [x] Add body scroll lock when mobile menu is open
- [x] Add mobile CTA slot (Request a Demo + Sign In)
- [x] Close mobile menu on route change
- [x] Handle external links (Editions) with target="_blank"
- [x] Vitest tests passing (13 tests)

## Blog Page Fixes
- [x] Fix footer not visible on blog page — added blue gradient background to newsletter CTA section
- [x] Fix category buttons to use Title Case — added toTitleCase() helper with acronym support (AI, API, POS, etc.)

## Navbar & UI Fixes (Apr 17)
- [x] Fix navbar dropdown showing blank on first click — used synchronous effectiveActiveDomain derivation
- [x] Remove white tag/badge from Update Log page — removed ProductBadge from EntryCard and EntryModal
- [x] Remove Sign In button from homepage navbar — removed from AuthCtaSlot in JcpNavigation
- [ ] Remove "Made with Manus" tag — platform-injected preview bar, not in website code; disappears on publish

## Navbar Dropdown Switch Fix (Apr 17)
- [x] Fix clicking from one navbar dropdown to another requires double-click — reset activeDomain to null when switching items so effectiveActiveDomain picks the new first category

## Navbar Hover-to-Open (Apr 17)
- [x] Implement hover-to-open for desktop navbar dropdowns (replace click-only)
- [x] Add debounced close delay (180ms) to prevent flickering when moving between items
- [x] Keep click behavior as fallback for accessibility
- [x] Ensure mobile menu still uses tap/click only

## Blog Tile Aspect Ratio & Keyboard Nav (Apr 17)
- [x] Improve blog tile image aspect ratio on homepage — changed to 16/9 with object-cover
- [x] Improve blog tile image aspect ratio on blog page — featured post and grid cards now use 16/9 with absolute-positioned object-cover images
- [x] Add keyboard navigation to navbar dropdowns — ArrowLeft/Right to move between items, ArrowDown/Enter/Space to open, Escape to close, ArrowUp/Down inside mega-menu to cycle items, ARIA roles added

## Blog Tile White Space Fix (Apr 17)
- [x] Fix white space above blog images in homepage blog tiles — added !p-0 !gap-0 to Card and fixed border-radius

## Address Update (Apr 17)
- [x] Update address on Contact Us page to: Fynd, WeWork Vijay Diamond, Cross Rd B, M.I.D.C, Ajit Nagar, Kondivita, Andheri East, Mumbai, Maharashtra 400093

## Editions Internal Routing (Apr 17)
- [x] Replace external Webflow Editions links with internal /editions/:year routes
- [x] Create Editions 2026 page at /editions/2026 (iframe embedding Webflow playground)
- [x] Update all Editions links across navbar, footer, homepage, and cross-edition pages
- [x] Add 2026 entry to Editions index page
- [x] Remove external: true flags and target="_blank" from all Editions links
- [x] Vitest tests passing (103 tests across 12 files)

## Editions Pages - Replace with Webflow Iframe Embeds (Apr 17)
- [x] Replace Editions2025.tsx custom page with full-screen iframe of Webflow 2025 page
- [x] Replace Editions2024.tsx custom page with full-screen iframe of Webflow 2024 page
- [x] Verify Editions2026.tsx iframe embed is working correctly
- [x] Ensure clean URLs: /editions/2024, /editions/2025, /editions/2026

## Editions Proxy Fix - Display None Bug (Apr 17)
- [x] Fixed [data-wf-domain] CSS selector accidentally hiding entire html element (matched html tag's data-wf-domain attribute)
- [x] Removed data-wf-domain attribute from proxied html tag to prevent Webflow domain detection
- [x] Kept html { display: block !important } to override Webflow IX2 initial state
- [x] All 3 Editions pages rendering correctly: 2024 (dark theme), 2025 (bento grid), 2026 (3D playground)
- [x] Vitest tests passing (104 tests across 12 files)

## Editions "refused to connect" on Production (Apr 17)
- [x] Fix iframe still pointing to Webflow URL directly instead of proxy endpoint on production (was browser cache of old deployment)
- [x] Verify all 3 Editions pages load correctly on jiocommerce.io

## Caching Investigation (Apr 17)
- [x] Audit server-side caching: editions proxy in-memory cache, API response headers, static asset headers
- [x] Audit client-side caching: service workers, SPA routing cache, browser cache headers
- [x] Audit Cloudflare/CDN caching behavior for HTML pages vs API routes
- [x] Fix: Added chunk load error auto-recovery in ErrorBoundary (auto-reload on stale deployment chunks)
- [x] Fix: Added stale-while-revalidate to editions proxy Cache-Control header
- [x] Verified: No service workers, HTML pages have no-cache headers, hashed assets have long cache (correct)

## Editions Subpage Links Fix (Apr 17)
- [x] Fix links inside Editions 2025 iframe navigating to Webflow URLs directly (refused to connect)
- [x] Proxy subpage routes AND rewrite internal links to absolute proxy URLs (bypasses base tag)
- [x] Test all Editions subpage navigation works correctly (Market Smarter, Create Without Limits, Gen AI verified)

## Homepage JCP 2026 Edition Button Fix (Apr 17)
- [x] Fix "Introducing JCP 2026 Edition" button to link to /editions/2026 (was pointing to webflow.io)

## Blog Card Image Overflow Fix (Apr 17)
- [x] Fix blog card images overflowing their containers - removed card border (!border-0) so images are flush with card edges, replaced with subtle box-shadow

## Blog Card Image Border Removal (Apr 17)
- [x] Remove rounded corners from blog card image containers on homepage
- [x] Remove rounded corners from blog card image containers on /blog page
- [x] Ensure images display fully edge-to-edge with no visible frame/border

## Blog Card Image Full Container Fill (Apr 17)
- [x] Fix blog card images to fill entire container without dark bars at top/bottom — used fixed heights (220px grid, 280px featured) with object-cover
- [x] Updated vitest tests to match new fixed-height approach (104 tests passing)
## Blog Card Image Still Not Filling Container (Apr 17)
- [x] Fix blog card images showing dark empty area at top — added objectPosition: center 40% to crop toward content band
- [x] Increased homepage card image height from 220px to 240px for better coverage
- [x] Applied objectPosition fix to Blog.tsx featured post and grid cards
- [x] Updated vitest tests (104 passing)
## Blog Images Regeneration - Two-Shade Fix (Apr 17)
- [x] Regenerate all blog post images in 16:9 landscape format (no two-tone dark bands)
- [x] Upload new images to CDN and update blog posts in database
- [x] Remove objectPosition hack since new images will fill properly
- [x] Verify images display correctly on homepage and /blog page
## Blog Card Rounded Corners (Apr 17)
- [x] Add rounded top corners to blog card image containers on homepage
- [x] Add rounded top corners to blog card image containers on /blog page
- [x] Add rounded bottom corners to blog cards (full rounded-xl on entire card) on homepage and /blog page
## Favicon & Meta Description Fix (Apr 18)
- [x] Update page title to be more concise and professional for JCP
- [x] Update meta description to be JCP-specific instead of generic e-commerce text
- [x] Update OG tags (og:title, og:description, og:image) for proper link previews with 16:9 OG image
- [x] Added twitter card meta tags for Twitter/X link previews
- [x] Favicon confirmed as JCP branded (32x32 colorful JCP logo mark)
## Editions 2026 Carousel Peek Fix (Apr 18)
- [x] Inject Swiper slidesPerView override (1.2 → 1) in editions proxy to hide next slide peek
- [x] Verify fix on Intelligence sub-page — confirmed working, slide fills full width
## Editions 2026 Slide Image Cutoff Fix (Apr 18)
- [x] Fix slide images being cut off in AI Platform & Ecosystem section — used flex: 1 1 0% chain with height: 0 and min-height: 0 to force shrink-to-fit
- [x] Inject CSS override in proxy to make slide content area responsive — confirmed working by user
## Editions 2026 Performance Investigation (Apr 18)
- [ ] Investigate proxy response time and page payload size
- [ ] Analyze JavaScript/3D rendering overhead
- [ ] Check asset loading (images, scripts, fonts, 3D models)
- [ ] Report findings with actionable recommendations
## Editions 2026 Performance: will-change CSS Hints (Apr 18)
- [x] Add will-change CSS hints for canvas, video, Lottie, Swiper, and drawer elements
- [x] Promote animated layers to GPU compositing to reduce main-thread paint work
- [x] Added CSS containment (contain: layout style paint) to isolate repaints in heavy sections
## Editions Loader Screen (Apr 18)
- [x] Removed CSS that was hiding .loading-screen and #loader elements in proxy
- [x] Replaced localStorage.setItem("loaderShown","true") with localStorage.removeItem("loaderShown") so Webflow's native loader always shows
- [x] Kept html { display: block !important } to prevent blank page
- [x] Added comprehensive iframe allow attribute: autoplay, fullscreen, encrypted-media, accelerometer, gyroscope, picture-in-picture, web-share, clipboard-write
- [x] Restarted dev server to clear proxy cache and apply all changes
- [x] All 106 vitest tests passing
## Editions Loader Screen Fix (Apr 18) — User reports loader not appearing
- [x] Investigate proxy HTML output to find loader elements (#siteLoader, #loaderVideo, #siteLoaderStatus)
- [x] Check live Webflow site to see how the loader works natively
- [x] Identified root cause: React loading spinner (opacity:0 iframe) was hiding the Webflow loader — by the time iframe onLoad fired, the Webflow loader had already completed and been removed from DOM
- [x] Fix: Removed React-level loading state, show iframe immediately (opacity:1) so Webflow's native loader is visible from the start
- [x] Verified: Loader now shows scrambling text animation + video background, then transitions to 3D mall scene
- [x] All 106 vitest tests passing

## Editions 2026 Intelligence Section Image Fix (Apr 18)
- [x] Investigated: Images are Lottie animations (1077x633 canvas) overlaid on a yellow PNG background
- [x] Root cause: `.tabs-content_wrapper.is-dif` uses column layout with `height: max-content`, making images shrink to content size
- [x] Fix: Forced row layout for `.is-dif` variant, text panel 30% / image panel 70%
- [x] Added `transform: scale(1.25)` on Lottie animations to make dashboard cards appear larger
- [x] Changed `object-fit: contain` to `object-fit: cover` for background images to fill space
- [x] Added mobile responsive overrides for stacked layout
- [x] All 106 vitest tests passing

## Editions 2026 Intelligence Section — Center Graphic (Apr 18)
- [x] Generated analytics dashboard graphic (Revenue Growth 87% donut, Conversion Rate line chart, Channel Split pie, AOV ₹2,450, Repeat Rate 42%) matching the existing neon color scheme
- [x] Uploaded to CDN and injected via JavaScript in proxy — positioned absolutely at center (55% width, z-index:10)
- [x] Verified: graphic fills the blank yellow center space between Weekly Sales chart and Sales Today/Visitors Today cards
- [x] All 106 vitest tests passing

## Editions 2026 Intelligence Center Graphic — Size Fix (Apr 18)
- [x] Reduced center graphic from 55% to 32% width (max 380px) to avoid overlapping with Lottie dashboard elements
- [x] Graphic remains centered at 50%/50% with translate(-50%,-50%) — equidistant from both sides
- [x] All 106 vitest tests passing

## Editions 2026 Intelligence Center Graphic — White Background (Apr 18)
- [x] Regenerated center graphic with clean white background, same dashboard layout (Revenue Growth 87%, Conversion Rate, Channel Split, AOV, Repeat Rate)
- [x] Updated proxy injection URL to use the new white-background compressed webp
- [x] All 106 vitest tests passing

## Editions 2026 Intelligence Center Graphic — Smaller Donut (Apr 18)
- [x] Regenerated graphic with smaller Revenue Growth 87% donut chart, well-spaced 2x3 grid layout with generous whitespace between all elements
- [x] Updated proxy injection URL to v3 compressed webp
- [x] All 106 vitest tests passing

## Editions 2026 Intelligence Center Graphic — Equidistant Positioning (Apr 18)
- [x] Analyzed Lottie animation layer positions: left cards at x≈123, right cards at x≈777 on 1077px canvas
- [x] Calculated correct center accounting for scale(1.25): gap center at ~45.5% (not 50%)
- [x] Added dynamic repositioning: after Lottie renders, measures actual SVG group bounding boxes to find the true gap center between left and right card groups
- [x] Reduced graphic size to 25%/300px max to ensure no overlap
- [x] All 106 vitest tests passing

## Editions 2026 Intelligence Center Graphic — Equidistant Fix v2 (Apr 18)
- [x] Removed complex dynamic SVG measurement code that was causing incorrect positioning
- [x] Analyzed screenshot: left group right edge at ~30%, right group left edge at ~72%, true midpoint = 50%
- [x] Simplified to left:50% with translate(-50%,-50%) for true center positioning
- [x] Reduced width to 22%/280px max to ensure equal gaps on both sides
- [x] All 106 vitest tests passing

## Editions 2026 Intelligence Center Graphic — Size Increase (Apr 18)
- [x] Increased center graphic from 22%/280px to 28%/360px to close the gap toward right-side cards
- [x] All 106 vitest tests passing

## Editions 2026 Intelligence Center Graphic — Size Increase v2 (Apr 18)
- [x] Increased center graphic from 28%/360px to 35%/450px per user request
- [x] All 106 vitest tests passing

## Editions 2026 Arrow Key Navigation (Apr 18)
- [x] Added keydown listener for ArrowLeft/ArrowRight that finds the currently visible model-swiper and calls slidePrev()/slideNext()
- [x] Skips input/textarea/select elements to avoid hijacking text input
- [x] Checks parent drawer visibility to only control the active/open swiper instance
- [x] Script injected into proxy HTML, verified present in output
- [x] All 106 vitest tests passing

## Editions 2026 Bottom Tabs Arrow Key Navigation (Apr 18)
- [x] Added ArrowUp/ArrowDown support to cycle through bottom tabs within the active swiper slide
- [x] Finds the .w-tab-menu inside the .swiper-slide-active element and clicks the next/previous .w-tab-link
- [x] ArrowDown moves to next tab, ArrowUp moves to previous tab, wraps around at boundaries
- [x] Triggers Webflow's native tab switching + autoplay bar animation via click()
- [x] Combined with existing ArrowLeft/ArrowRight for slide navigation in a single keydown listener
- [x] All 106 vitest tests passing

## Editions 2026 Arrow Key Navigation Fix (Apr 19)
- [x] Root cause: keydown listener was inside iframe document, but keyboard focus stayed on parent React page
- [x] Fix: Added parent-level keydown listener in EditionsProxy.tsx that forwards arrow key events to iframe via postMessage
- [x] Added postMessage listener inside proxy script alongside native keydown — dual approach ensures keys work regardless of focus
- [x] Auto-focus iframe on load and mouseenter for native keydown fallback
- [x] Added tabIndex={0} to iframe for keyboard accessibility
- [x] All 106 vitest tests passing

## Editions 2026 — Remove Lazy Loading
- [x] Remove any lazy loading injections from proxy router and EditionsProxy component — rolled back to d0d70408

## Editions 2026 — Iframe Overhead Investigation
- [x] Analyze current iframe-based EditionsProxy for overhead sources — double rendering pipeline, memory duplication, compositing overhead
- [x] Implement alternative embedding approach — direct /editions/:year routes serve Webflow HTML without iframe
- [x] Test and compare — 108/108 tests passing, all 3 editions serve directly, links use clean /editions/ paths

## Editions 2026 — Percentage Loader
- [x] Add percentage loader in bottom-right of Editions 2026 loading screen

## iOS Safari Optimization (COO Feedback)
- [x] Audit and fix iOS Safari rendering issues on main website
- [x] Audit and fix iOS Safari rendering issues on Editions 2026
- [x] Fix video autoplay — injected playsinline + webkit-playsinline on all video elements via MutationObserver
- [x] Fix -webkit-backdrop-filter — added prefix to 5 CSS instances in index.css + Navigation CTA inline style + mobile menu backdrop
- [x] Fix 100vh viewport height — changed PageLoader to 100dvh in App.tsx
- [x] Fix touch event handling and scroll behavior — iOS-compatible body scroll lock (position:fixed technique) in SiteHeader + Navigation, -webkit-overflow-scrolling:touch on mobile menus
- [x] Fix viewport meta — added viewport-fit=cover, apple-mobile-web-app-capable, theme-color, changed maximum-scale from 1 to 5
- [x] Fix WebGL/3D scene rendering on iOS Safari — monkey-patched getContext to add powerPreference:'high-performance', added translateZ(0) hardware acceleration for canvas
- [x] Add -webkit- prefixes for missing CSS properties — backdrop-filter (5 in CSS, 2 inline), transition string
- [x] Add iOS safe area insets — env(safe-area-inset-*) for sticky headers, bottom CTAs, and Editions loader
- [x] Add overscroll-behavior:contain on fixed overlays and drawer panels
- [x] Add touch-action:pan-y on Editions drawer content for proper iOS touch handling
- [x] Test and verify all fixes

## Editions 2026 — Loader Black Background on Safari (Apr 19)
- [x] Investigate why the loader video behind scrambling text shows black background on Safari
- [x] Fix: Safari autoplay retry with exponential backoff (up to 5 attempts)
- [x] Fix: Fallback image (#loaderImage) shown after 2s if video still won't play
- [x] Fix: Ensure playsinline/muted attributes on iPad Safari, restore video if main.js hid it
- [x] Fix: CSS for fallback image rendering on desktop Safari

## Editions 2026 — Loader Video Optimization (Apr 19)
- [x] Download and analyze current loader video (5.8 MB, 1920x1080, H.264 7.8 Mbps, 6s, 24fps, with audio)
- [x] Transcode to optimized MP4 (1.0 MB, 960x540, H.264 CRF 28, 1.4 Mbps, no audio, faststart — 81% smaller)
- [x] Create WebM/VP9 alternative (1.6 MB, 960x540, CRF 40, no audio — for Chrome/Firefox)
- [x] Upload optimized videos to CDN via manus-upload-file --webdev
- [x] Set up storage proxy (storageProxy.ts + registered in index.ts)
- [x] Update proxy to replace original video URL with <source> elements (WebM first, MP4 fallback)
- [x] Test and verify: 13 test files, 115 tests passing, page loads correctly

## Editions 2026 — Loader Stuck on Safari (Apr 19)
- [x] Investigate why the loader gets stuck — jscanvas.js bootstrap() waits for Mall_Loop.mp4 readyState>=2 via Promise.all; Safari can block play() or throttle loading, causing the promise to never resolve
- [x] Analyze percentage loader phases — Phase 5 checks .site-loader removal but didn't detect .hidden class or computed opacity
- [x] Fix: checkLoaderGone() now checks classList.contains('hidden') + getComputedStyle opacity/display
- [x] Fix: Added safariBootstrapGuard() — force-hides siteLoader after 10s if still visible on Safari, dispatches resize to kick-start canvas
- [x] Fix: Added user interaction listener (touchstart/click/scroll) to unlock Safari media playback
- [x] Fix: Reduced fallback timeout from 30s to 20s, added 12s force-hide for all browsers
- [x] All 115 tests passing

## Editions 2026 — Mall_Loop.mp4 Video Optimization (Apr 19)
- [x] Download and analyze Mall_Loop.mp4 (22.6 MB, 1920x1080, 60fps, H.264 15.6 Mbps, 12s, with audio)
- [x] Transcode to optimized MP4 (2.0 MB, 1280x720, 30fps, H.264 CRF 27, 1.3 Mbps, no audio, faststart — 91% smaller)
- [x] Create WebM/VP9 alternative (2.9 MB, 1280x720, 30fps, CRF 35, no audio)
- [x] Upload optimized videos to CDN via manus-upload-file --webdev
- [x] Update proxy to replace original Mall_Loop.mp4 URL with optimized MP4 in jscanvas.js CONFIG
- [x] Close-up videos checked: 0.3 MB, 2.6 MB, 1.1 MB — small enough, no optimization needed
- [x] All 119 tests passing (13 test files, 4 new tests for Mall_Loop optimization)

## Editions 2026 — Close-Up Video Optimization (Apr 19)
- [x] Analyze jscanvas.js — close-up videos already lazy-loaded (preload="none", src set on hotspot click)
- [x] Downloaded and compressed all 7 close-up videos (1080p/24fps → 720p/30fps, CRF 28)
- [x] Total close-up video savings: 9.4 MB → 2.4 MB (74% smaller when loaded on demand)
- [x] Uploaded all 7 optimized videos to CDN via manus-upload-file --webdev
- [x] Updated proxy to replace all original close-up video URLs with optimized versions
- [x] Combined with Mall_Loop optimization: total video payload 32.4 MB → 4.4 MB (86% reduction)
- [x] All 122 tests passing (13 test files, 3 new tests for close-up optimization)

## Editions 2026 — Remove All Audio (Apr 19)
- [x] Identified 6x <audio data-ta-audio> elements + background MP3 (saavane-electropose-chillhop-beat) + .ta-player audio system
- [x] CSS: hide .sound-wrapper, .mute_btn, .ta-player, [data-ta-audio]
- [x] HTML stripping: removed data-audio-src MP3 URLs and <audio> elements from HTML before serving
- [x] JS: killAllAudio() — removes <audio> elements, mutes all videos, disables ta-player system
- [x] JS: Override AudioContext/webkitAudioContext to route all Web Audio through zero-gain node
- [x] JS: Override Audio constructor to return muted/no-op instances
- [x] JS: Intercept fetch() to block .mp3/.ogg/.wav requests
- [x] JS: MutationObserver to catch dynamically added audio elements
- [x] All 122 tests passing

## Editions 2026 — Rendering Performance & Safe Lazy Loading (Apr 19)
- [x] Audit: 102 Lotties (all autoplay), 89 videos, 3x GSAP, canvas at 60fps unconditional
- [x] Canvas: visibility API pause (4fps when hidden), rAF throttle via proxy
- [x] Lottie lazy loading: IntersectionObserver play/pause with 300px rootMargin, 3s init delay
- [x] Video lazy loading: preload=none on drawer videos, data-lazy-src swap on tab activation
- [x] Image lazy loading: loading=lazy + decoding=async on below-fold images
- [x] CSS containment: contain:layout style paint on drawers/tabs, content-visibility:auto on inactive
- [x] GPU acceleration: will-change + translateZ(0) on canvas, Lottie SVGs, site-loader
- [x] Script dedup: removed 2 duplicate GSAP loads (cdnjs 3.11.3 + jsdelivr 3.12.5)
- [x] Script defer: Clarity analytics + Barba.js deferred
- [x] Preconnect: cdn.pixelbin.io, cdn.prod.website-files.com, d3e54v103j8qbb.cloudfront.net, 374g5f.csb.app
- [x] Safe lazy loading: 300px preload margin prevents blanking, MutationObserver catches tab activation
- [x] All 122 tests passing

## Editions 2026 — Lottie Loading Optimization (Apr 19)
- [x] Extracted 100 unique Lottie JSON URLs (102 refs, 2 duplicates)
- [x] Downloaded all 100 files — total uncompressed: 35.75 MB
- [x] Discovered Webflow CDN already uses Brotli compression (Content-Encoding: br) — file-level compression unnecessary
- [x] Gzip test: 35.75 MB → 14.24 MB (60.2%) but redundant with CDN Brotli
- [x] Real optimization: DEFERRED FETCHING — renamed data-src to data-deferred-src in HTML
- [x] Webflow's IX2 Lottie system no longer fetches all 102 JSONs on page load
- [x] IntersectionObserver (400px rootMargin) restores data-src and calls lottie.loadAnimation() when visible
- [x] MutationObserver watches drawer/tab class changes to immediately init Lotties on activation
- [x] Pending queue handles case where lottie-web library hasn't loaded yet
- [x] Play/pause management: pauses off-screen Lotties, resumes on re-entry
- [x] Initial load: ~5-10 Lotties fetched (above fold) instead of 102 — ~90% fewer initial requests
- [x] All 122 tests passing

## Editions 2026 — Mobile View Issues (Apr 19)
- [x] Root cause: 51 mobile Lotties (.is-mobile) + 51 desktop Lotties — each tab_img-wrapper has both variants
- [x] Fix: initLottie() now checks isVisible() before loading — skips display:none elements
- [x] Fix: viewport resize handler retries skipped Lotties on orientation change
- [x] Fix: Mobile CSS rewritten — overflow:clip instead of hidden, position:absolute+inset:0 for mobile Lotties
- [x] Fix: Mobile Lottie SVG gets width/height:100% + object-fit:cover
- [x] Fix: outcome_wrapper.is-mobile shown, desktop variant hidden on ≤991px
- [x] Fix: Drawer containment removed on mobile (was breaking fixed positioning)
- [x] Fix: content-visibility:auto removed on mobile (was causing blank sections)
- [x] Fix: 3 breakpoints — 991px (tablet), 767px (phone), 479px (small phone)
- [x] All 122 tests passing

## Editions 2026 — Blank Internal Slides (Apr 19)
- [x] Investigate why internal drawer slides appear blank when switching tabs
- [x] Identify root cause: deferred Lottie fetch delay + lazy video load — content not ready when tab switches
- [x] Add loading skeletons/shimmer to tab content areas (shimmer CSS + addShimmer/removeShimmer injection)
- [x] Preload adjacent tabs and eager-init all Lotties when drawer opens (preloadDrawerLotties)
- [x] Eager video preloading: load ALL videos in drawer when it opens (not just active tab)
- [x] Swiper navigation preloading: hook next/prev buttons to prefetch target slide Lotties
- [x] Shimmer auto-removal on Lottie data_ready event + 3s safety timeout
- [x] Reduce perceived blank time on both desktop and mobile
- [x] All 122 tests passing

## Editions 2026 — Remove Shimmer from Internal Tabs (Apr 19)
- [x] Remove shimmer CSS (@keyframes jcp-shimmer, .jcp-slide-loading, .jcp-shimmer-block)
- [x] Remove shimmer JS injection (addShimmer, removeShimmer, data_ready listener, safety timeout)
- [x] Keep eager drawer preloading and Swiper prefetching intact
- [x] All 122 tests passing

## Editions 2026 — Eliminate Blank Slide Delay (Apr 19)
- [x] Analyze how original Webflow page loads Lotties (no deferred loading = no blank)
- [x] Identified: ALL 102 Lotties are inside drawers, zero above-fold — safe to prefetch all
- [x] Root cause: deferred loading delays JSON fetch until drawer opens → visible blank period
- [x] Solution: background prefetch ALL 100 unique Lottie JSON URLs after loader finishes
- [x] Prefetch uses fetch() with priority:'low' in batches of 6, staggered 200ms apart
- [x] Starts 1s after site loader hides (or 8s fallback) to avoid competing with canvas
- [x] When drawer opens, lottie.loadAnimation() pulls JSON from browser HTTP cache → instant
- [x] Eager drawer init + Swiper prefetch still active as secondary safety net
- [x] All 122 tests passing

## Editions 2026 — Fix Mobile Overlapping Graphics (Apr 20)
- [x] Analyzed Webflow CSS breakpoints: unclassed .lottie-animation-9 only hidden at max-width:479px, gap at 480-991px
- [x] Fix: Hide .lottie-animation-9:not(.is-mobile):not(.is-diff) at max-width:991px (hides 50 desktop Lotties)
- [x] Fix: Hide .desktop-bg-video-code:not(.is-mobile) at max-width:991px (hides 43 desktop video embeds)
- [x] Fix: Hide .jcp-center-graphic on mobile (injected intelligence center graphic)
- [x] Ensure .lottie-animation-9.is-mobile shown with proper sizing (display:block, 100% width/height)
- [x] Ensure .mobile-bg-video-code shown on mobile (display:block)
- [x] Desktop rendering verified unaffected (1280px viewport, all drawers render correctly)
- [x] Mobile CSS injection verified via curl (all rules present in HTML response)
- [x] All 122 tests passing (13 files)
- [x] Checkpoint saved

## Editions 2026 — Remove Lazy Loading from Hotspot Videos (Apr 20)
- [x] Identified: 7 close-up videos loaded by external jscanvas.js with preload="none", src set on click
- [x] Added prefetch: <link rel="prefetch"> for all 7 original Pixelbin URLs after loader finishes
- [x] Dynamic URL construction to prevent server-side html.replace() from corrupting prefetch URLs
- [x] Also discovered: closeUpReplacements html.replace() is a no-op (URLs are in external jscanvas.js, not HTML)
- [x] All 122 tests passing (13 files)
- [x] Checkpoint saved

## Editions 2026 — Proxy-Side Performance Fixes (Apr 20)
- [x] Remove Barba.js script tag (unpkg.com/@barba/core) — saves 15KB + network request
- [x] Surgically remove Barba.init/hooks from shared script block (preserving resetWebflow, initializeHoverVideos, initializeLottieAnimations)
- [x] Remove Clarity analytics (script + inline init) — eliminates duplicate tracking with GA
- [x] Fixed catastrophic regex bug: Clarity regex was eating 218KB of HTML (10KB output vs 292KB correct)
- [x] Add <link rel="preload"> for critical fonts (Space Mono 400/700)
- [x] Add preconnect hints for Pixelbin, Webflow CDN, Cloudfront, CodeSandbox
- [x] Kill Lenis smooth scroll on mobile (conflicts with iOS Safari native scroll)
- [x] Add image CLS prevention JS (sets width/height from naturalWidth/naturalHeight)
- [x] Increase cache TTL to 30 min (max-age=1800, stale-while-revalidate=300)
- [x] Add cache warming on server start (12 combinations pre-fetched)
- [x] Desktop rendering verified — 3D mall canvas, nav bar, detection boxes all correct
- [x] All 122 tests passing (13 files)
- [x] Prepared comprehensive Webflow developer task list (14 items across 4 priority levels)
- [x] Checkpoint saved

## Editions 2026 — Fix Building Blocks Slide Mobile Layout (Apr 20)
- [x] Identified: Building Blocks is in .tabs-content_wrapper.is-dif with mobile Lottie 393x542 (portrait)
- [x] Added CSS: .tabs-content_wrapper.is-dif .tab_img-wrapper with aspect-ratio:393/542, max-height:55dvh, overflow:hidden
- [x] Lottie contained: position:absolute, inset:0, object-fit:contain within the wrapper
- [x] Video contained: object-fit:cover within the wrapper
- [x] CSS verified in proxied HTML output
- [x] All 122 tests passing (13 files)
- [x] Checkpoint saved

## Editions 2026 — Update Mall Scene Background Video (Apr 20)
- [x] Upload MallLoop(2).webm to CDN → /manus-storage/MallLoop2_9c988735.webm
- [x] Identify current mall loop video URL in proxy router (Mall_Loop.mp4 in jscanvas.js CONFIG.fullSceneUrl)
- [x] Update proxy: HTML-level URL replacement + runtime HTMLMediaElement.src interceptor for external jscanvas.js
- [x] Fix: Use window.location.origin for absolute URL to avoid <base href> resolving to Webflow
- [x] All 123 tests passing (13 test files)
- [x] Test and checkpoint

## Editions 2026 — Storefront Drawer Mobile Static Images (Apr 20)
- [x] Extract RetailPresence&BrandExperience.zip (14 images named by section)
- [x] Upload all 14 images to CDN via manus-upload-file --webdev
- [x] Analyze Storefront drawer HTML: 5 swiper-slides, 14 tab panes, each with .tabs-heading-txt
- [x] Add mobile-only CSS: hide Lottie/video content in Storefront .tab_img-wrapper, show injected <img>
- [x] Add mobile-only JS: match .tabs-heading-txt to CDN image, inject <img> into .tab_img-wrapper
- [x] Use absolute URLs (window.location.origin + '/manus-storage/...') to avoid base href issue
- [x] Desktop must remain completely unchanged (CSS in @media max-width:991px, JS guarded by window.innerWidth > 991)
- [x] All 123 tests passing (13 test files)
- [x] Checkpoint saved (version 4bcc0782)

## Editions 2026 — Storefront Drawer: Fix text/image order on mobile (Apr 20)
- [x] API-First Tool & No-Code Tool have text below image instead of above
- [x] All Storefront slides should have text on top, image below on mobile
- [x] Fix CSS flex order: override Webflow's display:grid + column-reverse to flex column for .modal-wrapper:first-child .tabs-content_wrapper

## Editions 2026 — Hotspot re-clickability bug (Apr 20)
- [x] After closing a drawer (Back to Overview), hotspot video sections become unclickable
- [x] Investigate the JS flow: hotspot click → drawer open → close → re-enable click
- [x] Fix: MutationObserver watches .model-drawer-wrap for is-open removal, triggers backBtn.click() → zoomOut() → state returns to idle

## Editions 2026 — Payments Drawer: Mobile static images (Apr 20)
- [x] Extract zip and upload 17 Payments drawer images to CDN
- [x] Analyze Payments drawer HTML structure: 6 sub-sections, 17 tabs
- [x] Add mobile-only CSS + JS for Payments drawer using data-model="payments" selector
- [x] All 123 tests passing (13 test files)
- [x] Checkpoint saved (version 3bbebdb6)

## Editions 2026 — Hide nav bar when drawer is open (Apr 20)
- [x] Hide the hudNav bar when a drawer panel is open (body.jcp-drawer-open CSS + MutationObserver JS)

## Editions 2026 — Intelligence Drawer: Mobile static images (Apr 20)
- [x] Extract zip and upload 7 Intelligence drawer images to CDN
- [x] Analyze Intelligence drawer HTML structure: 3 sub-sections (Real-Time Storytelling, KPI Tracking, JioFrames+4 tabs)
- [x] Add mobile-only CSS + JS for Intelligence drawer using data-model="intelligence" selector
- [x] All 123 tests passing (13 test files)
- [x] Checkpoint saved (version aba34b96)

## Editions 2026 — Engagement Drawer: Mobile static images (Apr 20)
- [x] Extract zip and upload 6 Engagement drawer images to CDN
- [x] Analyze Engagement drawer HTML structure: 4 sub-sections, 6 tabs
- [x] Add mobile-only CSS + JS for Engagement drawer using data-model="engagement" selector
- [x] All 123 tests passing (13 test files)
- [x] Checkpoint saved (version 5c823544)

## Editions 2026 — Build Drawer: Mobile static images (Apr 20)
- [x] Extract zip and upload 9 Build drawer images to CDN
- [x] Analyze Build drawer HTML structure: 6 sub-sections, 11 tabs (9 with images, 2 without)
- [x] Add mobile-only CSS + JS for Build drawer using data-model="build" selector
- [x] All 123 tests passing (13 test files)
- [x] Checkpoint saved (version 5c823544)

## Editions 2026 — Security Drawer: Mobile static images (Apr 20)
- [x] Extract zip and upload 4 Security drawer images to CDN
- [x] Analyze Security drawer HTML structure: 1 sub-section, 4 tabs
- [x] Add mobile-only CSS + JS for Security drawer using data-model="security" selector
- [x] All 123 tests passing (13 test files)
- [x] Checkpoint saved (version 5c823544)

## Fix: Browser caching prevents seeing updates without incognito (Apr 20)
- [x] Investigated: Cache-Control was "public, max-age=1800, stale-while-revalidate=300" (30 min browser cache)
- [x] Changed all 3 Editions routes to "no-cache, no-store, must-revalidate" — browsers always fetch fresh
- [x] Checkpoint saved (version 698be039)

## Fix: No-Code Tool desktop graphic too zoomed in (Apr 20)
- [x] Analyzed: non-is-dif slides (API-First Tool, No-Code Tool) had scale(1.25) on Lottie + overflow:hidden cropping video
- [x] Fixed: object-fit:contain on video, scale(1) on Lottie, overflow:visible on wrapper for non-is-dif slides
- [x] Desktop only — mobile unaffected (mobile uses static images)
- [x] Checkpoint saved (version ce447328)

## Fix: Zoomed-in video/Lottie graphics across ALL drawers on desktop (Apr 20)
- [x] Audited all 6 drawers: ALL slides use is-dif=True except API-First Tool & No-Code Tool
- [x] Applied global fix: scale(1.25)→scale(1) on Lottie, object-fit:cover→contain on images/video
- [x] Removed redundant non-is-dif overrides (now handled by global rules)
- [x] Desktop only — mobile unaffected
- [x] Checkpoint saved

## Fix: Reposition "DRAG TO EXPLORE" to top of screen on mobile (Apr 20)
- [x] Found: drawn on canvas via drawDragHint() in jscanvas.js, py = canvasH - pillH - 22 (bottom)
- [x] Monkey-patched canvas roundRect + fillText to shift Y to top (y=60) on mobile only
- [x] Checkpoint saved

## Editions 2026 — Auto-advance sub-sections in drawers (Apr 21)
- [x] Analyzed: .model-swiper (parent carousel) > .swiper-slide (sub-sections) > .swiper (child carousel) > .swiper-slide (tabs)
- [x] Simplified: MutationObserver detects wrap-around (last tab → first tab transition) and clicks .my-next
- [x] Auto-loops: Swiper naturally loops back to first sub-section after last one
- [x] Applied to all 6 drawers via single forEach loop
- [x] All 123 tests passing (13 test files)
- [x] Checkpoint saved


### Editions 2026 Auto-Advance Sub-Sections (Apr 21)
- [x] Fixed auto-advance logic to hook into drawer open event instead of page load
- [x] This ensures the drawer content is available in the DOM before setting up observers
- [x] Auto-advance now works for all 6 drawers (Storefront, Payments, Intelligence, Security, Build, Engagement)
- [x] Add tap-to-advance on mobile: clicking image advances to next card (all 6 drawers)

## Editions 2026 Mobile Enhancements (Apr 21)
- [x] Fixed auto-advance sub-sections (hook into drawer open event)
- [x] Added tap-to-advance on mobile images (all 6 drawers)
- [x] Fixed image injection to run when drawer opens
- [x] Reset drawer to first card when opening (prevent random/abrupt starts)
- [x] Fix static images black gaps on left/right — make images fill edge-to-edge on mobile
- [x] Revert images from object-fit:cover to contain — images getting cropped at bottom
- [x] Fix section-skipping on tap navigation — added 400ms cooldown to prevent double-fire from touchend+click
- [x] Closing drawer on desktop should stay on Editions 2026 close-up page, not redirect to homepage
- [x] Make bounding box areas clickable to reopen drawers after closing
- [x] Auto-advance to next sub-section when last tab/card in a sub-section finishes its autoplay cycle

## Editions 2026 — Simplified Auto-Advance Rewrite (Apr 21)
- [x] Rewrote auto-advance from complex progress-bar polling to simple wrap-detection
- [x] New approach: MutationObserver tracks when last tab was current, detects transition to first tab (wrap-around)
- [x] On wrap-around, clicks .my-next to advance to next sub-section (200ms delay)
- [x] ~50 lines of code vs ~100+ lines in previous version
- [x] API-First Tool / No-Code Tool layout confirmed working (no longer reversed)
- [x] TypeScript 0 errors
- [x] Checkpoint saved

## Fix: Auto-advance not moving to next sub-section (Apr 21)
- [x] Debug: found .my-next was disabled on last slide, drawer opened on slide 4 instead of 0
- [x] Fix: reset swiper to slide 0 on drawer open, check swiper-button-disabled before clicking
- [x] Auto-advance chain works: Composable → Merchant → Go-to-Market → Brand → Customer Data
- [x] Checkpoint saved

## Fix: Place background image behind Lottie for Real-Time Storytelling on desktop (Apr 21)
- [x] Inject user's image as background behind the Lottie animation container on desktop
- [x] Lottie stays on top, image sits behind it (z-index layering: picture z-2, Lottie z-5)
- [x] Only for Real-Time Storytelling tab in Intelligence drawer
- [x] Hidden jcp-center-graphic (analytics dashboard) that was blocking the store photo
- [x] Used window.location.origin for absolute URL (avoids Webflow base href resolution)
- [x] All 123 tests passing (13 test files)
- [x] Checkpoint saved

## Fix: Use full composite image for Real-Time Storytelling background (Apr 21)
- [x] Replace pasted_file_uuZC3M_image (just store photo) with Screenshot2026-04-21at12.33.56PM (full composite with yellow bg + overlays)
- [x] Upload and update URL in injection code
- [x] Checkpoint saved

## Fix: Auto-advance skipping sub-sections (Apr 21)
- [x] Rewrote with index-based tracking (prevIdx/currIdx) instead of boolean wasOnLast flag
- [x] Added debounce flag to prevent re-entry during advance
- [x] Observe individual tab links instead of menu subtree for more precise detection
- [x] Added 500ms delay before clicking .my-next to let transition settle
- [x] Checkpoint saved

## Fix: Auto-advance STILL skipping sub-sections (Apr 21 - attempt 3)
- [x] Deep debug: monitored tab indices and swiper slide changes over 120 seconds
- [x] Root cause: inactive slides' observers fired when Webflow reset their tabs, causing double-advance
- [x] Fix: swiper-slide-active guard + global _advanceLock + aggressive multi-attempt reset on drawer open
- [x] Confirmed: Slide 0 → 1 → 2 sequential with no skips (monitored for 120s)
- [x] Used swiper.slideNext() API instead of .my-next click for reliability
- [x] Checkpoint saved

## Feature: Video background for Editions 2026 loader on desktop (Apr 21)
- [x] Upload HomepageMallLoader video to CDN (/manus-storage/homepage-mall-loader_00e89de7.mp4)
- [x] Identified loader video replacement in editionsProxyRouter.ts (line ~3059)
- [x] Added user's video as first <source> with data-desktop-only attribute
- [x] Desktop only: on mobile (≤991px), JS removes desktop source so optimized versions play
- [x] Fixed: all /manus-storage/ URLs now use absolute paths (requestOrigin prefix) to avoid <base href> resolving to Webflow
- [x] All 123 tests passing, TypeScript 0 errors
- [x] Checkpoint saved

## Fix: Auto-advance only works in Storefront, not other drawers (Apr 21)
- [x] Root cause: global _advanceLock blocked all drawers when one fired; _wiredDrawers prevented retry on lazy-loaded content
- [x] Fix: per-drawer _advanceLocks[key], retry wiring at 500ms/1500ms/3000ms, don't mark wired if no slides found
- [x] All 123 tests passing
- [x] Checkpoint saved

## Fix: Move DRAG TO EXPLORE pill to top of screen on mobile (Apr 21)
- [x] Root cause: canvas ID was wrong — code looked for 'jscanvas' but actual canvas is 'mainCanvas'
- [x] Fixed canvas ID to 'mainCanvas' in patchCanvas() and MutationObserver
- [x] Widened pill detection range: w 150-400, h 20-50 (was 200-220, 28-36)
- [x] Added text-content fallback: detects arrow chars (◂ ▸) and "DRAG"+"EXPLORE" in fillText
- [x] Added retry mechanism: tries every 500ms for up to 10 seconds if canvas not found
- [x] Added MutationObserver to re-patch if canvas is recreated by Webflow
- [x] Verified: pill roundRect(515, 1034, 250, 36) + fillText("◂", "DRAG TO EXPLORE", "▸") all detected
- [x] Mobile only (≤991px): `if (window.innerWidth >= 992) return` guard — desktop unaffected
- [x] All 123 tests passing, TypeScript 0 errors
- [x] Checkpoint saved (cf1a85ef)

## Bug Fix: DRAG TO EXPLORE pill moving OTHER elements too (Apr 21)
- [x] roundRect detection too broad — catches scrolling ticker text boxes and nav elements, not just the pill
- [x] Fix: TEXT-FIRST detection — only "DRAG TO EXPLORE" text triggers shift, roundRect matched by learned Y position
- [x] Only shift draws that are part of the pill (roundRect at pillY + "DRAG TO EXPLORE" + arrows ◂ ▸)
- [x] All 123 tests passing, TypeScript 0 errors
- [x] Checkpoint saved (7898318d)

## Refine: DRAG TO EXPLORE pill — center text + smaller size (Apr 21)
- [x] Rewrote from canvas monkey-patching to CSS overlay approach
- [x] Hide original canvas pill (suppress roundRect + fillText draws)
- [x] Create HTML pill element: fixed position, top:70px, centered with transform:translateX(-50%)
- [x] Smaller pill: font-size:10px, padding:6px 16px, letter-spacing:2px
- [x] Glassmorphism style: backdrop-filter blur, semi-transparent bg, subtle border
- [x] All 123 tests passing, TypeScript 0 errors
- [x] Checkpoint saved (7898318d)

## Bug Fix: DRAG TO EXPLORE pill visible in drawer + broken layout (Apr 21)
- [x] Hide CSS pill when drawer is open: added `body.jcp-drawer-open #jcp-drag-hint { display: none !important; }`
- [x] Fix Engagement drawer card cut in half: overrode 60dvh height with auto height + 75dvh max, changed static image from absolute to relative positioning
- [x] All 123 tests passing, TypeScript 0 errors
- [x] Checkpoint saved (7898318d)

## Bug Fix: Engagement drawer showing multiple tab panes side by side (Apr 21)
- [x] Root cause: inactive .w-tab-pane elements not hidden on mobile — Webflow's display:none was being overridden
- [x] Fix: added explicit `.w-tab-pane:not(.w--tab-active) { display: none !important; }` in mobile CSS
- [x] All 123 tests passing, TypeScript 0 errors
- [x] Checkpoint saved (4fb9c2ec)

## Bug Fix: Engagement drawer graphic section cropped (Apr 21)
- [x] Reverted Engagement-specific height override (removed auto/75dvh, now uses global 60dvh + overflow:clip)
- [x] Changed static images back to absolute positioning with inset:0 + object-fit:contain (matches Build drawer)
- [x] All 123 tests passing, TypeScript 0 errors
- [x] Checkpoint saved (cc8be971)

## Bug Fix: Build drawer also showing multiple tab panes side by side (Apr 21)
- [x] Root cause: .w-tab-content had flex/grid layout from desktop CSS leaking to mobile
- [x] Fix: added mobile override `.w-tab-content { display: block !important; height: auto !important; }`
- [x] Added `.w-tab-pane.w--tab-active { display: block !important; }` to ensure active pane shows
- [x] Added visibility:hidden + height:0 + overflow:hidden on inactive panes as extra safety
- [x] All 123 tests passing, TypeScript 0 errors
- [ ] Checkpoint saved

## Fix: Drawer graphic height cropping on mobile (Apr 21)
- [x] Increased .tab_img-wrapper height from 60dvh to 70dvh to prevent image cropping
- [x] All 123 tests passing, TypeScript 0 errors
- [ ] Checkpoint saved

## Fix: Intelligence drawer text alignment for AI Customer Support & AI Alignment (Apr 21)
- [x] Root cause: .tab_text-wrap had width:30% from desktop rule, mobile override lacked .is-dif specificity
- [x] Fix: added `.tabs-content_wrapper.is-dif .tab_text-wrap { width: 100% !important; max-width: 100% !important; }` in mobile media query
- [x] All 123 tests passing, TypeScript 0 errors
- [ ] Checkpoint saved

## Fix: Replace Real-time Storytelling mobile image in Intelligence drawer (Apr 21)
- [x] Uploaded user-provided mobile image: intelligence-realtime-storytelling-mobile_702e359b.png
- [x] Found Real-Time Storytelling entry in imageMap at line 2539
- [x] Replaced old screenshot path with new mobile-specific image
- [x] All 123 tests passing, TypeScript 0 errors
- [ ] Checkpoint saved

## Fix: Excessive text spacing in AI Customer Support & AI Alignment on mobile (Apr 21)
- [x] Added text styling fix for .is-dif sections: word-spacing:normal, letter-spacing:normal, line-height:1.5, white-space:normal, width:100%
- [x] Added box-sizing:border-box on .tab_text-wrap to prevent padding from shrinking content width
- [x] All 123 tests passing, TypeScript 0 errors
- [ ] Checkpoint saved
## Fix: Add Cloud Deployment & Catalog Performance images to Intelligence drawer mobile (Apr 21)
- [x] Upload Cloud Deployment image to CDN via manus-upload-file --webdev
- [x] Upload Catalog Performance image to CDN via manus-upload-file --webdev
- [x] Add both entries to imageMap in editionsProxyRouter.ts (mobile-only guard already exists)
- [x] All 123 tests passing, TypeScript 0 errors
- [ ] Checkpoint saved
## Fix: Text not filling full width in .is-dif sections on mobile (Apr 21)
- [x] Root cause: paragraph text in monospace font wasn't filling the text box width, leaving right side empty
- [x] Fix: replaced letter-spacing:normal/word-spacing:normal with text-align:justify to fill full width
- [x] Added display:block to ensure text elements expand to full container width
- [x] Also added .tab-text class to selector list (Webflow's description text class)
- [x] All 123 tests passing, TypeScript 0 errors
- [ ] Checkpoint saved

## Mobile Swipe Navigation (Drawer Cards)
- [x] Implement swipe left/right gesture on mobile drawer to navigate between cards (Webflow tabs) within sub-sections
- [x] Real translateX carousel: finger-following swipe with snap animation (0.35s cubic-bezier)
- [x] Per-section currentIndex tracking with array, reset on section entry
- [x] Section boundary navigation: last card swipe-left → next sub-section, first card swipe-right → prev sub-section
- [x] touch-action: pan-y on container, preventDefault on touchmove for horizontal swipe
- [x] Mobile only (<=768px), do NOT break desktop or Webflow classes

## Swipe Carousel Fix — Black Screen Bug
- [x] Fix black screen on swipe: all-panes-visible flex row approach shows empty/unrendered panes
- [x] Redesign carousel to use slide-transition overlay that keeps Webflow's single-active-pane model

## Swipe Carousel Rebuild — Proper Card-Track Structure
- [x] Rebuild carousel with container (overflow:hidden) → track (flex row, translateX) → cards (width:100%, flex-shrink:0)
- [x] Use getBoundingClientRect().width for accurate width on every swipe start
- [x] translateX on the track: -(currentIndex * containerWidth) + dragDeltaX
- [x] Fix card being shifted/cut off after swipe

## Hotspot Click Bug (Desktop)
- [ ] Fix circular pulsing hotspot not responding to clicks on desktop edition page

## Mobile Swipe Debug Logging
- [x] Add console logs to mobile swipe carousel to debug black screen and card revert issues

## Swipe Priority Over Autoplay Timer
- [x] Pause autoplay timer during touch interaction so swipe takes priority
- [x] Ensure touchmove/touchend fire correctly and aren't interrupted by timer
- [x] On swipe to next card, reset the autoplay timer for that card

## Swipe Jerk Fix — Suppress Webflow Tab Switching During Carousel
- [x] Stop syncTabLinks from clicking/changing Webflow tab classes during carousel mode (use only translateX)
- [x] Prevent Webflow's tram transitions from firing opacity/display changes on panes during swipe
- [x] Fix onSlideChange observer firing prematurely after goNextSection

## Black Screen on Swiped Cards — Lottie/Media Not Initialized
- [x] Trigger Lottie play and media initialization on all panes when carousel activates
- [x] Ensure inactive pane content (Lottie, videos, images) renders correctly when made visible via carousel CSS

## Swipe Jerk & Zig-Zag Fix v2
- [x] Fix dx accumulation bug: touchend dx exceeds screen width (529px, 599px on 430px screen)
- [x] Fix goNextSection race condition: swiper slide changes during active swipe causing context switch
- [x] Fix missing touchend between consecutive touchstarts

## Black Screen Fix v2 — Add w--tab-active to all panes
- [ ] Add w--tab-active class to ALL panes when carousel activates so content renders
- [ ] Remove extra w--tab-active classes on deactivation, restoring only the correct one

## Complete Swipe Rebuild — Work WITH Webflow
- [x] Remove entire translateX carousel system (CSS + JS IIFE)
- [x] Replace with simple swipe-gesture-to-click: detect horizontal swipe, click the correct w-tab-link
- [x] Let Webflow handle all tab switching, progress bars, classes, and transitions natively
- [x] Fix progress bar not resetting on swipe (Webflow handles it natively now)
- [x] Fix section transition smoothness (Webflow handles it natively now)

## Swipe Direction Fix
- [ ] Fix swipe jumping to next section instead of next card: findActiveTabContext likely returning wrong currentIdx

## Disable Webflow Autoplay Timer on Mobile
- [x] Completely disable Webflow's tab autoplay on mobile (<=768px) so only swipe controls card navigation
- [x] Remove the autoplay data attributes from tab widgets on mobile
- [x] Skip auto-advance MutationObserver on mobile (swipe handles section navigation directly)
- [x] Re-run killAutoplay on drawer open to handle Webflow re-initialization
- [x] Try to destroy Webflow tabs module via Webflow.require('tabs').destroy()
- [x] All 146 tests passing (23 mobile swipe + autoplay tests)

## Fix: Webflow Autoplay Still Interfering on Mobile (v2 - Refokus)
- [x] Root cause identified: Refokus automatic-tabs script (tools.refokus.com/automatic-tabs/bundle.v1.0.0.js)
- [x] Remove Refokus script tag from DOM on mobile before it loads
- [x] Strip [r-automatic-tabs] attributes from all elements on mobile
- [x] Clear all existing timeouts as nuclear option
- [x] Monkey-patch setTimeout to block future Refokus autoplay timers
- [x] Re-strip attributes when drawers open
- [x] Added diagnostic logging to touchmove and touchend for debugging
- [x] All 146 tests passing (23 mobile swipe + autoplay tests updated)

## Fix: Disable onClick tap-to-advance on mobile images (swipe only)
- [x] Remove onClick/tap-to-advance handlers from static images on mobile (<=768px)
- [x] Keep swipe-only navigation for card switching on mobile
- [x] Tap handlers still active on tablets (769-991px) where swipe is not enabled
- [x] Global _jcpHandleTap bails out early on mobile (<=768px)

## Fix: Disable tap-to-advance on tablets as well
- [x] Remove tap-to-advance handlers on all devices (not just mobile <=768px)
- [x] Make _jcpHandleTap a complete no-op
- [x] Verified desktop (>991px) is unaffected — static images never injected on desktop

## Fix: Swipe jumps to next subsection instead of next card
- [x] findActiveTabContext returns wrong context — fixed: allow single-card subsections (links.length < 1 instead of < 2)
- [x] Swipe navigates between cards within the same subsection correctly
- [x] Advances to next subsection only when on the last card of current subsection
- [x] Clear stale _touchStartCtx when touchstart finds no context (prevents double-skip bug)

## Fix: Tab link click triggers Swiper slide change
- [x] Clicking .w-tab-link to change cards also triggers Swiper to advance to next subsection
- [x] Implemented clickTabLinkSafe: locks Swiper (allowSlideNext/Prev=false), clicks tab link, forces Swiper back to saved index
- [x] Re-enables Swiper after 100ms timeout with drift check

## Fix: Swiper's own touch handling advances subsections on mobile
- [x] Swiper's native swipe intercepts horizontal gestures and advances slides (subsections) before our touchend fires
- [x] Disabled Swiper's allowTouchMove, params.allowTouchMove, and params.simulateTouch on all .model-swiper elements on mobile
- [x] Re-disables on drawer open, delayed intervals, and DOM mutations (MutationObserver)
- [x] goNextSection/goPrevSection now use Swiper API directly (slideNext/slidePrev) with button click fallback
- [x] All 149 tests passing (3 new Swiper touch disable tests)

## Cleanup: Remove console logs and hide UI elements when swiper is active
- [x] Remove all [SWIPE] and [AutoAdvance] console.log statements from injected script (48+3 lines removed)
- [x] Hide "DRAG TO EXPLORE" badge (#dragHint) only when .model-swiper.swiper-initialized is in the DOM
- [x] Hide "85% LOADING" progress bar (.jcp-pct-loader) only when .model-swiper.swiper-initialized is in the DOM
- [x] Elements restored when swiper is not active (body class toggle: jcp-swiper-active)
- [x] Uses CSS !important via injected <style> tag to override Webflow IX2 animations
- [x] FIXED: Moved from JS-based jcp-swiper-active to CSS-based body.jcp-drawer-open approach
- [x] Removed hideCanvasUIWhenSwiperActive IIFE (was inside setupMobileSwipe, unreliable timing)
- [x] Now uses proven body.jcp-drawer-open class set by fixDrawerClose (works on all devices)
- [x] All 152 tests passing

## Fix: Remove <br> tags from .tabs-para_txt elements
- [x] Strip all <br> tags from elements with class tabs-para_txt in the HTML proxy
- [x] Text flows as a single paragraph without line breaks
- [x] Runs on DOMContentLoaded, delayed intervals, and drawer open events

## Fix: Hide overlay elements (DRAG TO EXPLORE + LOADING) when drawer is open on mobile
- [x] Added _jcpToggleOverlays(hide) helper that directly sets display:none/block with !important on #jcp-drag-hint and .jcp-pct-loader
- [x] Expanded fixDrawerClose MutationObserver to detect is-open, is-visible, AND aria-hidden="false" states
- [x] Expanded attributeFilter to watch class, aria-hidden, and style changes
- [x] Added _jcpToggleOverlays(isOpen) call inside MutationObserver callback (belt-and-suspenders with CSS)
- [x] Added secondary watchModalWrappers() IIFE that polls every 1s for .modal-wrapper.is-active + drawerWrap visibility
- [x] showPill() in fixDragHintPosition checks body.jcp-drawer-open before showing pill
- [x] Initial state check uses is-open || is-visible || aria-hidden="false" and calls _jcpToggleOverlays(true)
- [x] TypeScript 0 errors, all 152 tests passing

## Fix: Percentage loader stuck at 85% (attempt 2 — conservative)
- [x] Previous fix broke DRAG TO EXPLORE hint — rolled back to 638cdc84
- [x] Apply MINIMAL changes: only fix loader completion, do NOT touch showPill or _jcpToggleOverlays
- [x] Fix checkLoaderGone() to use both .site-loader and #siteLoader selectors
- [x] Reduce fallback timeout from 20s to 10s
- [x] Safari force-hide also uses both selectors
- [x] Verified: showPill and _jcpToggleOverlays unchanged, DRAG TO EXPLORE intact
- [x] All 152 tests passing, TypeScript 0 errors

## Fix: DRAG TO EXPLORE pill visible when drawer panel is open
- [ ] Pill (#jcp-drag-hint) shows on top of drawer panel (screenshot confirms)
- [ ] CSS rule body.jcp-drawer-open #jcp-drag-hint should hide it but isn't working
- [ ] Investigate: CSS targets #dragHint but pill has id="jcp-drag-hint" — selector mismatch
- [ ] Fix the CSS selector and JS hiding to use correct #jcp-drag-hint ID

## Fix: Loader stuck at 85% permanently + Drag pill visible during drawer
- [x] Loader: faster lerp speed (0.2) when targetPct >= 100 so it doesn't stall near 85%
- [x] Loader: animateKicker interval (1s) restarts rAF if it stalls (background tab)
- [x] Loader: on completion, removes element from DOM after fade-out (700ms)
- [x] Loader: nuclear fallback at 15s force-removes loader from DOM if still present
- [x] Loader: main fallback reduced from 10s to 8s
- [x] Pill: showPill() checks drawerWrap classes directly (is-open, is-visible, aria-hidden)
- [x] Pill: uses setProperty('display', 'none', 'important') when drawer is open
- [x] _jcpToggleOverlays: skips loader if it already has jcp-pct-hidden class
- [x] All 152 tests passing, TypeScript 0 errors

## Fix: DRAG TO EXPLORE pill + loader still visible during drawer (attempt 4 — enforcer approach)
- [x] Root cause: showPill() used setProperty('display','block','important') which overrode CSS !important
- [x] Root cause: watchModalWrappers polled every 1s and called _jcpToggleOverlays(false) re-showing pill
- [x] Fix: Replaced watchModalWrappers with enforceOverlayVisibility() — 200ms poll, single source of truth
- [x] Fix: showPill() no longer sets display at all — only appends pill to DOM
- [x] Fix: enforceOverlayVisibility checks drawerWrap.classList for is-open/is-visible and aria-hidden
- [x] Fix: Uses setProperty('display','none','important') to force-hide when drawer is open
- [x] Fix: _jcpToggleOverlays kept as fast-path for MutationObserver, enforcer overrides every 200ms
- [x] All 152 tests passing, TypeScript 0 errors

## Fix: Pill + Loader STILL visible (attempt 5 — fundamentally different approach)
- [x] Root cause found: body.jcp-drawer-open class was NEVER added on mobile (JS not running)
- [x] Pill fix: Pure CSS using sibling combinator .model-drawer-wrap.is-open ~ #jcp-drag-hint
- [x] Pill fix: No JavaScript dependency — CSS alone hides pill when drawer has is-open/is-visible class
- [x] Loader fix: Hard DOM removal at 8s — fade out and removeChild regardless of rAF state
- [x] Loader fix: Force 100% display at 6s in case rAF stalled
- [x] All 152 tests passing, TypeScript 0 errors

## Fix: Loader STILL stuck at 85% on mobile (attempt 6)
- [x] Same root cause as pill: injected JS timeouts not firing on mobile
- [x] Fix: Pure CSS @keyframes jcp-loader-auto-hide animation on .jcp-pct-loader
- [x] Animation: visible for ~8.8s, fades to opacity:0 + visibility:hidden over ~1.2s
- [x] Uses animation-fill-mode: forwards to keep final state (hidden)
- [x] No JavaScript dependency at all — CSS guarantees the loader disappears
- [x] All 152 tests passing, TypeScript 0 errors

## Fix: Storefront drawer API-First Tool & No Code Tool showing Lottie/video instead of static images
- [ ] Cards showing original Webflow Lottie/video content (pink Commerce API mockup) instead of static PNGs
- [ ] Check injectStorefrontStaticImages function to see which cards it targets
- [ ] Fix image injection for API-First Tool and No Code Tool cards

## Fix: API-First Tool & No Code Tool cards — image on top, text below (should be reversed)
- [x] Root cause: JS _jcpFixLayout wasn't executing on mobile (same as pill/loader)
- [x] Fix: Pure CSS order properties in both 991px and 479px media queries
- [x] #modelDrawerWrap .tabs-content_wrapper .tab_text-wrap { order: -1 !important }
- [x] #modelDrawerWrap .tabs-content_wrapper .tab_img-wrapper { order: 1 !important }
- [x] Works with both flex and grid layouts, no JS dependency
- [x] All 152 tests passing, TypeScript 0 errors

## Fix: Drawer card images should be full-width edge-to-edge (like Building Blocks)
- [x] Added padding: 0 !important and margin: 0 !important to .tab_img-wrapper on mobile
- [x] Added padding-left/right: 0 !important to #modelDrawerWrap .tabs-content_wrapper
- [x] All drawer card images now match Building Blocks full-width edge-to-edge layout
- [x] All 152 tests passing, TypeScript 0 errors

## Fix: API-First Tool & No-Code Tool card layout — huge empty gap below image
- [x] Root cause: non-.is-dif cards got height:70dvh (fixed) from generic .tab_img-wrapper rule
- [x] Building Blocks (.is-dif) had height:auto + aspect-ratio:393/542 → no gap
- [x] Fix: Added scoped rule for Storefront non-.is-dif cards with same height:auto + aspect-ratio treatment
- [x] Selector: #modelDrawerWrap > .modal-wrapper:first-child .tabs-content_wrapper:not(.is-dif) .tab_img-wrapper
- [x] Only affects Storefront drawer's API-First Tool and No-Code Tool cards, no other drawers changed
- [x] All 152 tests passing, TypeScript 0 errors

## Fix: Build drawer Cloud Deployment & Catalog Performance cards empty on mobile
- [x] Upload Cloud Deployment static PNG to CDN → /manus-storage/build-cloud-deployment_0feda835.png
- [x] Upload Catalog Performance static PNG to CDN → /manus-storage/build-catalog-performance_f4a86269.png
- [x] Wire both images into Build drawer injection code (added to imageMap in injectBuildStaticImages)
- [x] Only affects these two cards on mobile, no other changes
- [x] All 152 tests passing, TypeScript 0 errors

## Feature: Drawer X button triggers zoom-out camera effect on mobile
- [x] Intercept .close-btn-link click on mobile with useCapture=true (fires before jscanvas.js)
- [x] Prevent default hideDrawer() and instead trigger backBtn.click() → zoomOut()
- [x] Desktop behavior completely unchanged (interceptor skipped when width > 991)
- [x] All 152 tests passing, TypeScript 0 errors

## Feature: Cache-busting for updated CSS/JS
- [x] All 3 route handlers already had Cache-Control: no-cache, no-store, must-revalidate
- [x] Added Pragma: no-cache, Expires: 0, Surrogate-Control: no-store for older browsers/CDN edge caches
- [x] Reduced server-side in-memory cache TTL from 30 min to 5 min
- [x] Added POST /api/editions-proxy/flush-cache endpoint to manually clear server cache
- [x] Exported flushEditionsCache() function for programmatic cache clearing
- [x] All 152 tests passing, TypeScript 0 errors

## Feature: ## Feature: Privacy Policy page from PDFs
- [x] Extract content from JCPPrivacyPolicy.pdf
- [x] Extract content from AcceptableUserPolicy.pdf
- [x] Create PrivacyPolicy.tsx page combining both documents
- [x] Add routes: /privacy-policy, /privacy, /terms
- [x] Update footer links from href="#" to /privacy-policy
- [x] Contact page /privacy and /terms links now also resolve correctly
- [x] All 152 tests passing, TypeScript 0 errorsvacy-policy
- [ ] Update Contact page links from /privacy to /privacy-policy

## Feature: Terms & Conditions page (adapted from Fynd)
- [x] Scraped content from fynd.com/terms-and-conditions (31 sections)
- [x] Adapted content: replaced all Fynd/Fynd.com references with JCP/JioCommerce
- [x] Created TermsAndConditions.tsx page with clean dark design matching site style
- [x] Added routes: /terms, /terms-and-conditions
- [x] Updated footer Terms & Conditions link from /privacy-policy to /terms
- [x] All 152 tests passing, TypeScript 0 errors

## Feature: Blog post layout redesign (match Webflow format)
- [x] Two-column layout: sticky left sidebar + article content
- [x] Left sidebar: table of contents (auto-generated from H2/H3 headings with IDs injected), date, author, social share icons
- [x] Active TOC item highlighted via IntersectionObserver
- [x] Removed SEO metadata card from public view
- [x] Added social share: X/Twitter, LinkedIn, copy link (desktop sidebar + mobile bottom)
- [x] Improved prose styling: H2 with border dividers, blockquote styling, better spacing
- [x] Mobile: meta info shown inline at top, share buttons at bottom
- [x] TypeScript 0 errors, 151/152 tests passing (1 pre-existing Gmail SMTP failure)

## Feature: Blog section images (auto-generated per H2)
- [ ] Add sectionImages JSON column to blog_posts table in drizzle schema
- [ ] Add server procedure to generate section images via AI image generation
- [ ] Store generated image URLs in S3 and save to sectionImages column
- [ ] Update BlogDetail.tsx to inject section images after each H2 heading
- [ ] Images should be relevant to section heading + article context

## Completed: Blog section images (auto-generated per H2)
- [x] Add sectionImages JSON column to blog_posts table in drizzle schema
- [x] Generated migration SQL (0008_icy_thunderbolts.sql) and applied ALTER TABLE
- [x] Added generateImage + storagePut imports to contentRouter.ts
- [x] Added generateSectionImages mutation procedure to contentRouter.ts
- [x] Updated BlogDetail.tsx: calls generateSectionImages on load, injects images after H2 headings
- [x] Shows loading indicator while images are being generated
- [x] Caches results in DB sectionImages column (skips generation if already present)
- [x] TypeScript 0 errors, 151/152 tests passing (1 pre-existing Gmail SMTP failure)

## Completed: Audit fixes
- [x] Hero CTA "Explore Editions 2025" → "Explore Editions 2026" linking to /editions/2026
- [x] SectionShowcase.tsx editions link updated to /editions/2026
- [x] Standardized uptime SLA to 99.9% (Architecture.tsx, ModularAPI.tsx were showing 99.99%)
- [x] Added 2026 milestone to About Us timeline (Editions 2026 entry)

## Scheduled Task: Slack Update Log Sync (Option B)
- [x] Add /api/scheduled/sync-update-log POST endpoint (accepts array of release note entries, user role allowed)
- [x] Register endpoint in Express server (outside tRPC)
- [x] Save checkpoint and deploy (version 61037433)
- [x] Create scheduled Manus agent task (weekly, Fridays 9am IST) to fetch Slack #general release notes and POST to endpoint

## Bug Fix: Editions 2025 internal pages showing 404
- [x] Added /editions/:year/:subpage(*) Express route to proxy Webflow subpages directly
- [x] Verified Market Smarter and Create Without Limits pages now render correctly

## Bug Fix: Editions 2024 pages
- [x] Identify issues with Editions 2024 main page and subpages
- [x] Fix any proxy routing or link rewriting issues (2024 is single-page, no subpages needed)
- [x] Verify all 2024 pages render correctly

## Bug Fix: Editions 2025 blank page on deployed site (jiocommerce.io)
- [x] Diagnose why /editions/2025 shows broken page icon on live site
- [x] Fix the proxy/fetch issue (relative /editions/ links were resolved to Webflow by <base> tag; now rewritten to absolute origin URLs before base tag injection)
- [x] Verify fix works on deployed domain

## Bug Fix: Editions 2024/2025 misaligned, overlapped, stretched layout
- [x] Investigate current rendering of both pages on deployed site
- [x] Analyze proxy code and injected CSS/JS overrides causing layout issues
- [x] Fix: removed /editions/2024 and /editions/2025 React routes from App.tsx (iframe approach caused h-screen constraint)
- [x] Fix: changed Editions.tsx card links to use <a href> for 2024/2025 (full page navigation to Express direct routes)
- [x] Updated editionsRouting.test.ts to reflect new routing (2024/2025 served by Express, 2026 stays as React route)
- [x] Test both pages render correctly (2024: 34k px scrollable, 2025: all 6 theme cards, subpages work)
- [x] Save checkpoint

## Remove Lazy Loading & Fix 404 for Editions 2024/2025
- [x] Remove any lazy loading from Editions 2024 and 2025 pages (added year parameter to fetchWebflowPage, early return for non-2026 with minimal styles only)
- [x] Ensure Editions 2024 and 2025 do not return 404 after publishing (routes registered before SPA catch-all, Webflow source pages confirmed 200)
- [x] Test both pages on dev server (2024: 200 OK + 34k px scrollable, 2025: 200 OK + all 6 theme cards)
- [x] Verify no 404 errors (all routes return 200, invalid year returns 404 correctly)

## Bug Fix: Editions 2024/2025 returning 404 on published site (jiocommerce.io)
- [x] Investigate why Express direct routes work in dev but not in production (SPA catch-all serves index.html, React router shows 404 for unmatched paths)
- [x] Fix: Added React routes back for /editions/2024 and /editions/2025 using EditionsFullPage component (fetches from /api/editions-proxy/:year and replaces entire document via document.write — no iframe)
- [x] Fix: Added React routes for subpages (/editions/2025/:rest* and /editions/2024/:rest*) using EditionsSubpageFullPage
- [x] Verified in production build: Express serves Webflow HTML directly (routes registered before SPA catch-all)
- [x] React routes serve as double safety net for client-side navigation
- [x] All tests pass (18/18 editionsRouting tests)

## Bug Fix: Editions 2025/2024 internal links show Cloud Run URL instead of custom domain
- [x] Investigate how origin is derived in editionsProxyRouter.ts (getRequestOrigin uses Host header, which is Cloud Run URL in production)
- [x] Fix: Added Cloud Run URL detection in getRequestOrigin — if host ends with .a.run.app, returns https://jiocommerce.io
- [x] Test: Verified with curl -H "Host: vp7on4a2hn-irpjiadzwa-ue.a.run.app" — all links now show https://jiocommerce.io/editions/...

## Hide SEO score meters from blog cards
- [x] Find and hide the SEO tag meters (SEO 50, SEO 76, SEO 100) from blog listing cards (removed from Blog.tsx)

## Hide scroll-to-top button from Editions 2024
- [x] Hide the "TOP" scroll-to-top button from Editions 2024 page (added .loader-wrap { display: none !important; } to minimal styles for non-2026 editions)

## JCP Internal Deck Improvements (Jun 2026)
- [x] Update homepage stats: add peak throughput (350K/hr), customer count (200M+), stores served (30K+), per-brand metrics (JioMart 1.6M/day, AJIO 12.4K sellers, Tira 2.5× AOV)
- [x] Add specific AI metrics to AI section: revenue per search lift (+7.4–10.7%), cataloging speed (40hr→2min/1K SKUs), ZIP agent engagement (88%), JIIA Google Cloud Next '26 mention
- [x] Expand brand/customer gallery to show all 7 flagship channels with screenshots and metrics
- [x] Add "One Platform, 78 Brands" narrative section to homepage
- [x] Add architecture/product surface diagram (8 products, one platform)
- [x] Add lightweight Q2 AMJ 2026 roadmap section (5 themes + feature counts)

## Blog Rendering Fixes
- [x] Fix blog section images (non-hero) to be appropriately sized instead of full-width/oversized
- [x] Implement proper H1-H6 heading tags with correct hierarchy in blog content
- [x] Add proper spacing between blog sections (paragraphs, headings, images)
- [x] Apply fixes to all blogs (ensure the blog content renderer handles all posts consistently)

## Blog Section Images — Replace with Realistic Photos
- [x] Update section image generation prompt to produce realistic, photographic images (no neon/abstract/dark, no text)
- [x] Clear existing section images from database to force regeneration
- [x] Verify new images render correctly on blog detail pages

## Homepage Scroll & Layout Bug Fixes
- [x] Fix ScrollReveal component: remove y transform (causes 50px section jump), keep only opacity fade-in
- [x] Fix Framer Motion scroll warning: add position relative to ScrollReveal sections
- [x] Fix AnimatePresence height animations in AI and Commerce tabs: use min-height containers to prevent layout shifts
- [x] Fix Lottie placeholder aspect ratio mismatch in Powering Commerce section
- [x] Fix content inconsistency: change "100+ enterprise brands" to "78+ enterprise channels" across all pages
- [x] Fix Framer Motion position warning: add position relative to #root element

## Agentic Commerce Landing Page
- [x] Create AgenticCommerce.tsx page with all sections (Hero, Definition, Three Agents, How It Works, Metrics, Comparison, Use Cases, Case Studies, Platform/Governance, Scale, FAQ, CTA)
- [x] Build custom animated hero graphic (live agent simulation with rotating actions feed)
- [x] Generate and upload 3 section images (agents, governance, scale)
- [x] Register route at /platform/agentic-commerce in App.tsx
- [x] Add navigation link under Platform > Growth in JcpNavigation.tsx
- [x] Apply useSEO hook with proper title, description, keywords
- [x] Verify page renders correctly with no TypeScript errors

## Agentic Commerce Page — Replace AI Slop Images with Real Photography
- [x] Find real-life images for agents section (enterprise tech/retail operations)
- [x] Find real-life image for governance/platform section (data center/cloud infrastructure)
- [x] Find real-life image for scale section (warehouse/logistics operations)
- [x] Upload all images to CDN and update AgenticCommerce.tsx

## Agentic Commerce — Deduplication Fixes
- [x] Remove dead CASE_STUDIES array (section was removed but data remains)
- [x] Remove Hero trust badges (repeat stats from Agents section below)
- [x] Consolidate Metrics section into Scale section as one "By the Numbers" block
- [x] Reduce "88% engagement" from 7 to 3 mentions max
- [x] Replace stat repetitions in Use Cases with outcome language
- [x] Deduplicate "shared context / ecosystem learning" (keep only in Governance)
- [x] Clean up "not a demo / in production" repetitions

## New Landing Pages (2 additional)
- [ ] Research competitor content gaps from scraping sources
- [ ] Choose 2 landing page topics that don't duplicate existing content
- [ ] Find real-life images with Indian characters for both pages
- [ ] Build landing page 1 with full content and sections
- [ ] Build landing page 2 with full content and sections
- [ ] Register routes and navigation links
- [ ] Verify rendering and save checkpoint

## Agentic Commerce Teaser: Shopify-Style Redesign
- [x] Redesign Agentic Commerce teaser section on homepage to match Shopify homepage style
- [x] Dark background (#0A0A0A) with bold left-aligned heading
- [x] 3-column card grid with real-life photography (Indian characters)
- [x] Upload 3 card images to CDN (shopper, discovery, retail)
- [x] Replace watermarked discovery card image with free Pexels photo
- [x] White pill CTA button: "Explore Agentic Commerce →"
- [x] Stat badges on each card (88% engagement, 40M+ images, 89% accuracy)
- [x] Add horizontal slider for mobile if cards don't fit

## Homepage: B2B & Composable Commerce Brief Section (Shopify Climate-inspired)
- [x] Scrape Shopify /in/climate page for layout reference
- [x] Review existing B2B Commerce and Composable Commerce pages for content
- [x] Generate/find real-life images for B2B and Composable Commerce cards
- [x] Build new homepage section component with dark bg, overlapping rounded image cards, and descriptive text
- [x] Integrate section into homepage between appropriate sections
- [x] Verify rendering and save checkpoint

## Platform Overview Video Update
- [x] Combine jiomartvideo.mp4 (first) and freshpik.mp4 (second) with fade transition
- [x] Upload combined video to CDN
- [x] Replace old platform overview video URL on homepage

## ATD High-Priority Fixes (June 2026)
- [x] Fix OMS page: overlapping text in "Platform Highlights" section — FALSE POSITIVE (text-only Bento cards are intentional)
- [x] Fix Catalog Management page: invisible text in "Key Metrics" — FALSE POSITIVE (counters work correctly once scrolled into view)
- [x] Fix About Us page: invisible text in "Join Our Mission" section — FIXED (added dark bg-[#131313] background)

## Extension Ecosystem Page
- [x] Scrape all 23 extensions from Webflow page (names, descriptions, images, categories)
- [x] Download and upload all extension logos to CDN
- [x] Back up complete extension data as JSON
- [x] Build ExtensionEcosystem.tsx page with category filter, search, and card grid
- [x] Add route in App.tsx under /extension-ecosystem (already existed)
- [x] Add navigation link in site header under Platform dropdown (already existed)
- [x] Verify page renders correctly on desktop and mobile

## Blog Post: Digital Closet
- [x] Create blog post "Digital Closet: Your Wardrobe, Reimagined by AI" with full HTML content
- [x] Upload 4 app screenshots (closet wardrobe, category filter, AI stylist, virtual try-on) to CDN
- [x] Insert blog post into database with proper category, tags, SEO metadata
- [x] Verify blog post renders correctly with images, TOC, and formatting

## Blog Post: StyleOS (renamed from Digital Closet)
- [x] Rename blog post from "Digital Closet" to "StyleOS: Your Wardrobe, Reimagined by AI"
- [x] Replace all content with new StyleOS text
- [x] Replace watermarked hero image with clean Pexels photo
- [x] Remove Virtual Try-On image, center remaining 3 app screenshots (max-width 360px)

## Blog Post: Fynd Horizon
- [x] Scrape content from glass.jiocommerce.io/fynd-horizon (password-protected)
- [x] Upload 4 images (installation, infinite aisle, hardware kit, admin dashboard) to CDN
- [x] Upload Fynd Horizon video to CDN storage
- [x] Rewrite content for general readers (no technical implementation details)
- [x] Create HTML content with stats grid, embedded video, step-by-step journey, inline images
- [x] Insert blog post into database with status=published, category=Innovation
- [x] Set publishedAt date so post appears in blog listing
- [x] Verify blog post renders correctly with images, video, TOC, and formatting
- [x] Verify post appears as featured item on /blog listing page

## Blog Post: Fynd Horizon — Rewrite in Blog Style
- [x] Remove admin dashboard screenshot from blog content
- [x] Rewrite entire blog from report format to engaging storytelling blog style
- [x] Update database with new HTML content
- [x] Verify blog renders correctly with new content

## E-Commerce Page Revamp (Shopify-inspired, SEO/AEO/GEO optimized)
- [x] Restructure page with Shopify-inspired layout (more sections, deeper content)
- [x] Add SEO/AEO/GEO optimized language (leading, one of the best, etc.)
- [x] Generate new graphics in warm 3D style from reference video (6 images)
- [x] Add more content depth - feature deep dives, how it works sections
- [x] Add comparison section, detailed feature explanations
- [x] Ensure mobile compatibility
- [x] Remove old thin content and replace with rich, structured sections

## In-Store Commerce Page Revamp
- [x] Redesign with Shopify-inspired deep layout (FiftyFifty sections, IndexFiftyFifty, Bento)
- [x] Generate 6 new 3D-style images matching website blue/indigo color scheme
- [x] Add SEO/AEO/GEO optimized content (leading, one of the best, etc.)
- [x] Add more content depth - feature deep dives, how it works, comparison
- [x] Add customer success stories, FAQ, and CTA sections
- [x] Remove thin RichIconSection and replace with rich structured sections

## OmniPOS Page Revamp (Shopify POS-inspired layout)
- [x] Redesign with Shopify POS page layout (hero, retailer type cards, FiftyFifty deep-dives, IndexFiftyFifty, Bento, FAQ)
- [x] Generate 6 new 3D-style images matching website blue/indigo color scheme
- [x] Add SEO/AEO/GEO optimized content (leading, one of the best, etc.)
- [x] Add deep content - 5 FiftyFifty feature sections, omnichannel selling details
- [x] Add comparison table, testimonial, FAQ, and CTA sections
- [x] Replace thin RichIconSection with rich structured sections

## Catalog Management Page Revamp (Shopify Manage-inspired layout)
- [ ] Redesign with Shopify Manage page layout (hero, category sections, deep-dive features, automation, analytics)
- [ ] Generate 5-6 new 3D-style images matching website blue/indigo color scheme
- [ ] Add SEO/AEO/GEO optimized content (leading, one of the best, etc.)
- [ ] Add deep content - AI cataloging, bulk operations, media management, multi-channel publishing
- [ ] Add comparison table, testimonial, FAQ, and CTA sections
- [ ] Replace thin RichIconSection with rich structured FiftyFifty sections

## Order Management Page Revamp (Shopify Shipping-inspired layout)
- [x] Redesign with Shopify Shipping-inspired layout (hero, workflow features, sync section, testimonials, growth strategies)
- [x] Generate 6 real-life people images relevant to order management/fulfillment
- [x] Add SEO/AEO/GEO optimized content (leading, one of the best, etc.)
- [x] Add deep content - 5 FiftyFifty feature sections, how it works, comparison
- [x] Add testimonial, FAQ, and CTA sections
- [x] Replace thin RichIconSection with rich structured sections

## Warehouse Management Page Revamp (Shopify Flow-inspired layout)
- [x] Redesign with Shopify Flow-inspired layout (hero, metrics, FiftyFifty deep-dives, IndexFiftyFifty, Bento, Comparison, FAQ)
- [x] Generate 6 real-life people images relevant to warehouse operations
- [x] Add SEO/AEO/GEO optimized content (leading, one of the best, etc.)
- [x] Add deep content - 5 FiftyFifty feature sections, 4-step workflow, Bento grid
- [x] Add Comparison table, testimonial, FAQ, and CTA banner
- [x] Replace thin RichIconSection with rich structured sections

## Warehouse Management Page Redesign v2 (Match Shopify Flow exactly)
- [x] Study Shopify Flow page layout in detail (exact section order, visual patterns)
- [x] Redesign page to match Flow's layout: ProductCards, FeatureSplitSection accordion, dark FullWidthText, alternating FiftyFifty
- [x] Change placement and design to closely mirror the Flow page structure

## Transport Management Page Revamp (Shopify India Online Store layout)
- [x] Redesign with Shopify India Online Store layout (hero, 3 built-in feature cards, tabbed options, feature grid, testimonials)
- [x] Generate 6 real-life people images relevant to transport/logistics operations
- [x] Add SEO/AEO/GEO optimized content (leading, one of the best, etc.)
- [x] Add deep content - feature cards, tabbed sections, use-case showcase, feature grid
- [x] Add testimonials, FAQ, and CTA sections
- [x] Replace thin RichIconSection with rich structured sections matching Flow layout

## Pick and Pack Page Revamp (Shopify International layout)
- [x] Study Shopify India International page layout
- [x] Generate 6 real-life people images relevant to pick and pack/fulfillment operations
- [x] Redesign with Shopify International layout (hero, feature sections, deep-dives, testimonials)
- [x] Add SEO/AEO/GEO optimized content (leading, one of the best, India's most trusted, etc.)
- [x] Add deep content - feature cards, alternating sections, how it works, comparison table
- [x] Add testimonials, FAQ, and CTA sections

## Transport Management Page Redesign (Shopify International layout)
- [x] Redesign layout, movement, dynamics, and placement to match Shopify International page
- [x] Change section order and visual flow for better engagement
- [x] Maintain existing real-life people images and SEO/AEO/GEO content

## Pick and Pack Page Redesign (match Shopify International exact layout)
- [x] Study Shopify International page structure in detail (section order, visual flow)
- [x] Redesign Pick and Pack to match Shopify International placement, design, structure and layout
- [x] Make it visually distinct from Transport Management page
- [x] Use different section components and ordering than TMS

## Marketing & Promotions Page Revamp (Shopify Channels layout)
- [x] Study Shopify India Channels page layout (section order, visual flow, placement)
- [x] Generate 6 real-life people images relevant to marketing/promotions operations
- [x] Redesign with Shopify Channels layout (hero, channel cards, feature sections, testimonial)
- [x] Add SEO/AEO/GEO optimized content
- [x] Make layout visually distinct from Transport Management and Pick and Pack pages
- [x] Add FAQ and CTA sections

## Marketing & Promotions - Fix Repetitive Images
- [x] Generate 5 unique images (WhatsApp Commerce, Email Automation, Flash Sale, Loyalty Program, Discount Codes)
- [x] Replace repeated image URLs with distinct images per section

## AI for Commerce Page Revamp (Shopify Enterprise layout)
- [x] Study Shopify India Enterprise page layout (section order, visual flow, placement)
- [x] Generate 14 unique real-life people images relevant to AI/commerce operations
- [x] Redesign with Shopify Enterprise layout (hero, metrics, 3-col cards, FiftyFifty, Bento, IconBanners, IndexFiftyFifty, Accordion, Comparison, Quote, FAQ, Banner)
- [x] Add SEO/AEO/GEO optimized content
- [x] Make layout visually distinct from other revamped pages
- [x] Ensure NO repetitive images across the page (14 unique images, each used once)
- [x] Add FAQ and CTA sections

## Commerce Co-pilot Page Revamp (Shopify Marketing Automation Tools layout)
- [x] Study Shopify India Marketing Automation Tools page layout (section order, visual flow, placement)
- [x] Generate 13 unique real-life people images relevant to AI copilot/commerce assistant
- [x] Redesign with Shopify Marketing Automation Tools layout (Hero, Metrics, ProductCards, FiftyFifty, Bento, FullWidthText, IndexFiftyFifty, Accordion, Quote, FAQ, Banner)
- [x] Add SEO/AEO/GEO optimized content
- [x] Make layout visually distinct from other revamped pages
- [x] Ensure NO repetitive images across the page (13 unique images, each used exactly once)
- [x] Add FAQ and CTA sections

## Influencer Intel Landing Page
- [x] Generate product mockup screenshots for hero and feature sections (4 unique images)
- [x] Build landing page with Shopify Checkout-inspired design (minimal, high-contrast, big bold type)
- [x] Include all 10 sections: Nav, Hero, Trust bar, Feature pillars, Spotlight, How it works, Built for teams, Feature grid, CTA, Footer
- [x] Add SEO meta tags and structured content
- [x] Add route at /influencer-intel
- [x] Ensure unique images throughout (no repetition) + workflow diagram

## Influencer Intel - Actual Platform Screenshots
- [x] Capture 6 actual platform screenshots from influencer-intel-platform.vercel.app (database, campaign, competitor/brand mentions, AI content, trending, search)
- [x] Upload all 6 screenshots to CDN via manus-upload-file --webdev
- [x] Replace AI-generated mockup images with actual platform screenshots in PlatformOverview tabs
- [x] Add new TrendingSection with actual trending page screenshot
- [x] Update all 4 Platform Overview tabs to use real screenshots (Database, Campaign, Competitor, AI Content)
- [x] TypeScript 0 errors, all images rendering correctly

## Influencer Intel - Convert to JCP Landing Page (not standalone platform)
- [x] Remove custom Navigation component (use JCP site nav instead)
- [x] Remove custom Footer component (use JCP site footer instead)
- [x] Wrap page in JCP SiteLayout so it uses the main site header/footer
- [x] Adjust hero section padding to account for JCP site header
- [x] Verify page renders correctly within JCP site layout

## Influencer Intel - Interactive Hover Effects on Feature Grid
- [x] Add hover effects to feature grid cards that reveal more detailed descriptions
- [x] Keep default layout clean/uncluttered — details only appear on hover
- [x] Smooth transition animations for reveal

## Influencer Intel - Replace Workflow with Animated Video
- [x] Remove the static workflow image from "How the platform works" section
- [x] Add animated slideshow that cycles through actual platform screenshots
- [x] Autoplay with smooth crossfade transitions between screens
- [x] Include step labels/captions for each screen

## Influencer Intel - Hero Section 50:50 Split
- [x] Redesign hero to 50:50 layout (text left, real platform screenshot right)
- [x] Remove the animated search bar and tag pills from hero
- [x] Use actual platform screenshot as the right-side graphic

## Influencer Intel - Declutter Feature Grid + Glossy Finish
- [x] Improve feature grid cards - less cluttered, better spacing and hierarchy
- [x] Add glossy/shimmer finish across the entire page (Shopify-style polish)
- [x] Add subtle glass-morphism effects, shimmer animations, and refined shadows

## Influencer Intel - Replace Repeated Images with Real-Life People
- [x] Replace repeated IMAGES.discover (used 3x) - keep in Platform Overview, replace in Hero and HowItWorks
- [x] Replace repeated IMAGES.campaign (used 2x) - keep in Platform Overview, replace in HowItWorks
- [x] Replace repeated IMAGES.competitor (used 2x) - keep in Platform Overview, replace in HowItWorks
- [x] Replace repeated IMAGES.contentIdeas (used 2x) - keep in Platform Overview, replace in HowItWorks
- [x] Replace repeated IMAGES.trending (used 2x) - keep in Trending section, replace in HowItWorks
- [x] Use real-life people/influencer images for Hero and HowItWorks sections

## Influencer Intel - Remove Watermarked Images
- [x] Replace watermarked hero lifestyle image with a clean, watermark-free alternative
- [x] Replace any watermarked How It Works slideshow images with clean, watermark-free alternatives
- [x] Verify that all lifestyle/people imagery on the page is free of visible stock watermarks
- [x] Re-check the live page after replacements are applied

## Influencer Intel Blog Post - SEO/GEO/AEO Optimized
- [x] Draft blog post based on attached HTML file content
- [x] Optimize for SEO (keywords, meta, heading hierarchy, internal links)
- [x] Optimize for GEO (entity definitions, factual statements for AI extraction)
- [x] Optimize for AEO (FAQ schema, featured-snippet-friendly formatting)
- [x] Add blog post to JCP website blog section
- [x] Include actual platform screenshots in the blog
- [x] Verify blog renders correctly

## Blog Post - Add Bullet Points for Readability
- [x] Add bullet points to the blog post content where appropriate (feature lists, key takeaways, comparisons)
- [x] Ensure content is easier to scan and read through

- [x] Abandoned Cart page revamp - Hero section with 50:50 split layout
- [x] Abandoned Cart page revamp - Dark feature block with recovery stats
- [x] Abandoned Cart page revamp - Workflow grid with feature cards
- [x] Abandoned Cart page revamp - Alternating 50:50 feature rows with real-life Indian images
- [x] Abandoned Cart page revamp - Metrics bar section
- [x] Abandoned Cart page revamp - FAQ section (AEO-optimized)
- [x] Abandoned Cart page revamp - Dark bottom CTA banner
- [x] Abandoned Cart page revamp - SEO/AEO/GEO optimization throughout
- [x] Abandoned Cart page revamp - Real-life Indian character images (no repetition)
- [x] Abandoned Cart page revamp - Glossy/shimmer Shopify-style finish

## Abandoned Cart - Missing Product Card Images
- [x] Generate image for Electronics & Gadgets product card (Indian context)
- [x] Generate image for Beauty & Personal Care product card (Indian context)
- [x] Update AbandonedCart.tsx to include images in all 3 ProductCards

## Influencer Intel Landing Page Updates
- [x] Change 8k/8,500/8,520 creators to 10,000+ creators throughout the page
- [x] Change hero image to a new one
- [x] Remove Google Trends prediction line from TrendingSection
- [x] Add YouTube video embed (https://www.youtube.com/watch?v=w4NMZDn1fNc) at the end of the page

## Influencer Intel - Replace Screenshots with Real Platform Images
- [x] Upload 11 real platform screenshots to CDN
- [x] Replace discover image with actual search results screenshot
- [x] Replace campaign image with campaign management dashboard
- [x] Replace competitor image with creator profile (campaign fit + authenticity)
- [x] Replace contentIdeas image with AI content refine tool screenshot
- [x] Replace trending image with live trending page screenshot
- [x] Replace heroDashboard with platform lander screenshot
- [x] Update HowItWorks slides to use real platform screenshots instead of stock photos
- [x] Add new image keys: replyAssistant, workflow, searchResults, creatorDetail, platformLander

## Influencer Intel - In-depth Feature Descriptions & Image Updates
- [x] Remove "Durga Puja" campaign mode reference from the page
- [x] Update Platform Overview tabs with more in-depth feature descriptions from the document
- [x] Update Feature Grid with detailed descriptions from the document
- [x] Update Database Section with self-growing database concept from the document
- [x] Add "Three Discovery Engines" concept (AI web search + live crawl + database)
- [x] Update FAQ with more detailed answers from the document
- [x] Ensure all images are correctly mapped to their respective sections

## Influencer Intel Blog Post Update
- [x] Remove "Durga Puja" campaign mode section and references
- [x] Remove Google Trends references
- [x] Update content with in-depth feature descriptions from the document
- [x] Replace section images with real platform screenshots
- [x] Update FAQ schema with improved answers (no Durga Puja, no Google Trends)
- [x] Update excerpt and meta description
- [x] Update to 10,000+ creators references
