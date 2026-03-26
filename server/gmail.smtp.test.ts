import { describe, it, expect } from "vitest";
import nodemailer from "nodemailer";

describe("Gmail SMTP credentials", () => {
  it("should verify SMTP connection with GMAIL_USER and GMAIL_APP_PASSWORD", async () => {
    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;

    expect(user, "GMAIL_USER must be set").toBeTruthy();
    expect(pass, "GMAIL_APP_PASSWORD must be set").toBeTruthy();
    expect(pass!.length, "App Password must be 16 chars").toBe(16);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });

    await expect(transporter.verify()).resolves.toBe(true);
  }, 15000);
});
