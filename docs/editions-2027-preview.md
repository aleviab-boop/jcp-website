# Editions 2027 private preview

The native page is available at `/editions/2027` by direct link. It is omitted from navigation, related-page discovery and the sitemap, and sends `noindex` metadata.

The server checks the preview password before returning the page, its edition-specific JavaScript chunk, or its images. The browser route also checks access before loading the protected chunk when entered through client-side routing. The password verifier uses salted scrypt and remains server-side; test fixtures use a different password.

Successful access creates an eight-hour signed, HttpOnly, SameSite=Strict cookie (Secure in production). Protected responses use `private, no-store`. Ten failed attempts in one minute trigger a temporary retry delay.

## Hosting

Serve the page and `/assets/editions2027-private-*.js` and `/images/editions/2027/*` through the Node application, not an unprotected static-file/CDN bypass. Keep these responses out of shared caches.

Set `EDITIONS_PREVIEW_SESSION_SECRET` to a stable random secret across application instances. Existing `JWT_SECRET` is also supported as a fallback. Without either, a process-local random key keeps access fail-closed but sessions expire on restart and do not travel between replicas.

This is a shared-password preview, not individual user access management. No release or publication is performed by this PR.

## Content and presentation

The edition includes an interactive landscape, six featured demonstrations, a 28-capability product explorer, a thirteen-product platform collection and seventeen scoped release updates. Available, Rolling out and Preview labels retain the implementation limits from reviewed source material. Illustrative interfaces use sample data. The Boltic film is identified as an earlier Editions product film.

## Validation

- TypeScript check and production build.
- Password, signed-cookie, expiry, rate-limit, encoded URL, private asset and public-route HTTP tests.
- Navigation, sitemap, SEO, SSR and archived Editions regressions.
- Browser verification of incorrect-password rejection, successful unlock, production page rendering, protected production bundle access and unchanged public navigation.
