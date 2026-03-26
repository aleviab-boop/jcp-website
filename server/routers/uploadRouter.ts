import { Router } from "express";
import type { Express } from "express";
import multer from "multer";
import { storagePut } from "../storage";
import { createContext } from "../_core/context";
import { parseNewsletterCsv } from "../services/newsletterSlackWatcher";
import { getDb } from "../db";
import { newsletterCampaigns } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (_req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml"];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error(`Unsupported file type: ${file.mimetype}`));
    }
  },
});

const csvUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (_req, file, cb) => {
    const allowed = ["text/csv", "application/vnd.ms-excel", "text/plain"];
    if (allowed.includes(file.mimetype) || file.originalname.endsWith(".csv")) {
      cb(null, true);
    } else {
      cb(new Error(`Unsupported file type: ${file.mimetype}. Only CSV files are accepted.`));
    }
  },
});

export function registerUploadRoutes(app: Express) {
  const uploadRouter = Router();

  // POST /api/upload/image — upload a single image to S3
  uploadRouter.post(
    "/image",
    upload.single("image"),
    async (req, res) => {
      try {
        // Basic auth check via session cookie
        const ctx = await createContext({ req, res } as any);
        if (!ctx.user) {
          res.status(401).json({ error: "Unauthorized" });
          return;
        }

        if (!req.file) {
          res.status(400).json({ error: "No file uploaded" });
          return;
        }

        const { originalname, mimetype, buffer } = req.file;
        const ext = originalname.split(".").pop() ?? "jpg";
        const timestamp = Date.now();
        const random = Math.random().toString(36).slice(2, 8);
        const key = `blog-images/${timestamp}-${random}.${ext}`;

        const { url } = await storagePut(key, buffer, mimetype);

        res.json({ url, key, name: originalname, size: buffer.length, type: mimetype });
      } catch (err: any) {
        console.error("[Upload] Error:", err);
        res.status(500).json({ error: err.message ?? "Upload failed" });
      }
    }
  );

  // POST /api/upload/featured — upload a featured image for a blog post
  uploadRouter.post(
    "/featured",
    upload.single("image"),
    async (req, res) => {
      try {
        const ctx = await createContext({ req, res } as any);
        if (!ctx.user) {
          res.status(401).json({ error: "Unauthorized" });
          return;
        }

        if (!req.file) {
          res.status(400).json({ error: "No file uploaded" });
          return;
        }

        const { originalname, mimetype, buffer } = req.file;
        const ext = originalname.split(".").pop() ?? "jpg";
        const timestamp = Date.now();
        const random = Math.random().toString(36).slice(2, 8);
        const key = `blog-featured/${timestamp}-${random}.${ext}`;

        const { url } = await storagePut(key, buffer, mimetype);

        res.json({ url, key, name: originalname, size: buffer.length, type: mimetype });
      } catch (err: any) {
        console.error("[Upload] Error:", err);
        res.status(500).json({ error: err.message ?? "Upload failed" });
      }
    }
  );

  // POST /api/upload/newsletter-csv — upload and parse a CSV file for a newsletter campaign
  uploadRouter.post(
    "/newsletter-csv",
    csvUpload.single("csv"),
    async (req, res) => {
      try {
        const ctx = await createContext({ req, res } as any);
        if (!ctx.user) {
          res.status(401).json({ error: "Unauthorized" });
          return;
        }

        if (!req.file) {
          res.status(400).json({ error: "No CSV file uploaded" });
          return;
        }

        const csvText = req.file.buffer.toString("utf-8");
        const campaignId = parseInt(req.body?.campaignId ?? "0");

        // Parse the CSV
        let metrics;
        try {
          metrics = parseNewsletterCsv(csvText);
        } catch (e: any) {
          res.status(400).json({ error: `CSV parse error: ${e.message}` });
          return;
        }

        // If campaignId provided, update the campaign
        if (campaignId > 0) {
          const db = await getDb();
          if (db) {
            const periodLabel = metrics.periodLabel || `Uploaded ${new Date().toLocaleDateString("en-GB", { month: "short", year: "numeric" })}`;
            const subject = `JCP Newsletter — ${periodLabel}`;
            await db
              .update(newsletterCampaigns)
              .set({
                parsedData: metrics as unknown as Record<string, unknown>,
                periodLabel,
                subject,
                status: "draft",
              })
              .where(eq(newsletterCampaigns.id, campaignId));
          }
        }

        res.json({
          ok: true,
          metrics,
          subject: `JCP Newsletter — ${metrics.periodLabel || "Performance Summary"}`,
          periodLabel: metrics.periodLabel,
          fileName: req.file.originalname,
        });
      } catch (err: any) {
        console.error("[Upload] CSV error:", err);
        res.status(500).json({ error: err.message ?? "CSV upload failed" });
      }
    }
  );

  app.use("/api/upload", uploadRouter);
}
