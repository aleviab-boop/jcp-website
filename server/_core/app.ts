import express, { type Express } from "express";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerAuthRoutes } from "./auth";
import { securityHeaders } from "./securityHeaders";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic } from "./static";
import { registerUploadRoutes } from "../routers/uploadRouter";
import { registerNewsletterTrackingRoute } from "../routers/newsletterTrackingRouter";
import { registerEditionsProxyRoutes } from "../routers/editionsProxyRouter";
import { registerStorageProxy } from "./storageProxy";
import { registerScheduledSyncRoutes } from "../routers/scheduledSyncRouter";
import { registerCronRoutes } from "./cron";
import { registerSeoRoutes } from "../services/seo";
import { editionsPreviewMedia } from "../services/editionsPreviewMedia";

type CreateAppOptions = {
  /** Directory holding the built client (index.html + assets). */
  staticDirectory?: string;
  /** Path to the built SSR entry (entry-server.js). */
  ssrEntry?: string;
  /** Dev only: attaches Vite middleware instead of serving the built client.
   *  Passed in by ./index.ts so the production bundle never includes Vite. */
  setupDev?: (app: Express) => Promise<void>;
};

/** Builds the Express app. Shared by the local server and the Vercel function. */
export async function createApp(options: CreateAppOptions = {}): Promise<Express> {
  const app = express();
  // Vercel and most hosts sit behind a proxy; trust it for protocol/IP.
  app.set("trust proxy", true);
  // Don't advertise the framework (VAPT ZAP-012); add security headers to every response.
  app.disable("x-powered-by");
  app.use(securityHeaders({ dev: Boolean(options.setupDev) }));
  // Canonical aliases and crawler documents precede static and Editions routes.
  registerSeoRoutes(app);
  // Email + password admin sign-in (before the generic body parsers).
  registerAuthRoutes(app);
  // JSON and form bodies are small; files go through /api/upload (multer,
  // after the admin check) so these stay tight (VAPT JCP-011).
  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ limit: "1mb", extended: true }));
  app.use(editionsPreviewMedia);
  // Older "/manus-storage/<key>" links redirect to Supabase Storage
  registerStorageProxy(app);
  // Image upload REST routes
  registerUploadRoutes(app);
  // Newsletter open-tracking pixel
  registerNewsletterTrackingRoute(app);
  // Editions proxy (serves Webflow pages under our domain)
  registerEditionsProxyRoutes(app);
  // Scheduled task ingestion endpoints
  registerScheduledSyncRoutes(app);
  // Vercel Cron entry point (replaces the in-process timers)
  registerCronRoutes(app);
  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );

  if (options.setupDev) {
    await options.setupDev(app);
  } else {
    serveStatic(app, options.staticDirectory, undefined, options.ssrEntry);
  }
  return app;
}
