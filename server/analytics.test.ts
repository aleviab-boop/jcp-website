import { afterEach, describe, expect, it, vi } from "vitest";
import { analyticsUrl, isAnalyticsPage } from "../client/src/lib/analytics";
import { loadEnv } from "vite";
import { fileURLToPath } from "node:url";

const confirmedMeasurementId = "G-FMV8PY3WHY";

afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); vi.resetModules(); });

describe("GA4 production tracking", () => {
  it("enables manual page views and uses the owner-confirmed fallback for the production stream", async () => {
    const env = loadEnv("production", fileURLToPath(new URL("..", import.meta.url)), "VITE_");
    expect(env.VITE_GA_MANUAL_PAGE_VIEWS).toBe("true");
    const { GA_MEASUREMENT_ID } = await import("../client/src/lib/analytics");
    expect(GA_MEASUREMENT_ID).toBe(confirmedMeasurementId);
  });
  it("uses a valid environment ID and safely falls back when the override is invalid", async () => {
    vi.stubEnv("VITE_GA4_MEASUREMENT_ID", "G-ABCDEF1234");
    expect((await import("../client/src/lib/analytics")).GA_MEASUREMENT_ID).toBe("G-ABCDEF1234");

    vi.resetModules();
    vi.stubEnv("VITE_GA4_MEASUREMENT_ID", "G-not-valid");
    expect((await import("../client/src/lib/analytics")).GA_MEASUREMENT_ID).toBe(confirmedMeasurementId);
  });
  it("tracks only public production pages", () => {
    expect(isAnalyticsPage("https://jiocommerce.io/products")).toBe(true);
    expect(isAnalyticsPage("https://www.jiocommerce.io/")).toBe(true);
    for (const url of ["http://localhost:3101/", "https://preview.jiocommerce.io/", "http://jiocommerce.io/", "https://jiocommerce.io/admin/approval", "https://jiocommerce.io/api/trpc", "https://jiocommerce.io/unsubscribe?email=a@b.com"]) expect(isAnalyticsPage(url)).toBe(false);
  });
  it("drops form parameters and fragments while retaining campaign attribution", () => {
    expect(analyticsUrl("https://jiocommerce.io/contact-us?email=person@example.com&token=secret&utm_source=newsletter#private", true)).toBe("https://jiocommerce.io/contact-us?utm_source=newsletter");
    expect(analyticsUrl("https://referrer.example/?email=x&utm_source=y")).toBe("https://referrer.example/");
  });
  it("disables an already-loaded tag on private navigation without waiting for metadata", async () => {
    const fakeWindow: Record<string, unknown> = { dataLayer: [] };
    vi.stubGlobal("window", fakeWindow);
    const { GA_MEASUREMENT_ID, setAnalyticsEnabledForUrl } = await import("../client/src/lib/analytics");

    expect(setAnalyticsEnabledForUrl("https://jiocommerce.io/admin/approval")).toBe(false);
    expect(fakeWindow[`ga-disable-${GA_MEASUREMENT_ID}`]).toBe(true);
    expect(setAnalyticsEnabledForUrl("https://jiocommerce.io/products")).toBe(true);
    expect(fakeWindow[`ga-disable-${GA_MEASUREMENT_ID}`]).toBe(false);
  });
  it("honors DNT and GPC without loading a tag or sending views", async () => {
    const scripts: unknown[] = [];
    const fakeWindow: Record<string, unknown> = { dataLayer: [] };
    const fakeNavigator: { doNotTrack?: string; globalPrivacyControl?: boolean } = { doNotTrack: "1" };
    vi.stubGlobal("window", fakeWindow);
    vi.stubGlobal("navigator", fakeNavigator);
    vi.stubGlobal("document", { createElement: () => ({}), head: { appendChild: (node: unknown) => scripts.push(node) } });
    const { GA_MEASUREMENT_ID, isAnalyticsOptedOut, setAnalyticsEnabledForUrl, trackPageView } = await import("../client/src/lib/analytics");

    expect(isAnalyticsOptedOut()).toBe(true);
    expect(setAnalyticsEnabledForUrl("https://jiocommerce.io/products")).toBe(false);
    trackPageView("https://jiocommerce.io/products", "Products", "");
    expect(fakeWindow[`ga-disable-${GA_MEASUREMENT_ID}`]).toBe(true);
    expect(fakeWindow.dataLayer).toEqual([]);
    expect(scripts).toEqual([]);

    fakeNavigator.doNotTrack = "0";
    fakeNavigator.globalPrivacyControl = true;
    expect(isAnalyticsOptedOut()).toBe(true);
  });
  it("configures the initial view once and updates context without duplicate manual events", async () => {
    vi.stubEnv("VITE_GA_MANUAL_PAGE_VIEWS", "false");
    const scripts: any[] = [];
    const fakeWindow = { dataLayer: [] as any[] };
    vi.stubGlobal("window", fakeWindow);
    vi.stubGlobal("document", { createElement: () => ({}), head: { appendChild: (node: any) => scripts.push(node) } });
    const { trackPageView } = await import("../client/src/lib/analytics");
    trackPageView("https://jiocommerce.io/", "Home", "https://search.example/?private=value");
    trackPageView("https://jiocommerce.io/", "Home", "");
    trackPageView("https://jiocommerce.io/products", "Products", "");
    trackPageView("https://jiocommerce.io/admin", "Admin", "");
    trackPageView("https://jiocommerce.io/", "Home", "");
    const calls = fakeWindow.dataLayer.map(args => Array.from(args));
    expect(scripts).toHaveLength(1);
    expect(scripts[0].src).toContain(confirmedMeasurementId);
    expect(calls.find(c => c[0] === "config")?.[2]).toMatchObject({ send_page_view: true });
    expect(calls.filter(c => c[0] === "event")).toHaveLength(0);
    const views = calls.filter(c => c[0] === "config");
    expect(views).toHaveLength(3);
    expect(views.slice(1).every(c => (c[2] as any).send_page_view === false)).toBe(true);
    expect(views.slice(1).every(c => (c[2] as any).update === true)).toBe(true);
    expect(views[0][2]).toMatchObject({ page_referrer: "https://search.example/" });
    expect(views[1][2]).toMatchObject({ page_location: "https://jiocommerce.io/products", page_referrer: "https://jiocommerce.io/" });
    expect(views[2][2]).toMatchObject({ page_referrer: "https://jiocommerce.io/products" });
  });
  it("emits one explicit view per public navigation in opted-in manual mode", async () => {
    vi.stubEnv("VITE_GA_MANUAL_PAGE_VIEWS", "true");
    const scripts: any[] = [];
    const fakeWindow = { dataLayer: [] as any[] };
    vi.stubGlobal("window", fakeWindow);
    vi.stubGlobal("document", { createElement: () => ({}), head: { appendChild: (node: any) => scripts.push(node) } });
    const { trackPageView, GA_MANUAL_PAGE_VIEWS } = await import("../client/src/lib/analytics");
    expect(GA_MANUAL_PAGE_VIEWS).toBe(true);
    trackPageView("https://jiocommerce.io/resources?email=private&utm_source=guide", "Ready resource title", "https://search.example/?token=secret");
    trackPageView("https://jiocommerce.io/resources?email=private&utm_source=guide", "Ready resource title", "");
    trackPageView("https://jiocommerce.io/blog/published-article", "Published article title", "");
    trackPageView("https://jiocommerce.io/admin?token=secret", "Private admin title", "");
    trackPageView("https://jiocommerce.io/blog/published-article", "Published article title", "");
    const calls = fakeWindow.dataLayer.map(args => Array.from(args));
    const views = calls.filter(call => call[0] === "event" && call[1] === "page_view");
    expect(views).toHaveLength(3);
    expect(scripts).toHaveLength(1);
    expect(calls.filter(call => call[0] === "config").every(call => (call[2] as any).send_page_view === false)).toBe(true);
    expect(views[0][2]).toMatchObject({ send_to: confirmedMeasurementId, page_title: "Ready resource title", page_location: "https://jiocommerce.io/resources?utm_source=guide", page_referrer: "https://search.example/" });
    expect(views[1][2]).toMatchObject({ page_title: "Published article title", page_location: "https://jiocommerce.io/blog/published-article" });
    expect(views[2][2]).toMatchObject({ page_location: "https://jiocommerce.io/blog/published-article", page_referrer: "https://jiocommerce.io/blog/published-article" });
    expect(JSON.stringify(calls)).not.toContain("secret");
    expect(JSON.stringify(calls)).not.toContain("Private admin title");
  });
  it("omits a private referrer on the first public document view", async () => {
    vi.stubEnv("VITE_GA_MANUAL_PAGE_VIEWS", "true");
    const fakeWindow = { dataLayer: [] as any[] };
    vi.stubGlobal("window", fakeWindow);
    vi.stubGlobal("document", { createElement: () => ({}), head: { appendChild: () => {} } });
    const { trackPageView } = await import("../client/src/lib/analytics");
    trackPageView("https://jiocommerce.io/resources", "Resources", "https://jiocommerce.io/admin?token=private");
    const calls = fakeWindow.dataLayer.map(args => Array.from(args));
    expect(calls.find(call => call[0] === "event")?.[2]).toMatchObject({ page_referrer: "" });
    expect(JSON.stringify(calls)).not.toContain("/admin");
    expect(JSON.stringify(calls)).not.toContain("private");
  });
  it("creates no tag or events for local preview", async () => {
    const appendChild = vi.fn();
    vi.stubGlobal("window", {});
    vi.stubGlobal("document", { head: { appendChild } });
    const { trackPageView } = await import("../client/src/lib/analytics");
    trackPageView("http://localhost:3101/", "Preview", "");
    expect(appendChild).not.toHaveBeenCalled();
    expect(window.dataLayer).toBeUndefined();
  });
});
