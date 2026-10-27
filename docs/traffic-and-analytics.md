# Traffic, analytics and crawler findings

Checked 26 October 2026. Production was inspected read-only; local fixes have not been published.

## New production account

Created on 26 October 2026 after the user accepted Google's terms:

- Account: **JioCommerce Website**, **413463668**.
- Property: **jiocommerce.io - Production**, **560794191**; India reporting time and INR.
- Web stream: **JioCommerce Production Web**, **16204786836**, `https://jiocommerce.io`.
- Measurement ID: **G-RE2DC5V7C1**.
- All four optional account data-sharing settings are off.
- Enhanced measurement remains on. **Page changes based on browser history events is off**, verified after reopening the saved stream settings. Other enhanced event settings retain their defaults.

[Open the new stream](https://analytics.google.com/analytics/web/#/a413463668p560794191/admin/streams/table/16204786836). Evidence: `local-review/ga-new-stream.png` and `local-review/ga-history-disabled.png`. The existing account/property is unchanged. The new property has not received production traffic because the revised site has not been deployed.

## Original property diagnosis

The supplied GA4 property is **484661848**, account **351328292**. Its web stream **JCP2025** is **10486831467**, configured for `https://www.jiocommerce.io`, with measurement ID **G-FMV8PY3WHY**.

The authenticated dashboard showed “No data received from your website yet,” zero active users/events/views over the selected last30days, and no users in the last30minutes. Stream details separately reported that data collection is inactive and no data was received in the past48hours. These are measurement results, not proof of zero real visitors.

The live main HTML loads Manus/Umami, but not the Google tag. The repository likewise had no main-app GA4 installation. Restored Editions HTML contained a GA configuration without a matching loader and a malformed legacy GTM bootstrap.

After the settings panel finished loading, enhanced measurement was confirmed **enabled**, including page views. An initial manual-event implementation produced duplicate history-navigation hits in a browser test. The default implementation therefore retains automatic history tracking: one initial config page view, followed by supported `update:true` context updates without additional manual events. The account settings were not modified; editing the stream requires Editor/Admin access.

The user reports the signed-in account should have Admin access. A refreshed session still rendered stream configuration and all property-detail fields disabled. Account access management opened a blank content panel, including after reload, so the assigned role could not be read. This establishes unavailable editing controls, not a definitive diagnosis of the account's assigned role.

Browser collection inspection found that automatic history events can fire before React updates the title. Batched requests must be decoded from both URL parameters and each line of the POST body. Updating context afterward cannot retroactively correct those events. The default mode is not a claim that title timing and route/query exclusions are fully resolved.

## Local implementation and page-view configuration

The replacement tag uses **G-RE2DC5V7C1** on HTTPS `jiocommerce.io` and `www.jiocommerce.io`. Localhost and preview domains do not load the tag. The production build enables `VITE_GA_MANUAL_PAGE_VIEWS=true` for both the React app and standalone Editions entry.

Every config suppresses its initial view. One explicit `page_view` is sent after page metadata is ready for each public navigation, including asynchronously loaded articles and return visits from excluded pages. Repeated identical route metadata is deduplicated. Admin/API and utility pages are excluded; arbitrary query parameters and fragments are removed from explicit page-view URLs and referrers, while campaign attribution is retained. These guarantees concern the page-view implementation; other enhanced events retain Google's configured behavior.

Restored Editions receive a standalone entry; embedded frames do not record a second page view. Known broken legacy Google tags, including the old measurement ID, are removed while unrelated scripts remain. Optional Umami only loads with valid configuration.

Do not re-enable enhanced browser-history page views while manual mode is enabled: that would duplicate navigation views. Google's `send_page_view:false` alone does not disable enhanced history measurement. See [manual page-view prerequisites](https://developers.google.com/analytics/devguides/collection/ga4/views#disable_page_changes_based_on_browser_history_events).

## Browser verification

Final verification passed against the new tag using Google's actual library and a local production-host simulation. Exactly six visits generated six views: resources → guide → back → delayed article → resources with campaign attribution → direct Editions. The article title was correct; arbitrary probe parameters and private/admin URLs were absent from page locations and referrers. The admin disable flag was true. All collection endpoints were intercepted, so synthetic visits did not enter the property. Evidence: `local-review/revamp/analytics-edge-results.json` and `local-review/verify-analytics-edge-cases.py`.

The 24 focused analytics tests, TypeScript check and production build passed. The repository has no lint script. Earlier full-suite testing had one existing SMTP configuration failure because Gmail credentials were absent; no email was sent.

Earlier automatic-mode tests exposed stale article titles and private query/referrer data. Those results drove the new stream's saved history setting and the manual-mode implementation; they are not evidence of the final configuration.

## Crawlers

Public homepage requests with browser, Googlebot, Bingbot, OAI-SearchBot, GPTBot and ChatGPT-User user-agent strings returned HTTP200. These are **user-agent probes from this machine**, not verified requests from crawler IPs or evidence that pages are indexed.

Production `/robots.txt` and `/sitemap.xml` returned HTML rather than valid crawler documents. Main-page initial HTML contained no H1 or visible body content because it is a JavaScript-rendered application. The local SEO changes provide valid crawler documents, route metadata, canonical redirects and meaningful status codes. The final pass also added visible server-rendered content for 36 new content routes; homepage, legacy and database-backed page bodies remain client rendered. See `technical-seo.md` for scope and verification.

GA4 automatically excludes known bots and does not report the excluded volume. Actual crawler visits and indexing require Search Console crawl/index reports or verified hosting/CDN logs. Neither was available in this inspection. Umami's public script returned200, but no authenticated Umami reporting or ingestion confirmation was available.

## Deployment acceptance

1. Deploy the reviewed build to the existing Manus hosting project (provider confirmed by the user). The specific project and publishing approval are still needed.
2. Ensure Node handles page routes, redirects, robots and sitemap; a static catch-all would bypass the server SEO fixes.
3. Verify that the live tag loads and collection requests use `G-RE2DC5V7C1` on apex and www.
4. Navigate between pages and back; confirm one `page_view` per actual navigation. Check a direct Editions URL and a dynamic article.
5. Confirm a real session in GA4 Realtime/DebugView and recheck stream collection status. Standard reports can update later.
6. Validate the live sitemap and inspect representative URLs in Search Console. Use server/CDN logs to distinguish verified search bots from spoofed user agents.

References: [GA4 page views](https://developers.google.com/analytics/devguides/collection/ga4/views), [single-page application measurement](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications), [known bot exclusion](https://support.google.com/analytics/answer/9888366).
