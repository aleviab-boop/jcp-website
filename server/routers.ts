import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { sdk } from "./_core/sdk";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { contentRouter } from "./routers/contentRouter";
import { approvalRouter } from "./routers/approvalRouter";
import { automationRouter } from "./services/automation";
import { updateLogRouter } from "./routers/updateLogRouter";
import { trustedBrandsRouter } from "./routers/trustedBrandsRouter";
import { newsletterRouter } from "./routers/newsletterRouter";
import { demoRequestRouter } from "./routers/demoRequestRouter";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(async ({ ctx }) => {
      // Revoke the session server-side too, so a copied cookie stops working (VAPT JCP-116).
      try {
        await sdk.revokeRequestSession(ctx.req);
      } catch (error) {
        console.error("[Auth] Could not record sign-out", error);
      }
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),
  content: contentRouter,
  approval: approvalRouter,
  automation: automationRouter,
  updateLog: updateLogRouter,
  trustedBrands: trustedBrandsRouter,
  newsletter: newsletterRouter,
  demoRequest: demoRequestRouter,
});

export type AppRouter = typeof appRouter;
