import bcrypt from "bcryptjs";
import express from "express";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const PASSWORD = "correct-horse-battery";
const mocks = vi.hoisted(() => ({
  upsertUser: vi.fn(async () => {}),
  runCronDaily: vi.fn(async () => ({ scheduledSends: "ok", dailyCycle: "success" })),
}));

vi.mock("./_core/env", () => ({
  ENV: {
    appId: "jcp-website",
    cookieSecret: "test-only-jwt-secret-for-sessions",
    adminEmail: "admin@example.test",
    adminPasswordHash: bcrypt.hashSync("correct-horse-battery", 4),
    cronSecret: "test-only-cron-secret",
    supabaseUrl: "https://project.supabase.example",
    supabaseBucket: "media",
  },
}));
vi.mock("./db", () => ({ upsertUser: mocks.upsertUser, getUserByOpenId: vi.fn(), getDb: vi.fn().mockResolvedValue(null) }));
vi.mock("./services/dailyScheduler", () => ({ runCronDaily: mocks.runCronDaily }));

import { registerAuthRoutes } from "./_core/auth";
import { registerCronRoutes } from "./_core/cron";
import { registerStorageProxy } from "./_core/storageProxy";
import { sdk } from "./_core/sdk";

let server: Server;
let base: string;

beforeAll(async () => {
  const app = express();
  registerAuthRoutes(app);
  registerCronRoutes(app);
  registerStorageProxy(app);
  server = await new Promise(resolve => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterAll(() => new Promise<void>(resolve => server.close(() => resolve())));
beforeEach(() => vi.clearAllMocks());

function login(fields: Record<string, string>) {
  return fetch(`${base}/api/auth/login`, {
    method: "POST",
    body: new URLSearchParams(fields),
    redirect: "manual",
  });
}

describe("email + password sign-in", () => {
  it("serves a noindex login page that escapes the next path", async () => {
    const res = await fetch(`${base}/login?next=${encodeURIComponent('/admin"><script>')}`);
    const html = await res.text();
    expect(res.status).toBe(200);
    expect(html).toContain('name="robots" content="noindex"');
    expect(html).not.toContain("<script>");
  });

  it("rejects a wrong password without setting a cookie", async () => {
    const res = await login({ email: "admin@example.test", password: "wrong", next: "/admin" });
    expect(res.status).toBe(401);
    expect(res.headers.get("set-cookie")).toBeNull();
    expect(mocks.upsertUser).not.toHaveBeenCalled();
  });

  it("rejects the right password for another email", async () => {
    const res = await login({ email: "someone@example.test", password: PASSWORD });
    expect(res.status).toBe(401);
  });

  it("signs in the admin, ignoring email case, and issues a valid session", async () => {
    const res = await login({ email: " Admin@Example.TEST ", password: PASSWORD, next: "/admin/blog" });
    expect(res.status).toBe(303);
    expect(res.headers.get("location")).toBe("/admin/blog");
    const cookie = res.headers.get("set-cookie")!;
    expect(cookie).toMatch(/HttpOnly/i);
    expect(cookie).toMatch(/SameSite=Lax/i);
    expect(mocks.upsertUser).toHaveBeenCalledWith(
      expect.objectContaining({ openId: "email:admin@example.test", role: "admin" })
    );
    const token = cookie.split(";")[0].split("=")[1];
    expect(await sdk.verifySession(token)).toMatchObject({ openId: "email:admin@example.test" });
  });

  it.each(["//evil.example/", "https://evil.example/", "admin"])(
    "never redirects off-site after sign-in: %s",
    async next => {
      const res = await login({ email: "admin@example.test", password: PASSWORD, next });
      expect(res.headers.get("location")).toBe("/admin");
    }
  );
});

describe("daily cron", () => {
  it("requires the cron secret", async () => {
    for (const authorization of [undefined, "Bearer wrong", "test-only-cron-secret"]) {
      const res = await fetch(`${base}/api/cron/daily`, {
        headers: authorization ? { authorization } : {},
      });
      expect(res.status).toBe(401);
    }
    expect(mocks.runCronDaily).not.toHaveBeenCalled();
  });

  it("runs the daily jobs with the right secret", async () => {
    const res = await fetch(`${base}/api/cron/daily`, {
      headers: { authorization: "Bearer test-only-cron-secret" },
    });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, scheduledSends: "ok", dailyCycle: "success" });
  });
});

describe("legacy /manus-storage links", () => {
  it("redirect to the Supabase public bucket under the same key", async () => {
    const res = await fetch(`${base}/manus-storage/blog-images/a%20b.png`, { redirect: "manual" });
    expect(res.status).toBe(308);
    expect(res.headers.get("location")).toBe(
      "https://project.supabase.example/storage/v1/object/public/media/blog-images/a%20b.png"
    );
  });
});
