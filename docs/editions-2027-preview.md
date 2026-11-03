# Editions 2027 private preview

The native page is available at `/editions/2027` by direct link. It is omitted from navigation, related-page discovery and the sitemap, and sends `noindex` metadata.

The server checks the preview password before returning the page, its edition-specific JavaScript chunk, or its display images. The browser route also checks access before loading the protected chunk when entered through client-side routing. The salted scrypt password verifier remains server-side; tests use a different password.

Successful access creates an eight-hour signed, HttpOnly, SameSite=Strict cookie (Secure in production). Protected responses use `private, no-store`. Ten failed attempts in one minute trigger a temporary retry delay.

## Hosting

Serve `/editions/2027`, `/assets/editions2027-private-*.js` and `/images/editions/2027/*` through the Node application, not an unprotected static-file/CDN bypass. Keep these responses out of shared caches. The mandatory final build step moves all `editions2027-private-*` JavaScript and maps out of `dist/public/assets` into `dist/private/editions2027`. Node serves their unchanged `/assets/` request URLs only after authentication. The fresh `editions2027-private-guarded-*` names avoid previously public CDN caches. The private build directory must ship with the Node server; do not copy it back to public hosting.

The current display URLs are the extensionless authenticated API routes `/api/editions/2027/media/commerce-unfolded` and `/api/editions/2027/media/jiomart-splash`. Production applies a public cache policy to image-looking `.png` paths even after Node sets private headers; extensionless API routes avoid that static-path policy. The original same-origin `/images/editions/2027/` paths remain gated compatibility aliases but are not used by the current client. A fixed, server-only allowlist resolves encrypted lifecycle-storage objects after the access gate. Unknown image names continue to the existing fallback. The original PNG files must not be bundled under `client/public/`.

The current storage objects are `editions2027-commerce-unfolded-encrypted-e1.bin` and `editions2027-jiomart-splash-encrypted-e1.bin`. They contain authenticated AES-256-GCM ciphertext, not images. Their exact format is the seven-byte magic `JCP27M1`, a fresh random 12-byte nonce, a 16-byte authentication tag, then the encrypted original PNG. The 32-byte key is derived using `hkdfSync('sha256', Buffer.from(process.env.JWT_SECRET), Buffer.from('jcp-editions-2027'), Buffer.from('preview-media-storage-v1'), 32)`. No additional secret is required.

`BUILT_IN_FORGE_API_URL` and `BUILT_IN_FORGE_API_KEY` authorize the lifecycle `v1/storage/presign/get` endpoint. The release uploader uses the corresponding `v1/storage/presign/put` API followed by its signed PUT; the older `storagePut`/`downloadUrl` backend can resolve a different storage distribution and is not used for these objects. The handler fetches ciphertext server-side, with separate ten-second timeouts for authorization and object download and no fetch redirects. It authenticates/decrypts the payload, verifies the PNG signature, and returns the exact original PNG with `nosniff`, never a client redirect or signed URL. Missing configuration, malformed or plaintext payloads, invalid authentication tags and upstream failures fail closed with a generic 502 and no sensitive logging.

Production handles `/manus-storage/*` before Node middleware and can issue an unauthenticated signed-object 307 redirect. Therefore storage URLs must not contain plaintext private media: the current `.bin` objects expose only ciphertext even through that platform-owned route. Local middleware also gates the current aliases, but production privacy does not depend on that middleware intercepting the proxy.

**Legacy-copy caveat:** the initially uploaded plaintext `.png` objects were overwritten in both storage backends, but an already cached CDN response can still contain an older copy. The application no longer references those keys. New immutable ciphertext keys avoid that cache for current delivery. Earlier public JavaScript asset copies may also remain cached; the current client requests new guarded names that were never public. Old cached responses require platform-side CDN invalidation or expiration; application middleware cannot revoke a response already cached or downloaded. Do not promise retroactive secrecy for earlier copies.

**Preserve `JWT_SECRET` across instances and releases.** On rotation, re-encrypt both preserved originals with fresh nonces and the new derived key, upload to new immutable object names, update the server-only allowlist, and coordinate publication with the key rotation. Otherwise media returns 502. Preserve original source files outside the project for re-encryption and recovery; never commit secret values.

Set `EDITIONS_PREVIEW_SESSION_SECRET` to a stable random secret across instances, or retain the existing `JWT_SECRET` fallback. With neither, process-local random signing keeps access fail-closed but sessions expire on restart and do not travel between replicas. This is a shared-password preview, not individual access management.

## Content and presentation

The edition includes an interactive landscape, six featured demonstrations, a 28-capability product explorer, a thirteen-product platform collection and seventeen scoped release updates. Available, Rolling out and Preview labels retain implementation limits from reviewed source material. Illustrative interfaces use sample data. The Boltic film is identified as an earlier Editions product film. Existing public Editions pages and navigation remain unchanged.

## Validation

Run `pnpm check`, `pnpm exec vitest run --exclude server/gmail.smtp.test.ts`, and `pnpm build`. The SMTP test is an external live-credential check, not an application regression.

The access and media suites cover passwords, signed-cookie validation, expiry, rate limiting, encoded paths, private assets, exact original-byte decryption, nonce/tag/ciphertext tampering, plaintext rejection, missing configuration, no sensitive URL/token output, private cache headers, unknown-image fallback and bounded upstream failures. Tests use fixture keys and mocked encrypted payloads, never production passwords.

After publication verify the live page and private bundle are denied without access, authorized extensionless API media responses remain private/no-store and match preserved originals byte for byte, current storage aliases yield ciphertext rather than PNGs, and existing public pages and the noindex/sitemap policy are intact. Local tests alone do not establish the production hosting boundary. Keep any remaining legacy-CDN purge limitation in the deployment record.
