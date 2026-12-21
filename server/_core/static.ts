import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { pathToFileURL } from "node:url";
import { sendSeoHtml, type PageRenderer } from "../services/seo";

// Production static + SSR serving. Kept apart from ./vite so the production
// bundle never pulls in Vite itself.
export function serveStatic(
  app: Express,
  staticDirectory?: string,
  pageRenderer?: PageRenderer,
  ssrEntry?: string
) {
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
  const entryPath = ssrEntry ?? (staticDirectory ? undefined : path.resolve(distPath, "../ssr/entry-server.js"));
  const renderPage = pageRenderer ?? (!entryPath ? undefined : async (url: string) => {
    entry ??= import(pathToFileURL(entryPath).href);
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
