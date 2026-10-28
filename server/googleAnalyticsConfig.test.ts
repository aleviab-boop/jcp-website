import { describe, expect, it } from "vitest";
import { parseGa4MeasurementId } from "../shared/googleAnalytics";

// This is a public browser measurement ID, not an authentication credential.
const confirmedMeasurementId = "G-FMV8PY3WHY";

describe("Owner-confirmed GA4 configuration", () => {
  it("has the confirmed, valid public measurement ID in deployed project configuration", () => {
    expect(parseGa4MeasurementId(process.env.VITE_GA4_MEASUREMENT_ID)).toBe(confirmedMeasurementId);
  });

  it.each([undefined, null, "", "UA-1234", "G-bad", "<script>alert(1)</script>", "G-ABC\";alert(1)//"])("rejects invalid or injectable IDs: %s", (id) => {
    expect(parseGa4MeasurementId(id)).toBeNull();
  });

  it("accepts the supplied measurement ID and trims whitespace", () => {
    expect(parseGa4MeasurementId(` ${confirmedMeasurementId} `)).toBe(confirmedMeasurementId);
  });

  it("can fetch Google's tag library for the confirmed ID without sending an analytics event", async () => {
    const id = parseGa4MeasurementId(process.env.VITE_GA4_MEASUREMENT_ID);
    expect(id).toBe(confirmedMeasurementId);
    const response = await fetch(`https://www.googletagmanager.com/gtag/js?id=${id}`, {
      signal: AbortSignal.timeout(20000),
    });
    expect(response.ok).toBe(true);
    expect(response.headers.get("content-type")).toMatch(/javascript/);
    expect((await response.text()).length).toBeGreaterThan(1000);
  }, 25000);
});
