import express from "express";
import { createCipheriv, createHmac, hkdfSync, randomBytes } from "node:crypto";
import { request, type IncomingHttpHeaders, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ENV } from "./_core/env";
import { registerEditionsPreviewAccess } from "./services/editionsPreviewAccess";
import { isEditionsPreviewStorageAlias } from "./services/editionsPreviewMedia";

vi.mock("./_core/env", () => ({
  ENV: {
    forgeApiUrl: "https://forge.example.test/api/",
    forgeApiKey: "test-only-forge-key",
  },
}));

const NOW = 1_800_000_000_000;
const SECRET = "test-only-media-cookie-secret";
const STORAGE_SECRET = "test-only-media-storage-jwt-secret";
const SIGNED_URL =
  "https://storage.example.test/private.png?signature=test-only";
const PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aO7sAAAAASUVORK5CYII=",
  "base64"
);
const ROUTES = [
  [
    "/images/editions/2027/commerce-unfolded.png",
    "editions2027-commerce-unfolded-encrypted-e1.bin",
  ],
  ["/images/editions/2027/jiomart-splash.png", "editions2027-jiomart-splash-encrypted-e1.bin"],
  [
    "/manus-storage/editions2027-commerce-unfolded-encrypted-e1.bin",
    "editions2027-commerce-unfolded-encrypted-e1.bin",
  ],
  ["/manus-storage/editions2027-jiomart-splash-encrypted-e1.bin", "editions2027-jiomart-splash-encrypted-e1.bin"],
  ["/api/editions/2027/media/commerce-unfolded", "editions2027-commerce-unfolded-encrypted-e1.bin"],
  ["/api/editions/2027/media/jiomart-splash", "editions2027-jiomart-splash-encrypted-e1.bin"],
];

function encryptedPayload(bytes = PNG) {
  const key = Buffer.from(
    hkdfSync(
      "sha256",
      Buffer.from(process.env.JWT_SECRET!),
      Buffer.from("jcp-editions-2027"),
      Buffer.from("preview-media-storage-v1"),
      32
    )
  );
  const nonce = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, nonce);
  const ciphertext = Buffer.concat([cipher.update(bytes), cipher.final()]);
  return Buffer.concat([
    Buffer.from("JCP27M1"),
    nonce,
    cipher.getAuthTag(),
    ciphertext,
  ]);
}

function signedCookie() {
  const expiry = String(NOW + 60_000);
  const signature = createHmac("sha256", SECRET)
    .update(`jcp_editions_2027:${expiry}`)
    .digest("hex");
  return `jcp_editions_2027=${expiry}.${signature}`;
}

function expectPrivate(headers: IncomingHttpHeaders) {
  expect(headers["cache-control"]).toBe("private, no-store");
  expect(headers["x-robots-tag"]).toBe("noindex, nofollow");
  expect(headers.vary).toContain("Cookie");
}

describe("Editions preview protected media HTTP boundary", () => {
  let server: Server;
  let port: number;
  const upstream = vi.fn<typeof fetch>();

  beforeEach(async () => {
    upstream.mockReset();
    vi.stubGlobal("fetch", upstream);
    vi.stubEnv("JWT_SECRET", STORAGE_SECRET);
    const app = express();
    registerEditionsPreviewAccess(app, { secret: SECRET, now: () => NOW });
    // Represents both the later generic storage proxy and static/HTML fallback.
    app.use((_req, res) => res.status(404).send("FALLBACK"));
    server = await new Promise<Server>((resolve, reject) => {
      const listening = app.listen(0, "127.0.0.1", () => resolve(listening));
      listening.once("error", reject);
    });
    port = (server.address() as AddressInfo).port;
  });

  afterEach(async () => {
    await new Promise<void>((resolve, reject) =>
      server.close(error => (error ? reject(error) : resolve()))
    );
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  function send(path: string, cookie?: string, method = "GET") {
    return new Promise<{
      status: number;
      headers: IncomingHttpHeaders;
      body: Buffer;
    }>((resolve, reject) => {
      const req = request(
        {
          hostname: "127.0.0.1",
          port,
          path,
          method,
          headers: cookie ? { Cookie: cookie } : {},
        },
        res => {
          const chunks: Buffer[] = [];
          res.on("data", chunk => chunks.push(Buffer.from(chunk)));
          res.on("end", () =>
            resolve({
              status: res.statusCode!,
              headers: res.headers,
              body: Buffer.concat(chunks),
            })
          );
        }
      );
      req.on("error", reject);
      req.end();
    });
  }

  function mockImage(payload = encryptedPayload()) {
    upstream
      .mockResolvedValueOnce(Response.json({ url: SIGNED_URL }))
      .mockResolvedValueOnce(new Response(payload));
  }

  it.each([
    "/editions/2027",
    ...ROUTES.map(([path]) => path),
    "/images%2feditions%2f2027%2fcommerce-unfolded.png",
    "/manus-storage%2feditions2027-commerce-unfolded-encrypted-e1.bin",
    "/MANUS-STORAGE/EDITIONS2027-JIOMART-SPLASH-ENCRYPTED-E1.BIN",
    "/manus-storage/other/../editions2027-jiomart-splash-encrypted-e1.bin",
    "/manus-storage/%65ditions2027-jiomart-splash-encrypted-e1.bin?download=1",
  ])("denies anonymous access without fetching: %s", async path => {
    const response = await send(path);
    expect(response.status).toBe(401);
    expect(response.headers.location).toBeUndefined();
    expectPrivate(response.headers);
    expect(upstream).not.toHaveBeenCalled();
  });

  it.each(ROUTES)(
    "decrypts authenticated ciphertext to exact original PNG bytes without redirect: %s",
    async (path, key) => {
      mockImage();
      const response = await send(
        `${path}?url=https://untrusted.example/`,
        signedCookie()
      );
      expect(response.status).toBe(200);
      expect(response.body).toEqual(PNG);
      expect(response.headers["content-type"]).toBe("image/png");
      expect(response.headers["x-content-type-options"]).toBe("nosniff");
      expect(response.headers["x-jcp-preview-media"]).toBe("authenticated-ciphertext-v1");
      expect(response.headers.location).toBeUndefined();
      expectPrivate(response.headers);
      const clientResponse =
        JSON.stringify(response.headers) + response.body.toString("latin1");
      for (const hidden of [
        SIGNED_URL,
        key,
        ENV.forgeApiKey,
        ENV.forgeApiUrl,
        SECRET,
        STORAGE_SECRET,
        signedCookie(),
        "JCP27M1",
      ])
        expect(clientResponse).not.toContain(hidden);
      expect(upstream).toHaveBeenCalledTimes(2);
      const [endpoint, options] = upstream.mock.calls[0];
      expect(String(endpoint)).toBe(
        `https://forge.example.test/api/v1/storage/presign/get?path=${key}`
      );
      expect(options?.headers).toEqual({
        Authorization: "Bearer test-only-forge-key",
      });
      expect(options?.signal).toBeInstanceOf(AbortSignal);
      expect(options?.redirect).toBe("error");
      expect(upstream.mock.calls[1]).toEqual([
        SIGNED_URL,
        { signal: expect.any(AbortSignal), redirect: "error" },
      ]);
    }
  );

  it.each([
    "modified magic",
    "modified nonce",
    "modified tag",
    "modified ciphertext",
    "truncated header",
    "truncated ciphertext",
    "missing format",
    "plaintext PNG",
  ])(
    "rejects untrusted storage payload without disclosure: %s",
    async failure => {
      const log = vi.spyOn(console, "error").mockImplementation(() => {});
      let payload = encryptedPayload();
      const offsets: Record<string, number | undefined> = {
        "modified magic": 0,
        "modified nonce": 7,
        "modified tag": 19,
        "modified ciphertext": 35,
      };
      const offset = offsets[failure];
      if (offset !== undefined) payload[offset] ^= 1;
      else if (failure === "truncated header")
        payload = payload.subarray(0, 34);
      else if (failure === "truncated ciphertext")
        payload = payload.subarray(0, -1);
      else if (failure === "missing format") payload = payload.subarray(7);
      else payload = PNG;
      mockImage(payload);
      const response = await send(ROUTES[0][0], signedCookie());
      expect(response.status).toBe(502);
      expect(response.body.toString()).toBe("Preview media unavailable");
      expect(response.headers.location).toBeUndefined();
      expect(response.headers["x-content-type-options"]).toBe("nosniff");
      expectPrivate(response.headers);
      const clientResponse =
        JSON.stringify(response.headers) + response.body.toString();
      for (const hidden of [
        SIGNED_URL,
        ENV.forgeApiKey,
        STORAGE_SECRET,
        signedCookie(),
      ])
        expect(clientResponse).not.toContain(hidden);
      expect(upstream).toHaveBeenCalledTimes(2);
      expect(log).not.toHaveBeenCalled();
    }
  );

  it("bounds both fetches with separate ten-second timeout signals", async () => {
    const timeout = vi.spyOn(AbortSignal, "timeout");
    mockImage();
    expect((await send(ROUTES[0][0], signedCookie())).status).toBe(200);
    expect(timeout.mock.calls).toEqual([[10_000], [10_000]]);
    expect(upstream.mock.calls[0][1]?.signal).not.toBe(
      upstream.mock.calls[1][1]?.signal
    );
  });

  it("supports authorized HEAD without returning bytes or a redirect", async () => {
    mockImage();
    const response = await send(ROUTES[2][0], signedCookie(), "HEAD");
    expect(response.status).toBe(200);
    expect(response.body.length).toBe(0);
    expect(response.headers["content-length"]).toBe(String(PNG.length));
    expect(response.headers.location).toBeUndefined();
    expectPrivate(response.headers);
  });

  it.each([
    "/images/editions/2027/art.png",
    "/images/editions/2027/unknown.png",
    "/images/editions/2027/commerce-unfolded.png/extra",
    "/images/editions/2027/../../untrusted.png",
    "/images/editions/2027/https%3A%2F%2Funtrusted.example%2Fimage.png",
    "/manus-storage/unlisted.png",
    "/manus-storage/editions2027-commerce-unfolded-encrypted-e1.bin.extra",
    "/public.png",
  ])("passes unknown media through without fetching: %s", async path => {
    const response = await send(path, signedCookie());
    expect(response.status).toBe(404);
    expect(response.body.toString()).toBe("FALLBACK");
    expect(upstream).not.toHaveBeenCalled();
  });

  it("rejects unsupported known-media methods without fetching", async () => {
    const response = await send(ROUTES[0][0], signedCookie(), "POST");
    expect(response.status).toBe(405);
    expect(response.headers.allow).toBe("GET, HEAD");
    expectPrivate(response.headers);
    expect(upstream).not.toHaveBeenCalled();
  });

  it.each([
    "presign HTTP error",
    "presign timeout",
    "presign invalid JSON",
    "missing signed URL",
    "non-HTTPS signed URL",
    "image HTTP error",
    "image timeout",
    "image read failure",
    "not a PNG",
  ])("fails closed with no sensitive output or logs: %s", async failure => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    if (failure === "presign HTTP error") {
      upstream.mockResolvedValueOnce(new Response(SIGNED_URL, { status: 403 }));
    } else if (failure === "presign timeout") {
      upstream.mockRejectedValueOnce(new Error(SIGNED_URL));
    } else if (failure === "presign invalid JSON") {
      upstream.mockResolvedValueOnce(new Response(SIGNED_URL));
    } else if (failure === "missing signed URL") {
      upstream.mockResolvedValueOnce(Response.json({}));
    } else if (failure === "non-HTTPS signed URL") {
      upstream.mockResolvedValueOnce(
        Response.json({ url: "http://untrusted.example/image.png" })
      );
    } else {
      upstream.mockResolvedValueOnce(Response.json({ url: SIGNED_URL }));
      if (failure === "image HTTP error") {
        upstream.mockResolvedValueOnce(
          new Response(SIGNED_URL, { status: 500 })
        );
      } else if (failure === "image timeout") {
        upstream.mockRejectedValueOnce(new Error(SIGNED_URL));
      } else if (failure === "image read failure") {
        const response = new Response(PNG);
        vi.spyOn(response, "arrayBuffer").mockRejectedValueOnce(
          new Error(SIGNED_URL)
        );
        upstream.mockResolvedValueOnce(response);
      } else {
        upstream.mockResolvedValueOnce(
          new Response(encryptedPayload(Buffer.from(SIGNED_URL)))
        );
      }
    }
    const response = await send(ROUTES[0][0], signedCookie());
    expect(response.status).toBe(502);
    expect(response.body.toString()).toBe("Preview media unavailable");
    expect(response.headers.location).toBeUndefined();
    expect(response.headers["x-content-type-options"]).toBe("nosniff");
    expectPrivate(response.headers);
    expect(upstream).toHaveBeenCalledTimes(
      failure.startsWith("presign") || failure.includes("signed URL") ? 1 : 2
    );
    expect(log).not.toHaveBeenCalled();
  });

  it.each([undefined, ""])(
    "fails closed without fetching when JWT_SECRET is %s",
    async value => {
      vi.stubEnv("JWT_SECRET", value);
      const response = await send(ROUTES[0][0], signedCookie());
      expect(response.status).toBe(502);
      expect(response.body.toString()).toBe("Preview media unavailable");
      expect(response.headers.location).toBeUndefined();
      expectPrivate(response.headers);
      expect(upstream).not.toHaveBeenCalled();
    }
  );

  it("fails closed without fetching when Forge configuration is absent", async () => {
    const key = ENV.forgeApiKey;
    ENV.forgeApiKey = "";
    try {
      const response = await send(ROUTES[3][0], signedCookie());
      expect(response.status).toBe(502);
      expect(response.body.toString()).toBe("Preview media unavailable");
      expectPrivate(response.headers);
      expect(upstream).not.toHaveBeenCalled();
    } finally {
      ENV.forgeApiKey = key;
    }
  });

  it("matches only the two fixed normalized storage aliases for the gate", () => {
    expect(isEditionsPreviewStorageAlias(ROUTES[2][0])).toBe(true);
    expect(isEditionsPreviewStorageAlias(ROUTES[3][0])).toBe(true);
    for (const path of [
      ROUTES[0][0],
      "/manus-storage/unknown.png",
      "https://untrusted.example/",
    ])
      expect(isEditionsPreviewStorageAlias(path)).toBe(false);
  });
});
