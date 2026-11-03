# Editions 2027 private preview

The native page is available at `/editions/2027` by direct link. It is omitted from navigation, related-page discovery and the sitemap, and sends `noindex` metadata.

The server checks the preview password before returning the page, its edition-specific JavaScript chunk, or its images. The browser route also checks access before loading the protected chunk when entered through client-side routing. The password verifier uses salted scrypt and remains server-side; test fixtures use a different password.

Successful access creates an eight-hour signed, HttpOnly, SameSite=Strict cookie (Secure in production). Protected responses use `private, no-store`. Ten failed attempts in one minute trigger a temporary retry delay.

## Hosting

Serve the page and `/assets/editions2027-private-*.js` and `/images/editions/2027/*` through the Node application, not an unprotected static-file/CDN bypass. Keep these responses out of shared caches.

The original `commerce-unfolded.png` and `jiomart-splash.png` use their existing same-origin `/images/editions/2027/` URLs. A server-only allowlist resolves them from storage after the preview gate, before static files or the generic storage proxy. Their two known `/manus-storage/` aliases pass through the same gate and handler; anonymous requests receive 401 rather than a public storage redirect. Other image names continue to the existing fallback.

Configure `BUILT_IN_FORGE_API_URL` and `BUILT_IN_FORGE_API_KEY` for the authenticated `v1/storage/presign/get` endpoint. The handler fetches the signed URL and PNG bytes server-side, with a ten-second timeout for each fetch. It returns the unchanged PNG bytes with `nosniff` and inherited `private, no-store`, never a client redirect or signed URL. Missing configuration, upstream failures and invalid PNG responses fail closed with a generic 502; storage details and errors are not logged. Storage keys remain server-only. Remove the two original PNGs from `client/public/images/editions/2027/` before building for deployment so they are not published as static assets.

Set `EDITIONS_PREVIEW_SESSION_SECRET` to a stable random secret across application instances. Existing `JWT_SECRET` is also supported as a fallback. Without either, a process-local random key keeps access fail-closed but sessions expire on restart and do not travel between replicas.

This is a shared-password preview, not individual user access management. No release or publication is performed by this PR.

## Content and presentation

The edition includes an interactive landscape, six featured demonstrations, a 28-capability product explorer, a thirteen-product platform collection and seventeen scoped release updates. Available, Rolling out and Preview labels retain the implementation limits from reviewed source material. Illustrative interfaces use sample data. The Boltic film is identified as an earlier Editions product film.

## Validation

- TypeScript check and production build.
- Password, signed-cookie, expiry, rate-limit, encoded URL, private asset and public-route HTTP tests.
- Navigation, sitemap, SEO, SSR and archived Editions regressions.
- Browser verification of incorrect-password rejection, successful unlock, production page rendering, protected production bundle access and unchanged public navigation.

For the deployment-only media change, run `pnpm exec vitest run server/editionsPreviewAccess.test.ts server/editionsPreviewMedia.test.ts`. The media HTTP tests use test-only signed cookies and mocked upstream fetches to verify unauthorized page/image/alias denial, exact PNG delivery without storage disclosure, private cache headers, unknown-image fallback, bounded fetches and fail-closed upstream errors. Build, source-image removal and live deployment verification are separate release steps.
