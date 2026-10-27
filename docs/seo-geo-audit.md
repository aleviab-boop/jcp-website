# Technical SEO and AI-search audit

Audited 26 October 2026 against repository commit `ee5484b`, the local production build on port 3100, and public `https://jiocommerce.io`. Application source was not changed. Evidence: `local-review/seo-raw-results.json`; capture script: `local-review/seo_raw_audit.py`. Local preview port 3101 supplies cached public data/media for visual comparison and is not production infrastructure.

## Main conclusion

The main constraint is delivery and indexing consistency, before rewriting more copy. Most marketing pages send an empty application container, shared homepage metadata, and no article/product content in their initial HTML. Google can render JavaScript, so this does **not** establish that pages are unindexed. It does make indexing dependent on rendering and subsequent requests, and leaves non-rendering fetchers/social previews with generic information. Search Console, Bing Webmaster Tools, server logs and conversion analytics were not available; actual index coverage or traffic impact remains unmeasured.

## Confirmed findings

| Priority | Finding and evidence | Recommended change |
|---|---|---|
| P1 | `/`, `/pricing`, `/order-management-system`, `/platform/agentic-commerce` and legal aliases return HTTP 200 HTML with **zero body words and no H1 before JavaScript**. `client/index.html` contains `<div id="root"></div>`; `server/_core/vite.ts:50` serves the same file for all unmatched paths. | Render public marketing and editorial content as route-specific HTML using prerendering or SSR. Include headings, main copy and crawlable links in the response. Keep application interactions hydrated. |
| P1 | `/robots.txt` and `/sitemap.xml` return **HTTP 200, text/html**, containing the SPA shell on live and local. No corresponding public files or server routes were found. | Serve an intentional UTF-8 plain-text robots file and valid XML sitemap. Enumerate only published canonical public URLs, with accurate modification dates; exclude aliases, drafts and internal utilities. |
| P1 | A deliberately nonexistent path and `/404` return **HTTP 200** with the generic homepage shell; live additionally adds a self-canonical for the nonexistent URL. `NotFound.tsx` changes only the rendered UI. | Return HTTP 404 for unknown routes and missing published content. Preserve the helpful 404 design, remove canonical-to-self on errors, and avoid indexing empty dynamic-content states. |
| P1 | All sampled SPA pages share the homepage title, description, `og:title`, `og:description`, `og:image`, and `og:url=https://jiocommerce.io/` in raw HTML. | Generate unique title/description, canonical, Open Graph and Twitter metadata from one route/content definition on the server/build. OG URL should agree with the canonical public URL. |
| P2 | `useSEO.ts:15` updates only title, description and keywords in `useEffect`; it does not manage canonical or social tags. Its cleanup restores a generic title but leaves description/keywords behind. Only 14 page files reference `useSEO` or `document.title`. `DynamicLandingPage.tsx` has metadata fields but does not apply them to the head. | Replace fragmented effects with one route metadata system, including explicit defaults and navigation cleanup. Use CMS metadata for dynamic pages and blog entries. Do not prioritize meta-keyword expansion. |
| P2 | Live infrastructure injects route-specific canonical tags absent from repository output. `/privacy` and `/privacy-policy` both self-canonicalize despite mapping to the same component; `/editions-2026` is a SPA alias of `/editions/2026`. Similar duplicate routes include `/about`/`/about-us`, `/contact`/`/contact-us`, `/terms`/`/terms-and-conditions`. | Choose one public URL per page; implement permanent server redirects for aliases and a single consistent canonical. Make this behavior repository-owned rather than dependent on deployment injection. Update internal links and sitemap together. |
| P2 | No JSON-LD was found in sampled raw responses or React source searches for `application/ld+json`/`schema.org`. | Add accurate Organization/WebSite and BreadcrumbList data; add Article/BlogPosting where real authors, dates and article content exist. Consider suitable service/software markup only when supported by visible factual content. Never invent reviews, ratings, prices or performance claims for markup. |
| P2 | Public routes include `/admin`, `/admin/approval`, `/design-system`, `/sections`, `/influencer-intel`, `/unsubscribe`; raw SPA defaults contain no robots directive. | Define indexability explicitly. Keep authentication for private areas; use `noindex` for intentionally public utilities/preview pages and omit them from sitemap. Robots exclusions are not access control. |

Evidence captures contain the full metadata objects and response status/content types for 26 local/live requests. The raw audit fetched ordinary public URLs using a browser-style user agent; it does not prove identical behavior for every crawler or edge configuration.

## Editions exception and media dependency

`/editions/2026` is served as full HTML: the raw response contains six H1 elements and approximately 1,659 body words, with a valid year-specific canonical. This is materially different from the SPA route. Multiple H1s alone are not an established ranking penalty; improve document structure for readable sections and accessible navigation without treating heading count as a ranking formula.

Its alternate `/editions-2026` route initially returns the generic SPA shell. Consolidate it into the direct HTML URL. Archived pages need a deliberate retention policy: keep useful historical content and link it clearly to current capabilities rather than silently replacing dated product claims.

The local 2026 static mall image was caused by `/manus-storage/MallLoop2_9c988735.webm` returning 500 without storage configuration. Production serves the video successfully. The separate review preview now supplies a cached public copy; that does not replace the need for production media/storage configuration. This is an environment issue, not evidence of a different website codebase.

## AI-search policy: separate discovery, training and user retrieval

| Agent/control | Meaning | Site decision |
|---|---|---|
| `OAI-SearchBot` | OpenAI's search crawler, used to surface websites in ChatGPT search. | Permit public indexable content if ChatGPT search discovery is desired; verify requests against OpenAI's published IP ranges where needed. |
| `GPTBot` | Crawls content that may be used to train OpenAI foundation models. | Make a separate training-policy decision. Allowing search does not require allowing training. Do not present this bot as the ChatGPT search crawler. |
| `ChatGPT-User` | Retrieval for some user-initiated ChatGPT/custom GPT actions; not an automatic search crawler or search-inclusion control. | Do not use it as a substitute for OAI-SearchBot policy. OpenAI states robots rules may not apply to user-initiated actions. |
| `Googlebot` | Crawling for Google Search, including its search features. | Keep public pages and required rendering resources crawlable. Validate Googlebot identity independently from its user-agent text. |
| Bing crawl/index controls | Bing/Copilot grounding shares Bing's discovery and indexing foundations. | Maintain canonical sitemaps and crawlable internal links; evaluate IndexNow for actual publication/update events after canonical and status handling is correct. |

OpenAI's own documentation defines the three independent uses above. A specific named robot group should repeat intended path restrictions rather than assuming every wildcard rule automatically carries over. Robots is a crawl preference, not authentication, and a disallowed URL can still appear in Google without its content. Use access control for private material; use supported index directives for public-but-unindexed pages. [OpenAI crawler reference](https://developers.openai.com/api/docs/bots), [Google crawler reference](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers), [Google robots guide](https://developers.google.com/search/docs/crawling-indexing/robots/intro).

No recommendation to enable AI training, submit private content, or change bot policy has been executed. The current `/robots.txt` is HTML rather than a valid intentional policy.

## Content revamp implications

1. Give each product/solution page a distinct buyer question and direct answer: what the capability does, who needs it, workflow, integrations, constraints, implementation responsibilities and next step. Preserve crawlable internal links to related capabilities.
2. Back enterprise proof with dated, approved evidence. Explain the period and scope of metrics and use named customer examples only when authorized. Separate demonstrated capabilities from planned features.
3. Expand original expertise through implementation guides, real operational tradeoffs, diagrams and case-study methodology. Avoid near-duplicate landing pages for every keyword variation or unsupported comparison claims.
4. Use real author/reviewer identity and meaningful publication/update dates for editorial content. Existing blog fields include author, publication date and metadata; render them consistently, with review workflow and evidence links.
5. Keep explanations readable and useful. FAQs should answer actual buyer questions; neither FAQs nor an `llms.txt` file guarantees AI citations. The existing `/llms.txt` returns the app shell, but fixing it is lower priority than HTML, sitemap, canonicals and accurate content.

Google says existing SEO fundamentals apply to its generative search features, and special AI files/schema are not required; Google Search does not use `llms.txt` as a ranking enhancement. Bing likewise ties AI grounding eligibility to crawlability, indexing, clear content and trustworthy signals. Neither promises citations or rankings. [Google AI-search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a).

## Implementation order and acceptance checks

**First: delivery and correctness.** Establish one canonical route/content registry, render public content and metadata, implement genuine 404s and permanent alias redirects, then generate robots and sitemap from the same policy. Verify raw responses without JavaScript: title, description, canonical, H1/main content, crawlable links, HTTP status and content type. Verify rendered navigation does not retain another page's metadata.

**Second: content and structured evidence.** Revise the highest-value product, solution and case-study pages with product-owner verification. Generate structured data from the same approved content. Validate supported markup in the Rich Results Test; the absence of an eligible rich-result type does not make an otherwise useful page invalid.

**Third: measured rollout.** Record crawl/index coverage and baseline performance, deploy a reviewed pilot set, submit canonical sitemap changes, inspect representative URLs and monitor indexing, relevant query traffic, conversions and available AI-citation reporting. Keep accurate `lastmod` values rather than updating every URL's timestamp on each deploy. Establish rollback and redirect mappings before URL changes.

Required regression cases: a canonical marketing page; blog and dynamic landing page; missing blog/landing slug; every alias; unknown URL; `/robots.txt`; `/sitemap.xml`; direct Editions page; public utility noindex; client navigation between pages with different metadata. This audit did not submit anything to search engines or alter production.

Supporting implementation references: [Google JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), [Google canonicalization](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [Google structured-data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), [Bing AI Performance reporting](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/).
