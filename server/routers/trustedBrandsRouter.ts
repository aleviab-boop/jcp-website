import { z } from "zod";
import { eq, asc, sql } from "drizzle-orm";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { trustedBrands } from "../../drizzle/schema";
import { TRPCError } from "@trpc/server";

export const trustedBrandsRouter = router({
  // Public: list all active brands ordered by displayOrder
  list: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];
    return db
      .select()
      .from(trustedBrands)
      .where(sql`${trustedBrands.isActive} = true`)
      .orderBy(asc(trustedBrands.displayOrder));
  }),

  // Admin: list all brands including inactive
  listAll: protectedProcedure.query(async ({ ctx }) => {
    if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
    const db = await getDb();
    if (!db) return [];
    return db.select().from(trustedBrands).orderBy(asc(trustedBrands.displayOrder));
  }),

  // Admin: upsert a brand
  upsert: protectedProcedure
    .input(
      z.object({
        id: z.number().optional(),
        name: z.string().min(1).max(255),
        logoUrl: z.string().url().optional().nullable(),
        websiteUrl: z.string().url().optional().nullable(),
        displayOrder: z.number().int().default(0),
        isActive: z.boolean().default(true),
      })
    )
    .mutation(async ({ ctx, input }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      const { id, ...data } = input;
      if (id) {
        await db.update(trustedBrands).set(data).where(eq(trustedBrands.id, id));
        return { id };
      } else {
        const [result] = await db.insert(trustedBrands).values(data).returning({ id: trustedBrands.id });
        return { id: result.id };
      }
    }),

  // Admin: delete a brand
  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      await db.delete(trustedBrands).where(eq(trustedBrands.id, input.id));
      return { success: true };
    }),

  // Admin: toggle active state
  toggleActive: protectedProcedure
    .input(z.object({ id: z.number(), isActive: z.boolean() }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.user.role !== "admin") throw new TRPCError({ code: "FORBIDDEN" });
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      await db
        .update(trustedBrands)
        .set({ isActive: input.isActive })
        .where(eq(trustedBrands.id, input.id));
      return { success: true };
    }),
});
