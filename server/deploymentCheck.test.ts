import { afterAll, beforeAll, describe, expect, it } from "vitest";
import express from "express";
import { readFileSync } from "node:fs";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import path from "node:path";

const publicDirectory = path.resolve(import.meta.dirname, "../client/public");
const marker = {
  purpose: "JCP repository and website deployment verification",
  testId: "jcp-sync-publish-2026-10-28-a",
  createdAt: "2026-10-28T08:53:00Z",
};

let server: Server;
let baseUrl: string;

beforeAll(async () => {
  const app = express();
  app.use(express.static(publicDirectory));
  await new Promise<void>((resolve) => {
    server = app.listen(0, "127.0.0.1", resolve);
  });
  const address = server.address() as AddressInfo;
  baseUrl = `http://127.0.0.1:${address.port}`;
});

afterAll(async () => {
  if (server) {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});

describe("Deployment verification marker", () => {
  it("contains only the expected public deployment metadata", () => {
    const source = readFileSync(path.join(publicDirectory, "deployment-check.json"), "utf8");
    expect(JSON.parse(source)).toEqual(marker);
    expect(new Date(marker.createdAt).toISOString()).toBe(marker.createdAt.replace("Z", ".000Z"));
  });

  it("is served as JSON over the production static-file mechanism", async () => {
    const response = await fetch(`${baseUrl}/deployment-check.json`);
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toMatch(/^application\/json/);
    expect(await response.json()).toEqual(marker);
  });

  it("can be verified with a cache-busting query without changing its contents", async () => {
    const response = await fetch(`${baseUrl}/deployment-check.json?check=${marker.testId}`);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(marker);
  });
});
