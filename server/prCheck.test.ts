import { afterAll, beforeAll, describe, expect, it } from "vitest";
import express from "express";
import { readFileSync } from "node:fs";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import path from "node:path";

const publicDirectory = path.resolve(import.meta.dirname, "../client/public");
const expectedMarker = {
  purpose: "JCP pull-request merge and deployment verification",
  testId: "jcp-pr-test-2026-10-28-a",
  repository: "aleviab-boop/jcp-website",
  targetBranch: "main",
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

describe("Small pull-request verification marker", () => {
  it("contains only the exact public test metadata", () => {
    const source = readFileSync(path.join(publicDirectory, "pr-check.json"), "utf8");
    expect(JSON.parse(source)).toEqual(expectedMarker);
  });

  it("is served as JSON through the website's static-file mechanism", async () => {
    const response = await fetch(`${baseUrl}/pr-check.json`);
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toMatch(/^application\/json/);
    expect(await response.json()).toEqual(expectedMarker);
  });

  it("can be checked with a cache-busting query without changing the marker", async () => {
    const response = await fetch(`${baseUrl}/pr-check.json?check=${expectedMarker.testId}`);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(expectedMarker);
  });
});
