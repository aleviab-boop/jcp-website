import { describe, expect, it } from "vitest";
import { vercelAnalyticsBeforeSend } from "../client/src/lib/vercelAnalytics";

const view = (url: string) => ({ type: "pageview" as const, url });

describe("Vercel Web Analytics privacy filter", () => {
  it("keeps public pages but strips query strings and fragments", () => {
    expect(vercelAnalyticsBeforeSend(view("https://jiocommerce.io/blog/post?email=a@b.c#top"))).toEqual(
      view("https://jiocommerce.io/blog/post"),
    );
  });

  it.each(["/admin", "/admin/approval", "/login?next=/admin", "/api/trpc/x", "/unsubscribe/abc"])(
    "drops private page %s",
    (path) => {
      expect(vercelAnalyticsBeforeSend(view(`https://jiocommerce.io${path}`))).toBeNull();
    },
  );

  it("does not treat look-alike public paths as private", () => {
    expect(vercelAnalyticsBeforeSend(view("https://jiocommerce.io/administration-guide"))).not.toBeNull();
  });
});
