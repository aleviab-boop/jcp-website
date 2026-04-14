import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock nodemailer
const mockSendMail = vi.fn().mockResolvedValue({ messageId: "test-id" });
const mockCreateTransport = vi.fn().mockReturnValue({ sendMail: mockSendMail });
vi.mock("nodemailer", () => ({
  default: { createTransport: (...args: any[]) => mockCreateTransport(...args) },
}));

// Mock DB
const mockInsert = vi.fn().mockReturnValue({ values: vi.fn().mockResolvedValue(undefined) });
vi.mock("./db", () => ({
  getDb: vi.fn().mockResolvedValue({
    insert: (...args: any[]) => mockInsert(...args),
  }),
}));

// Mock notifyOwner
vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

describe("demoRequestRouter.submit email sending", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.GMAIL_USER = "test@gmail.com";
    process.env.GMAIL_APP_PASSWORD = "1234567890123456";
  });

  it("should create Gmail SMTP transport with correct credentials", async () => {
    // Dynamically import the router after mocks are set up
    const { demoRequestRouter } = await import("./routers/demoRequestRouter");
    const caller = demoRequestRouter.createCaller({} as any);

    await caller.submit({
      name: "Test User",
      email: "test@example.com",
      company: "Test Corp",
      phone: "+91 98765 43210",
      message: "Test message",
      source: "contact-page",
    });

    // Verify SMTP transport was created with Gmail credentials
    expect(mockCreateTransport).toHaveBeenCalledWith({
      service: "gmail",
      auth: { user: "test@gmail.com", pass: "1234567890123456" },
    });

    // Verify email was sent to jcp@gofynd.com
    expect(mockSendMail).toHaveBeenCalledTimes(1);
    const emailCall = mockSendMail.mock.calls[0][0];
    expect(emailCall.to).toBe("jcp@gofynd.com");
    expect(emailCall.replyTo).toBe("test@example.com");
    expect(emailCall.subject).toContain("Test User");
    expect(emailCall.subject).toContain("Test Corp");
    expect(emailCall.subject).toContain("Contact Form"); // source=contact-page
    expect(emailCall.html).toContain("Test User");
    expect(emailCall.html).toContain("test@example.com");
    expect(emailCall.html).toContain("Test Corp");
  });

  it("should label demo requests differently from contact form submissions", async () => {
    const { demoRequestRouter } = await import("./routers/demoRequestRouter");
    const caller = demoRequestRouter.createCaller({} as any);

    await caller.submit({
      name: "Demo User",
      email: "demo@example.com",
      company: "Demo Corp",
      source: "website", // not contact-page
    });

    const emailCall = mockSendMail.mock.calls[0][0];
    expect(emailCall.subject).toContain("Demo Request"); // not "Contact Form"
  });

  it("should succeed even if email sending fails", async () => {
    mockSendMail.mockRejectedValueOnce(new Error("SMTP error"));

    const { demoRequestRouter } = await import("./routers/demoRequestRouter");
    const caller = demoRequestRouter.createCaller({} as any);

    const result = await caller.submit({
      name: "Fail User",
      email: "fail@example.com",
      company: "Fail Corp",
    });

    // Form submission should still succeed
    expect(result.success).toBe(true);
  });
});
