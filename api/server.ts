/**
 * Vercel Serverless Adapter
 *
 * This file wraps the Express app as a Vercel serverless function.
 * All /api/* requests are routed here via vercel.json rewrites.
 *
 * NOTE: Vercel serverless functions are stateless — each invocation is
 * independent. Features that rely on persistent in-memory state (e.g.
 * node-cron scheduled jobs) will NOT work in this environment. Consider
 * using Vercel Cron Jobs (vercel.json "crons") or an external scheduler
 * (e.g. Railway, Render) for those use cases.
 */

import "dotenv/config";
import express from "express";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "../server/_core/oauth";
import { appRouter } from "../server/routers";
import { createContext } from "../server/_core/context";
import { registerUploadRoutes } from "../server/routers/uploadRouter";
import { registerNewsletterTrackingRoute } from "../server/routers/newsletterTrackingRouter";

const app = express();

// Body parser
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// OAuth callback
registerOAuthRoutes(app);

// File upload routes
registerUploadRoutes(app);

// Newsletter tracking pixel
registerNewsletterTrackingRoute(app);

// tRPC API
app.use(
  "/api/trpc",
  createExpressMiddleware({
    router: appRouter,
    createContext,
  })
);

export default app;
