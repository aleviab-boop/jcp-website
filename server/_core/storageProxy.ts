import type { Express } from "express";
import { ENV } from "./env";
import { storagePublicUrl } from "../storage";

// Older content links to "/manus-storage/<key>". Those files now live in the
// Supabase public bucket under the same key, so redirect there.
export function registerStorageProxy(app: Express) {
  app.get("/manus-storage/*", (req, res) => {
    const key = (req.params as Record<string, string>)[0];
    if (!key) {
      res.status(400).send("Missing storage key");
      return;
    }
    if (!ENV.supabaseUrl) {
      res.status(500).send("Storage not configured");
      return;
    }
    res.set("Cache-Control", "private, max-age=86400");
    res.redirect(308, storagePublicUrl(key));
  });
}
