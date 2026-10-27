import express, { type Express } from "express";
import fs from "fs";
import { type Server } from "http";
import { nanoid } from "nanoid";
import path from "path";
import { pathToFileURL } from "node:url";
import { createServer as createViteServer } from "vite";
import viteConfig from "../../vite.config";
import { sendSeoHtml, type PageRenderer } from "../services/seo";

export async function setupVite(app: Express, server: Server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true as const,
  };

  const vite = await createViteServer({
    ...viteConfig,
    configFile: false,
    server: serverOptions,
    appType: "custom",
  });

  app.use(vite.middlewares);
  app.use(async (req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") return res.status(404).end();
    if (req.path.startsWith("/api/") || (path.extname(req.path) && !/^\/(blog|landing)\/[^/]+\/?$/.test(req.path))) return res.status(404).end();
    const url = req.originalUrl;

    try {
      const clientTemplate = path.resolve(
        import.meta.dirname,
        "../..",
        "client",
        "index.html"
      );

      // always reload the index.html file from disk incase it changes
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      await sendSeoHtml(req, res, page, async url => {
        const entry = await vite.ssrLoadModule("/src/entry-server.tsx");
        return entry.render(url);
      });
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });
}

export function serveStatic(app: Express, staticDirectory?: string, pageRenderer?: PageRenderer) {
  const distPath = staticDirectory ?? (
    process.env.NODE_ENV === "development"
      ? path.resolve(import.meta.dirname, "../..", "dist", "public")
      : path.resolve(import.meta.dirname, "public"));
  if (!fs.existsSync(distPath)) {
    console.error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }

  // Custom static directories are used by isolated HTTP tests. Production always
  // loads the independently built React server bundle alongside dist/public.
  let entry: Promise<{ render: PageRenderer }> | undefined;
  const renderPage = pageRenderer ?? (staticDirectory ? undefined : async (url: string) => {
    entry ??= import(pathToFileURL(path.resolve(distPath, "../ssr/entry-server.js")).href);
    return (await entry!).render(url);
  });

  // index:false ensures the homepage receives the same metadata as other pages.
  app.use(express.static(distPath, { index: false, redirect: false }));

  app.use(async (req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") return res.status(404).end();
    // Missing files and API endpoints must never return a successful HTML shell.
    if (req.path.startsWith("/api/") || (path.extname(req.path) && !/^\/(blog|landing)\/[^/]+\/?$/.test(req.path))) return res.status(404).end();
    try {
      const template = await fs.promises.readFile(path.resolve(distPath, "index.html"), "utf8");
      await sendSeoHtml(req, res, template, renderPage);
    } catch (error) { next(error); }
  });
}
