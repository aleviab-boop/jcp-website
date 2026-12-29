import type { NextFunction, Request, Response } from "express";
import type { User } from "../../drizzle/schema";
import { sdk } from "./sdk";

/**
 * Express middleware for REST routes that only admins may use. It runs before
 * any body or multipart parsing, so anonymous and non-admin requests are
 * rejected without their uploads being read (VAPT JCP-010, JCP-011).
 */
export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  let user: User | null = null;
  try {
    user = await sdk.authenticateRequest(req);
  } catch {
    user = null;
  }
  if (!user) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  if (user.role !== "admin") {
    res.status(403).json({ error: "Admin access required" });
    return;
  }
  res.locals.user = user;
  next();
}
