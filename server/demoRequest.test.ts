/**
 * Tests for the demoRequest tRPC router.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";

// ── Minimal mocks ─────────────────────────────────────────────────────────────

const mockInsert = vi.fn().mockResolvedValue(undefined);
const mockDb = {
  insert: vi.fn(() => ({ values: mockInsert })),
};

vi.mock("../server/db", () => ({
  getDb: vi.fn().mockResolvedValue(mockDb),
}));

vi.mock("../server/_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

// ── Helpers ───────────────────────────────────────────────────────────────────

async function callSubmit(input: Record<string, unknown>) {
  const { demoRequestRouter } = await import("../server/routers/demoRequestRouter");
  const procedure = (demoRequestRouter as any)._def.procedures.submit;
  return procedure._def.resolver({ input, ctx: {} });
}

// ── Tests ─────────────────────────────────────────────────────────────────────

describe("demoRequest.submit", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockDb.insert.mockReturnValue({ values: mockInsert });
  });

  it("returns { success: true } for a valid submission", async () => {
    const result = await callSubmit({
      name: "Priya Sharma",
      email: "priya@example.com",
      company: "Acme Retail",
    });
    expect(result).toEqual({ success: true });
  });

  it("calls db.insert with the correct values", async () => {
    await callSubmit({
      name: "Rahul M",
      email: "rahul@brand.io",
      company: "Brand Co",
      phone: "+91 9876543210",
      message: "Show me the OMS",
    });
    expect(mockDb.insert).toHaveBeenCalled();
    expect(mockInsert).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Rahul M",
        email: "rahul@brand.io",
        company: "Brand Co",
        phone: "+91 9876543210",
        message: "Show me the OMS",
      })
    );
  });

  it("uses 'website' as default source when not provided", async () => {
    await callSubmit({
      name: "Anita K",
      email: "anita@store.com",
      company: "Store Ltd",
    });
    expect(mockInsert).toHaveBeenCalledWith(
      expect.objectContaining({ source: "website" })
    );
  });
});
