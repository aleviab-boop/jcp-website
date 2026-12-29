import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// These used to be callable by anyone; they must now require an admin.
function caller(role?: "user" | "admin") {
  const ctx = {
    user: role ? ({ id: 1, openId: "email:test@example.test", role } as TrpcContext["user"]) : null,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  } as TrpcContext;
  return appRouter.createCaller(ctx);
}

describe("content generation actions are admin-only", () => {
  const actions = [
    (c: ReturnType<typeof caller>) => c.content.triggerBlogGeneration({ count: 1, autoPublish: false }),
    (c: ReturnType<typeof caller>) => c.content.triggerContentRefresh(),
    (c: ReturnType<typeof caller>) => c.content.triggerBlogRefresh(),
    (c: ReturnType<typeof caller>) => c.content.generateSectionImages({ slug: "x" }),
  ];

  it.each(actions.map((run, i) => [i, run] as const))("action %i rejects anonymous visitors", async (_i, run) => {
    // Signed-out callers are told to sign in; signed-in non-admins are forbidden.
    await expect(run(caller())).rejects.toMatchObject({ code: "UNAUTHORIZED" });
  });

  it.each(actions.map((run, i) => [i, run] as const))("action %i rejects signed-in non-admins", async (_i, run) => {
    await expect(run(caller("user"))).rejects.toMatchObject({ code: "FORBIDDEN" });
  });
});
