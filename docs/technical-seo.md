# Technical SEO foundation

## Implemented

- `shared/seo.ts` is the metadata registry for canonical public pages, utility pages and permanent aliases. Resource and industry metadata comes from the same framework-independent editorial data used by their page components.
- Initial HTML responses now contain the page-specific title, description, canonical URL, Open Graph and Twitter metadata. Existing duplicate metadata is replaced while body markup, styles, scripts and resource hints remain unchanged.
- Indexable responses include an Organization, WebSite and WebPage JSON-LD graph. No ratings, prices, customer counts or performance claims are invented.
- `RouteSEO` synchronises the same metadata on client-side navigation, including pages without their own metadata hook. Published blog and landing metadata uses the existing public tRPC query cache.
- Metadata readiness is exposed through `document.documentElement.dataset.seoReady` and the `jcp:seo-ready` document event. Analytics can wait for the actual published page title rather than recording temporary loading metadata.
- Direct Editions HTML responses receive a deferred standalone analytics entry (`/jcp-analytics.js`) built from the shared analytics client. It records only top-level documents on approved production hosts. Identified legacy Google configuration, the malformed historical GTM bootstrap and its matching noscript iframe are removed at response time; unrelated scripts are preserved. Embedded Editions and local previews do not send page views through this entry.
- Published blog and landing metadata is read from database rows with `status = published`. Missing entries return HTTP 404; unavailable storage returns HTTP 503 with `Retry-After`, instead of falsely declaring published content missing.
- Unknown routes return HTTP 404. Missing assets/API endpoints return 404 rather than a successful SPA shell. Existing assets, APIs and restored Editions documents retain their own handlers.
- `/robots.txt` is plain text and references `/sitemap.xml`. Render-critical assets and public content queries remain crawlable. Private/utility pages receive noindex metadata and headers; robots.txt is not used as access control.
- `/sitemap.xml` is valid XML containing canonical public routes, actual restored Editions routes, and published database slugs. Aliases, admin, unsubscribe, design-system, section showcase and error routes are excluded. `lastmod` is included only when an actual database update timestamp is available.
- Known aliases (including `/about`, `/contact`, `/privacy`, `/terms-and-conditions`, Editions aliases and `/index.html`) redirect permanently. Known public trailing-slash duplicates redirect to their canonical route while preserving query parameters.

## Rendering and deployment limits

The 36 new portfolio, product, solution, resource and industry routes now return their visible React content in the initial HTML. `shared/ssrRoutes.ts` is the explicit allowlist. A separate Vite server bundle renders the same `AppRoot` and providers used by the browser; the browser hydrates that markup. Every visitor receives the same content, regardless of user agent. There is no alternate hidden SEO body, database snapshot, network fetch or serialized private state.

Each render has a fresh query client, a bounded timeout and cleanup. A failed render returns 503, `Retry-After` and noindex rather than an indexable empty success. Unknown/private/dynamic routes cannot enter the renderer. `pnpm build` now creates both the client output and `dist/ssr/entry-server.js`; deployment must include the complete `dist` directory.

The homepage, legacy pages and database-driven blog/landing content still use client rendering for their bodies. They retain initial metadata. Existing Editions archives already contain full HTML. Extending rendering to those page families requires separate data-loading and animation/hydration work.

The application server must handle incoming requests for this behavior to apply. A CDN or hosting rewrite that serves `dist/public/index.html` directly for every route will bypass metadata, redirects and meaningful status codes. Configure the host to forward page routes and crawler documents to the Node server.

Local snapshot previews can replay public tRPC content without a database, but the application server's initial dynamic HTML correctly reports its missing database as 503. A snapshot-only local metadata overlay is separate from production behavior. No production content or entries are fabricated to conceal this limitation.

Without a configured database, the sitemap includes only verified static and archived routes. If a configured database query fails, the sitemap returns 503 with `Retry-After` instead of advertising a misleading complete content inventory.

No site has been published, no Search Console property has been changed and no sitemap has been submitted to a third party by this work.

## Verification

`server/seo.test.ts` checks route coverage, metadata escaping and uniqueness, unchanged visible markup/styles, published-content resolution, 404/503 distinction, sitemap contents, real HTTP responses, permanent redirects, noindex, HEAD, assets, API and Editions compatibility. Run alongside `server/editionsArchive.test.ts`.

The shared metadata and client integration are also included in the project TypeScript check. The final verification includes a production build, browser hydration checks, no-JavaScript checks and desktop/mobile interaction checks. `server/ssr.test.ts` covers the rendering boundary, equal user-agent treatment and failure status behavior. Evidence is under `local-review/ssr/`.

`server/editionsAnalytics.test.ts` compiles the standalone entry in memory and verifies top-level tracking, iframe/local/API exclusion, one injected script per actual archived document, preservation of unrelated scripts, and all four direct/proxy HTML response handlers. Tests use fake analytics globals and do not send telemetry to Google.

## Reference guidance

- [Google: JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) — rendering, metadata and meaningful status responses.
- [Google: robots.txt introduction](https://developers.google.com/search/docs/crawling-indexing/robots/intro) — crawl controls differ from noindex and authentication.
- [Google: build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) — canonical URLs and actual modification dates.
