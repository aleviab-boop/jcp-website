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
import nodemailer from "nodemailer";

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

      // Send email notification to jcp@gofynd.com via Gmail SMTP
      try {
        const gmailUser = process.env.GMAIL_USER;
        const gmailPass = process.env.GMAIL_APP_PASSWORD;
        if (gmailUser && gmailPass) {
          const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: { user: gmailUser, pass: gmailPass },
          });

          const interestLabel = input.source === "contact-page" ? "Contact Form" : "Demo Request";

          await transporter.sendMail({
            from: `"JCP Website" <${gmailUser}>`,
            to: "jcp@gofynd.com",
            replyTo: input.email,
            subject: `New ${interestLabel}: ${input.name} from ${input.company}`,
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background: linear-gradient(135deg, #0057FF, #6B6BFF); padding: 24px 32px; border-radius: 12px 12px 0 0;">
                  <h1 style="color: #fff; margin: 0; font-size: 20px;">New ${interestLabel}</h1>
                  <p style="color: rgba(255,255,255,0.8); margin: 4px 0 0; font-size: 14px;">from Jio Commerce Platform website</p>
                </div>
                <div style="background: #f9fafb; padding: 24px 32px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px;">
                  <table style="width: 100%; border-collapse: collapse;">
                    <tr><td style="padding: 8px 0; color: #6b7280; font-size: 14px; width: 120px;">Name</td><td style="padding: 8px 0; font-size: 14px; font-weight: 600;">${input.name}</td></tr>
                    <tr><td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Email</td><td style="padding: 8px 0; font-size: 14px;"><a href="mailto:${input.email}" style="color: #0057FF;">${input.email}</a></td></tr>
                    <tr><td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Company</td><td style="padding: 8px 0; font-size: 14px; font-weight: 600;">${input.company}</td></tr>
                    <tr><td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Phone</td><td style="padding: 8px 0; font-size: 14px;">${input.phone || "Not provided"}</td></tr>
                    <tr><td style="padding: 8px 0; color: #6b7280; font-size: 14px; vertical-align: top;">Message</td><td style="padding: 8px 0; font-size: 14px;">${input.message || "No message"}</td></tr>
                  </table>
                  <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
                  <p style="color: #9ca3af; font-size: 12px; margin: 0;">You can reply directly to this email to respond to ${input.name}.</p>
                </div>
              </div>
            `,
          });
        }
      } catch (emailErr) {
        console.error("[DemoRequest] Email send failed:", emailErr);
        // Non-critical: form submission still succeeds even if email fails
      }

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
