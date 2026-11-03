import {
  createHmac,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { posix } from "node:path";
import type { Express, Request } from "express";
import { createEditionsPreviewBundleHandler } from "./editionsPreviewBundle";
import {
  editionsPreviewMedia,
  isEditionsPreviewStorageAlias,
} from "./editionsPreviewMedia";

const PAGE = "/editions/2027";
const ACCESS = "/api/editions/2027/access";
const COOKIE = "jcp_editions_2027";
const LIFETIME = 8 * 60 * 60;
// Password verifier stays on the server, outside browser bundles.
const SALT = "974539052a16fcce6bf95546c7dc88ea";
const VERIFIER = Buffer.from(
  "749d262df5c97a0b19499829dbfaf17d74231922d51d096e8e2d0c06cc80aba7",
  "hex"
);

function gate(error = "") {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Private preview | JioCommerce Editions 2027</title><style>
  *{box-sizing:border-box}body{margin:0;background:#f6f3ec;color:#171715;font-family:Arial,sans-serif;min-height:100vh;display:grid;place-items:center;padding:28px}main{width:min(100%,480px)}.brand{font-weight:800;font-size:24px;letter-spacing:-1px}.eyebrow{font:11px monospace;letter-spacing:2px;margin:65px 0 20px}h1{font-size:clamp(48px,9vw,72px);line-height:1;letter-spacing:-4px;margin:0 0 24px;font-weight:500}h1 span{color:#1239f6}p{line-height:1.6;color:#66655e}label{display:block;font-size:13px;margin:30px 0 10px}input{width:100%;font:inherit;padding:16px;border:1px solid #a6a398;background:transparent;border-radius:4px}button{margin-top:16px;padding:16px 24px;width:100%;background:#1239f6;border:0;border-radius:4px;color:white;font:inherit;cursor:pointer}input:focus-visible,button:focus-visible{outline:3px solid #1239f6;outline-offset:4px}.error{color:#a22d1c;font-size:14px}footer{margin-top:38px;font:11px monospace;color:#66655e}
  </style></head><body><main><div class="brand">JioCommerce</div><div class="eyebrow">EDITIONS 2027 · PRIVATE PREVIEW</div><h1>A closer look.<br><span>By invitation.</span></h1><p>Enter the password to explore this edition.</p><form method="post" action="${ACCESS}"><label for="password">Password</label><input id="password" name="password" type="password" required maxlength="128" autocomplete="current-password" ${error ? 'aria-describedby="access-error"' : ""}>${error ? `<p class="error" id="access-error" role="alert">${error}</p>` : ""}<button type="submit">Open the edition →</button></form><footer>JIOCOMMERCE / EDITION 01</footer></main></body></html>`;
}

/** Must run before Vite, static files and the HTML fallback. */
export function registerEditionsPreviewAccess(
  app: Express,
  options: {
    secret?: string;
    now?: () => number;
    passwordVerifier?: { salt: string; hash: Buffer };
    bundleDirectory?: string;
  } = {}
) {
  const secret =
    options.secret ||
    process.env.EDITIONS_PREVIEW_SESSION_SECRET ||
    process.env.JWT_SECRET ||
    randomBytes(32).toString("hex");
  const now = options.now || Date.now;
  const verifier = options.passwordVerifier || { salt: SALT, hash: VERIFIER };
  const signature = (expiry: string) =>
    createHmac("sha256", secret).update(`${COOKIE}:${expiry}`).digest("hex");
  function authenticated(req: Request) {
    const cookie = req.headers.cookie
      ?.split(";")
      .map(item => item.trim())
      .find(item => item.startsWith(`${COOKIE}=`))
      ?.slice(COOKIE.length + 1);
    if (!cookie) return false;
    const [expiry, signed, extra] = cookie.split(".");
    if (extra || !/^\d+$/.test(expiry) || !/^[a-f0-9]{64}$/.test(signed || ""))
      return false;
    const expires = Number(expiry);
    if (expires <= now() || expires > now() + LIFETIME * 1000) return false;
    return timingSafeEqual(
      Buffer.from(signed, "hex"),
      Buffer.from(signature(expiry), "hex")
    );
  }
  const attempts = new Map<string, { count: number; until: number }>();
  app.use((req, res, next) => {
    let pathname: string;
    try {
      pathname = posix.normalize(decodeURIComponent(req.path)).toLowerCase();
    } catch {
      return res.status(400).end();
    }
    const page = pathname === PAGE || pathname === `${PAGE}/`;
    const access = pathname === ACCESS || pathname === `${ACCESS}/`;
    const asset =
      pathname.startsWith("/api/editions/2027/media/") ||
      pathname.includes("/images/editions/2027/") ||
      isEditionsPreviewStorageAlias(pathname) ||
      /^\/assets\/editions2027-private-.*\.(js|map)$/.test(pathname) ||
      /\/src\/(components\/editions2027\/.*|content\/editions2027|pages\/editions2027)\.(tsx?|jsx?)$/.test(
        pathname
      );
    if (!page && !access && !asset) return next();
    res.set({
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
    });
    res.vary("Cookie");
    if (access) {
      if (req.method === "GET" || req.method === "HEAD")
        return res
          .status(authenticated(req) ? 200 : 401)
          .json({ authorized: authenticated(req) });
      if (req.method !== "POST")
        return res.status(405).set("Allow", "GET, HEAD, POST").end();
      const key = req.ip || req.socket.remoteAddress || "unknown";
      attempts.forEach((attempt, ip) => {
        if (attempt.until <= now()) attempts.delete(ip);
      });
      const attempt = attempts.get(key) || { count: 0, until: now() + 60_000 };
      if (attempt.count >= 10)
        return res
          .status(429)
          .set("Retry-After", "60")
          .type("html")
          .send(gate("Too many attempts. Please try again in a minute."));
      attempt.count++;
      attempts.set(key, attempt);
      const password = req.body?.password;
      if (
        typeof password !== "string" ||
        password.length > 128 ||
        !timingSafeEqual(scryptSync(password, verifier.salt, 32), verifier.hash)
      ) {
        return res
          .status(401)
          .type("html")
          .send(gate("That password isn’t correct. Please try again."));
      }
      attempts.delete(key);
      const expiry = String(now() + LIFETIME * 1000);
      res.cookie(COOKIE, `${expiry}.${signature(expiry)}`, {
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production" || req.secure,
        maxAge: LIFETIME * 1000,
        path: "/",
      });
      return res.redirect(303, PAGE);
    }
    if (authenticated(req)) return next();
    if (page) return res.status(401).type("html").send(gate());
    return res.status(401).json({ error: "Preview access required" });
  });
  app.use(editionsPreviewMedia);
  app.use(createEditionsPreviewBundleHandler(options.bundleDirectory));
}
