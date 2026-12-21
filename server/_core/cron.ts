import type { Express, Request, Response } from "express";
import { timingSafeEqual } from "crypto";
import { ENV } from "./env";
import { runCronDaily } from "../services/dailyScheduler";

function authorized(req: Request) {
  if (!ENV.cronSecret) return false;
  const expected = Buffer.from(`Bearer ${ENV.cronSecret}`);
  const actual = Buffer.from(req.headers.authorization ?? "");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

// Vercel Cron calls GET /api/cron/daily with "Authorization: Bearer $CRON_SECRET"
// (schedule in vercel.json).
export function registerCronRoutes(app: Express) {
  app.get("/api/cron/daily", async (req: Request, res: Response) => {
    if (!authorized(req)) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }
    try {
      res.json({ ok: true, ...(await runCronDaily()) });
    } catch (error) {
      console.error("[Cron] Daily run failed:", error);
      res.status(500).json({ ok: false });
    }
  });
}
