import { COOKIE_NAME } from "@shared/const";
import bcrypt from "bcryptjs";
import { timingSafeEqual } from "crypto";
import express, { type Express, type Request, type Response } from "express";
import * as db from "../db";
import { getSessionCookieOptions } from "./cookies";
import { clearLoginFailures, loginRetryAfter, recordLoginFailure } from "./loginThrottle";
import { ENV } from "./env";
import { sdk } from "./sdk";

// Email + password sign-in for the admin area. Replaces Manus OAuth.
// Credentials come from ADMIN_EMAIL and ADMIN_PASSWORD_HASH (a bcrypt hash;
// create one with `node scripts/hash-password.mjs`).

const SESSION_MS = 1000 * 60 * 60 * 24 * 7; // 7 days (VAPT JCP-116)

function safeNext(value: unknown): string {
  // Only allow same-site relative paths, never "//host" or absolute URLs.
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//")) {
    return "/admin";
  }
  return value;
}

function sameText(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
}

function renderLoginPage(next: string, error?: string) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Admin sign in</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; font-family: system-ui, sans-serif; background: #f5f5f7; color: #1d1d1f; }
  form { width: min(360px, 90vw); background: #fff; padding: 32px; border-radius: 16px; box-shadow: 0 8px 30px rgba(0,0,0,.08); display: grid; gap: 14px; }
  h1 { font-size: 20px; margin: 0 0 4px; }
  label { font-size: 13px; display: grid; gap: 6px; }
  input { font: inherit; padding: 10px 12px; border: 1px solid #d2d2d7; border-radius: 10px; }
  button { font: inherit; padding: 11px; border: 0; border-radius: 10px; background: #1d1d1f; color: #fff; cursor: pointer; }
  .error { color: #c62828; font-size: 13px; margin: 0; }
</style>
</head>
<body>
<form method="post" action="/api/auth/login">
  <h1>Admin sign in</h1>
  ${error ? `<p class="error" role="alert">${escapeHtml(error)}</p>` : ""}
  <input type="hidden" name="next" value="${escapeHtml(next)}">
  <label>Email<input type="email" name="email" autocomplete="username" required autofocus></label>
  <label>Password<input type="password" name="password" autocomplete="current-password" required></label>
  <button type="submit">Sign in</button>
</form>
</body>
</html>`;
}

export function registerAuthRoutes(app: Express) {
  app.get("/login", (req: Request, res: Response) => {
    res.set("Cache-Control", "no-store");
    res.type("html").send(renderLoginPage(safeNext(req.query.next)));
  });

  app.post(
    "/api/auth/login",
    express.urlencoded({ extended: false, limit: "10kb" }),
    async (req: Request, res: Response) => {
      const next = safeNext(req.body?.next);
      const email = String(req.body?.email ?? "").trim().toLowerCase();
      const password = String(req.body?.password ?? "");
      res.set("Cache-Control", "no-store");

      if (!ENV.adminEmail || !ENV.adminPasswordHash || !ENV.cookieSecret) {
        console.error("[Auth] ADMIN_EMAIL, ADMIN_PASSWORD_HASH or JWT_SECRET is not set");
        res.status(503).type("html").send(renderLoginPage(next, "Sign-in is not configured on this server."));
        return;
      }

      // Throttle before the expensive password check (VAPT JCP-008).
      const ip = req.ip || req.socket.remoteAddress || "unknown";
      const retryAfter = await loginRetryAfter(ip, email.slice(0, 254));
      if (retryAfter > 0) {
        const minutes = Math.max(1, Math.ceil(retryAfter / 60));
        res.set("Retry-After", String(retryAfter));
        res
          .status(429)
          .type("html")
          .send(renderLoginPage(next, `Too many sign-in attempts. Try again in ${minutes} minute${minutes === 1 ? "" : "s"}.`));
        return;
      }

      // Always run bcrypt so a wrong email takes as long as a wrong password.
      const passwordOk = await bcrypt.compare(password, ENV.adminPasswordHash);
      if (!sameText(email, ENV.adminEmail) || !passwordOk) {
        await recordLoginFailure(ip, email.slice(0, 254));
        res.status(401).type("html").send(renderLoginPage(next, "Incorrect email or password."));
        return;
      }
      await clearLoginFailures(ip);

      try {
        const openId = `email:${ENV.adminEmail}`;
        await db.upsertUser({
          openId,
          email: ENV.adminEmail,
          name: ENV.adminEmail,
          loginMethod: "password",
          role: "admin",
          lastSignedIn: new Date(),
        });
        const token = await sdk.createSessionToken(openId, {
          name: ENV.adminEmail,
          expiresInMs: SESSION_MS,
        });
        res.cookie(COOKIE_NAME, token, { ...getSessionCookieOptions(req), maxAge: SESSION_MS });
        res.redirect(303, next);
      } catch (error) {
        console.error("[Auth] Sign-in failed", error);
        res.status(500).type("html").send(renderLoginPage(next, "Sign-in failed. Please try again."));
      }
    }
  );
}
