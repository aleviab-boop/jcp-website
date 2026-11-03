import express from "express";
import { createHmac, scryptSync } from "node:crypto";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { request, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { registerEditionsPreviewAccess } from "./services/editionsPreviewAccess";

const PAGE = "/editions/2027";
const API = "/api/editions/2027/access";
const COOKIE = "jcp_editions_2027";
const SECRET = "test-only-preview-signing-key";
const PRIVATE = "PRIVATE_EDITION_CONTENT_MUST_NOT_LEAK";
const LIFETIME = 8 * 60 * 60 * 1000;

describe("Editions preview HTTP access boundary", () => {
  let server: Server;
  let directory: string;
  let port: number;
  let clock: number;

  beforeEach(async () => {
    clock = 1_800_000_000_000;
    directory = await mkdtemp(join(tmpdir(), "editions-preview-test-"));
    for (const path of [
      "images/editions/2027/art.png",
      "assets/editions2027-private-example.js",
      "assets/editions2027-private-example.js.map",
      "assets/public-example.js",
    ]) {
      await mkdir(join(directory, path, ".."), { recursive: true });
      await writeFile(
        join(directory, path),
        path.includes("public-") ? "PUBLIC_ASSET" : PRIVATE
      );
    }
    const app = express();
    // Match the real server's body-parser order before the gate.
    app.use(express.json({ limit: "50mb" }));
    app.use(express.urlencoded({ limit: "50mb", extended: true }));
    registerEditionsPreviewAccess(app, {
      secret: SECRET,
      now: () => clock,
      bundleDirectory: join(directory, "assets"),
      passwordVerifier: {
        salt: "test-only-salt",
        hash: scryptSync("test-preview-password", "test-only-salt", 32),
      },
    });
    app.use(express.static(directory));
    app.use((req, res) => {
      if (
        req.path.startsWith("/src/") ||
        req.path.toLowerCase().includes("editions/2027")
      ) {
        return res.type("html").send(PRIVATE);
      }
      return res.type("html").send("PUBLIC_PAGE");
    });
    server = await new Promise<Server>((resolve, reject) => {
      const listening = app.listen(0, "127.0.0.1", () => resolve(listening));
      listening.once("error", reject);
    });
    port = (server.address() as AddressInfo).port;
  });

  afterEach(async () => {
    vi.unstubAllEnvs();
    if (server)
      await new Promise<void>((resolve, reject) =>
        server.close(error => (error ? reject(error) : resolve()))
      );
    if (directory) await rm(directory, { recursive: true, force: true });
  });

  function send(
    path: string,
    options: {
      method?: string;
      cookie?: string;
      body?: string;
      contentType?: string;
    } = {}
  ) {
    return new Promise<{
      status: number;
      headers: import("node:http").IncomingHttpHeaders;
      body: string;
    }>((resolve, reject) => {
      const headers: Record<string, string> = {};
      if (options.cookie) headers.Cookie = options.cookie;
      if (options.body !== undefined) {
        headers["Content-Type"] =
          options.contentType || "application/x-www-form-urlencoded";
        headers["Content-Length"] = String(Buffer.byteLength(options.body));
      }
      // Raw request path preserves encoded separators for bypass regression tests.
      const req = request(
        {
          hostname: "127.0.0.1",
          port,
          path,
          method: options.method || "GET",
          headers,
        },
        res => {
          let body = "";
          res.setEncoding("utf8");
          res.on("data", chunk => (body += chunk));
          res.on("end", () =>
            resolve({ status: res.statusCode!, headers: res.headers, body })
          );
        }
      );
      req.on("error", reject);
      req.end(options.body);
    });
  }

  async function login() {
    const response = await send(API, {
      method: "POST",
      body: "password=test-preview-password",
    });
    expect(response.status).toBe(303);
    return {
      response,
      cookie: response.headers["set-cookie"]![0].split(";")[0],
    };
  }

  function signedCookie(expiry: number) {
    const signature = createHmac("sha256", SECRET)
      .update(`${COOKIE}:${expiry}`)
      .digest("hex");
    return `${COOKIE}=${expiry}.${signature}`;
  }

  function expectPrivateHeaders(
    headers: import("node:http").IncomingHttpHeaders
  ) {
    expect(headers["cache-control"]).toBe("private, no-store");
    expect(headers["x-robots-tag"]).toBe("noindex, nofollow");
    expect(headers.vary).toContain("Cookie");
  }

  it("serves a password gate without reaching private HTML or assets", async () => {
    const result = await send(PAGE);
    expect(result.status).toBe(401);
    expect(result.body).toContain('type="password"');
    expect(result.body).toContain(`action="${API}"`);
    expect(result.body).not.toContain(PRIVATE);
    expect(result.body).not.toContain("test-preview-password");
    expect(result.body).not.toContain('src="/assets/');
    expectPrivateHeaders(result.headers);
  });

  it("rejects wrong passwords without issuing a cookie or exposing content", async () => {
    const result = await send(API, { method: "POST", body: "password=wrong" });
    expect(result.status).toBe(401);
    expect(result.body).toContain("That password isn’t correct");
    expect(result.body).not.toContain(PRIVATE);
    expect(result.headers["set-cookie"]).toBeUndefined();
    expectPrivateHeaders(result.headers);
  });

  it("accepts the password and sets an expiring signed HttpOnly SameSite cookie", async () => {
    const { response, cookie } = await login();
    expect(response.headers.location).toBe(PAGE);
    const setCookie = response.headers["set-cookie"]![0];
    expect(setCookie).toContain("HttpOnly");
    expect(setCookie).toContain("SameSite=Strict");
    expect(setCookie).toContain("Max-Age=28800");
    expect(setCookie).toContain("Path=/");
    expect(cookie).toBe(signedCookie(clock + LIFETIME));
    expect(cookie).not.toContain("test-preview-password");
    expectPrivateHeaders(response.headers);
    const page = await send(PAGE, { cookie });
    expect(page.status).toBe(200);
    expect(page.body).toBe(PRIVATE);
    expectPrivateHeaders(page.headers);
  });

  it("adds Secure to cookies in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    expect((await login()).response.headers["set-cookie"]![0]).toContain(
      "Secure"
    );
  });

  it("supports JSON login and reports authorization through GET and HEAD", async () => {
    const denied = await send(API);
    expect(denied.status).toBe(401);
    expect(JSON.parse(denied.body)).toEqual({ authorized: false });
    expectPrivateHeaders(denied.headers);
    const accepted = await send(API, {
      method: "POST",
      contentType: "application/json",
      body: JSON.stringify({ password: "test-preview-password" }),
    });
    expect(accepted.status).toBe(303);
    const cookie = accepted.headers["set-cookie"]![0].split(";")[0];
    const status = await send(API, { cookie });
    expect(status.status).toBe(200);
    expect(JSON.parse(status.body)).toEqual({ authorized: true });
    const head = await send(API, { method: "HEAD", cookie });
    expect(head.status).toBe(200);
    expect(head.body).toBe("");
    expectPrivateHeaders(head.headers);
  });

  it.each([
    undefined,
    {},
    { password: ["test-preview-password"] },
    { password: 123 },
    { password: "x".repeat(129) },
  ])("rejects invalid password body %j", async body => {
    const result = await send(API, {
      method: "POST",
      contentType: "application/json",
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    expect(result.status).toBe(401);
    expect(result.headers["set-cookie"]).toBeUndefined();
  });

  it.each(["PUT", "DELETE", "PATCH", "OPTIONS"])(
    "rejects unsupported access method %s",
    async method => {
      const result = await send(API, { method });
      expect(result.status).toBe(405);
      expect(result.headers.allow).toBe("GET, HEAD, POST");
      expectPrivateHeaders(result.headers);
    }
  );

  it.each(["forged", "expired", "future", "malformed"])(
    "rejects %s cookies",
    async kind => {
      const cookie =
        kind === "forged"
          ? `${COOKIE}=${clock + LIFETIME}.${"0".repeat(64)}`
          : kind === "expired"
            ? signedCookie(clock)
            : kind === "future"
              ? signedCookie(clock + LIFETIME + 1)
              : `${COOKIE}=not-a-timestamp.bad-signature`;
      expect((await send(PAGE, { cookie })).status).toBe(401);
      expect((await send(API, { cookie })).status).toBe(401);
    }
  );

  it("expires an issued cookie at its eight-hour boundary", async () => {
    const { cookie } = await login();
    clock += LIFETIME - 1;
    expect((await send(API, { cookie })).status).toBe(200);
    clock += 1;
    expect((await send(API, { cookie })).status).toBe(401);
  });

  it("rejects malformed URL encodings before the private fallback", async () => {
    const result = await send("/src/pages/Editions2027.tsx%ZZ");
    expect(result.status).toBe(400);
    expect(result.body).not.toContain(PRIVATE);
  });

  it("limits password attempts per client and permits retry after the window", async () => {
    for (let attempt = 0; attempt < 10; attempt++) {
      expect(
        (await send(API, { method: "POST", body: "password=wrong" })).status
      ).toBe(401);
    }
    const limited = await send(API, {
      method: "POST",
      body: "password=test-preview-password",
    });
    expect(limited.status).toBe(429);
    expect(limited.headers["retry-after"]).toBe("60");
    expect(limited.headers["set-cookie"]).toBeUndefined();
    expectPrivateHeaders(limited.headers);
    clock += 60_000;
    expect((await login()).response.status).toBe(303);
  });

  it("clears prior failed attempts after a successful login", async () => {
    for (let i = 0; i < 9; i++)
      await send(API, { method: "POST", body: "password=wrong" });
    await login();
    for (let i = 0; i < 9; i++)
      expect(
        (await send(API, { method: "POST", body: "password=wrong" })).status
      ).toBe(401);
    await login();
  });

  it.each([
    "/editions/2027/",
    "/EDITIONS/2027",
    "/editions/%32%30%32%37",
    "/editions%2f2027",
    "/images/editions/2027/art.png",
    "/images/editions/%32%30%32%37/art.png",
    "/images%2feditions%2f2027%2fart.png",
    "/assets/editions2027-private-example.js",
    "/assets/editions2027-private-example.js.map",
    "/assets/editions2027-private-example.js?download=1",
    "/src/pages/Editions2027.tsx",
    "/src/pages/%45ditions2027.tsx?import",
    "/src/content/editions2027.ts",
    "/src/components/editions2027/CapabilityAtlas.tsx",
    "/src%2fcomponents%2feditions2027%2fProductShowcase.tsx",
    "/src/components/other/../editions2027/InteractiveHero.tsx",
    "/@fs/project/client/src/pages/Editions2027.tsx",
    "/@fs/project/client/src/content/editions2027.ts?raw",
    "/@fs/project/client/src%2fcomponents%2feditions2027%2fCapabilityAtlas.tsx",
    "/@fs/project/client/public/images/editions/2027/art.png",
  ])("protects private route or asset before the fallback: %s", async path => {
    const result = await send(path);
    expect(result.status).toBe(401);
    expect(result.body).not.toContain(PRIVATE);
    expectPrivateHeaders(result.headers);
  });

  it.each([
    "/images/editions/2027/art.png",
    "/assets/editions2027-private-example.js",
    "/assets/editions2027-private-example.js.map",
    "/src/pages/Editions2027.tsx",
  ])("serves authorized private content without caching: %s", async path => {
    const { cookie } = await login();
    const result = await send(path, { cookie });
    expect(result.status).toBe(200);
    expect(result.body).toBe(PRIVATE);
    expectPrivateHeaders(result.headers);
  });

  it.each([
    "/",
    "/editions",
    "/editions/2026",
    "/products/impetus",
    "/api/public",
    "/assets/public-example.js",
  ])("leaves public route unaffected: %s", async path => {
    const result = await send(path);
    expect(result.status).toBe(200);
    expect(result.body).toContain("PUBLIC_");
    expect(result.headers["x-robots-tag"]).toBeUndefined();
    expect(result.headers["cache-control"] || "").not.toContain("private");
  });
});
