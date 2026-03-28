/**
 * Demo Request tRPC Router
 * Public procedure to capture "Request a Demo" form submissions.
 */

import { z } from "zod";
import { router, publicProcedure, protectedProcedure } from "../_core/trpc";
import { TRPCError } from "@trpc/server";
import { getDb } from "../db";
import { demoRequests } from "../../drizzle/schema";
import { desc, eq } from "drizzle-orm";
import { notifyOwner } from "../_core/notification";

export const demoRequestRouter = router({
  /**
   * Submit a demo request — open to all visitors.
   */
  submit: publicProcedure
    .input(
      z.object({
        name: z.string().min(1).max(255),
        email: z.string().email().max(320),
        company: z.string().min(1).max(255),
        phone: z.string().max(32).optional(),
        message: z.string().max(2000).optional(),
        source: z.string().max(128).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

      await db.insert(demoRequests).values({
        name: input.name,
        email: input.email,
        company: input.company,
        phone: input.phone,
        message: input.message,
        source: input.source ?? "website",
      });

      // Notify the site owner
      await notifyOwner({
        title: `New Demo Request from ${input.company}`,
        content: `**${input.name}** (${input.email}) from **${input.company}** has requested a demo.\n\nPhone: ${input.phone ?? "—"}\n\nMessage: ${input.message ?? "—"}`,
      }).catch(() => {/* non-critical */});

      return { success: true };
    }),

  /**
   * List all demo requests — admin only.
   */
  list: protectedProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

    return db
      .select()
      .from(demoRequests)
      .orderBy(desc(demoRequests.createdAt));
  }),

  /**
   * Update status of a demo request — admin only.
   */
  updateStatus: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        status: z.enum(["new", "contacted", "qualified", "closed"]),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB not available" });

      await db
        .update(demoRequests)
        .set({ status: input.status })
        .where(eq(demoRequests.id, input.id));

      return { success: true };
    }),
});
