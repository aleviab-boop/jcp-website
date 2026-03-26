import { Router } from "express";
import type { Express } from "express";
import multer from "multer";
import { storagePut } from "../storage";
import { createContext } from "../_core/context";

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

  app.use("/api/upload", uploadRouter);
}
