import type { IncomingMessage, ServerResponse } from "http";
import path from "path";
import { createApp } from "./_core/app";

// Vercel function entry. scripts/build-vercel.mjs bundles this file into
// .vercel/output/functions/index.func/index.mjs and copies the built client
// (public/) and SSR bundle (ssr/) next to it.
const here = import.meta.dirname;
const appPromise = createApp({
  staticDirectory: path.join(here, "public"),
  ssrEntry: path.join(here, "ssr", "entry-server.js"),
});

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const app = await appPromise;
  app(req as any, res as any);
}
