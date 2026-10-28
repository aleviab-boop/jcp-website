# Current GA4 and merged-PR deployment

Updated 28 October 2026.

## Confirmed Analytics destination

The owner selected the existing public measurement ID **G-FMV8PY3WHY**, overriding the newer property used by the imported PR. It is configured with `VITE_GA4_MEASUREMENT_ID` and validated before use. A measurement ID is public browser configuration, not a password.

The main React app and standalone Editions use the same destination. Production manual tracking is enabled by `VITE_GA_MANUAL_PAGE_VIEWS`. Each eligible navigation is recorded after its metadata is ready. Repeated metadata notifications are deduplicated, previews and private routes are excluded, and DNT/GPC choices are respected. Arbitrary query parameters and fragments are removed from explicit page locations and referrers. This does not represent a complete jurisdiction-specific consent-management implementation.

The owner reported disabling the GA4 stream's **Page changes based on browser history events** setting. At the last public Google-tag check, its configuration still reported that history events were enabled. This may indicate propagation delay or a setting that was not saved as intended; therefore accurate production counts must be checked after the updated setting is served. `send_page_view: false` alone cannot disable property-side enhanced history measurement.

To verify, reopen the existing web stream, expand Enhanced measurement → Page views → Show advanced settings, confirm the browser-history option is off, then check a real session in Realtime after publishing. No synthetic GA4 events were deliberately sent during validation. The isolated browser test queued six explicit views and one loader while collection transports were blocked, but did not establish successful processing or receipt in the Analytics property.

Gmail SMTP still uses `GMAIL_USER` and `GMAIL_APP_PASSWORD`. Their values were not changed or exposed. The existing SMTP verification failure is unrelated to this GA4 repair.

## Merged PR restoration

PR #1 in `aleviab-boop/jcp-website` was marked merged on GitHub, but its head and merge commits were absent from the website's current main branch. Its missing portfolio, product, solution, navigation, SEO, SSR and analytics code was integrated without a force push. The prior Editions recovery and deployment marker were preserved.

This restoration does **not** create an automatic deployment rule for future pull requests. The website builder's managed GitHub sync is separate from the local Git remote, and the existing-repository automatic binding has not been verified or enabled. No recurring agent, polling task or webhook has been created.

## Release process

1. Merge approved PRs into `aleviab-boop/jcp-website` main.
2. Fetch the destination branch into this project and verify the working tree and branch ancestry before integrating changes. Do not overwrite a newer main or force-push it.
3. Run TypeScript, tests and the production build. Validate changed public pages and preserve database-backed content.
4. Save a checkpoint and push the tested code to the repository using a normal fast-forward push.
5. Publish that exact checkpoint in the Manus website panel.
6. Verify production, Analytics where relevant, and record the operation and result in Admin Dashboard → Job History.

A GitHub merge alone does not deploy the Manus website. Clicking Publish does not substitute for pushing source to GitHub when managed sync is disconnected. Open or unreviewed PRs are never automatically deployed by this work.
