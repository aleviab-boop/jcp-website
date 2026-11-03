import "dotenv/config";
import express from "express";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";
import { registerUploadRoutes } from "../routers/uploadRouter";
import { registerNewsletterTrackingRoute } from "../routers/newsletterTrackingRouter";
import { registerEditionsProxyRoutes, warmEditionsCache } from "../routers/editionsProxyRouter";
import { registerStorageProxy } from "./storageProxy";
import { registerScheduledSyncRoutes } from "../routers/scheduledSyncRouter";
import { registerSeoRoutes } from "../services/seo";
import { registerEditionsPreviewAccess } from "../services/editionsPreviewAccess";

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  const app = express();
  const server = createServer(app);
  // Canonical aliases and crawler documents precede static and Editions routes.
  registerSeoRoutes(app);
  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  registerEditionsPreviewAccess(app);
  // Storage proxy for /manus-storage/* paths
  registerStorageProxy(app);
  // OAuth callback under /api/oauth/callback
  registerOAuthRoutes(app);
  // Image upload REST routes
  registerUploadRoutes(app);
  // Newsletter open-tracking pixel
  registerNewsletterTrackingRoute(app);
  // Editions proxy (serves Webflow pages under our domain)
  registerEditionsProxyRoutes(app);
  // Scheduled task ingestion endpoints
  registerScheduledSyncRoutes(app);
  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);

  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
    // Warm the editions cache after server starts
    warmEditionsCache();
  });
}

startServer().catch(console.error);
