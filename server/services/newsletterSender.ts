/**
 * Newsletter Email Sender
 * Sends newsletters via Gmail SMTP using nodemailer.
 * Requires GMAIL_USER and GMAIL_APP_PASSWORD environment variables.
 *
 * Each recipient gets a unique tracking token embedded as a 1×1 pixel in their email.
 * Opens are recorded by the /api/newsletter/track/:token endpoint.
 */

import nodemailer from "nodemailer";
import crypto from "crypto";
import { getDb } from "../db";
import {
  newsletterSubscribers,
  newsletterCampaigns,
  newsletterSendLog,
} from "../../drizzle/schema";
import { eq, and } from "drizzle-orm";
import { generateNewsletterHtml } from "./newsletterEmailTemplate";
import type { PlatformHighlightData } from "./newsletterEmailTemplate";
import type { PerformanceMetrics } from "./newsletterSlackWatcher";
import { getNextHighlight, markHighlightUsed } from "./platformHighlights";

const GMAIL_USER = process.env.GMAIL_USER;
const GMAIL_APP_PASSWORD = process.env.GMAIL_APP_PASSWORD;
const SITE_URL = process.env.VITE_SITE_URL ?? "https://jiocommerce.io";

// ─── Helpers ───────────────────────────────────────────────────────────────────

function generateTrackingToken(): string {
  return crypto.randomBytes(24).toString("hex");
}

function trackingPixelUrl(token: string): string {
  return `${SITE_URL}/api/newsletter/track/${token}`;
}

// ─── Transporter ───────────────────────────────────────────────────────────────

function createTransporter() {
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    throw new Error(
      "Gmail credentials not configured. Set GMAIL_USER and GMAIL_APP_PASSWORD environment variables."
    );
  }
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: GMAIL_USER,
      pass: GMAIL_APP_PASSWORD,
    },
  });
}

// ─── Send Single Email ─────────────────────────────────────────────────────────

export async function sendNewsletterEmail(
  to: string,
  subject: string,
  html: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const transporter = createTransporter();
    await transporter.sendMail({
      from: `"JioCommerce Platform" <${GMAIL_USER}>`,
      to,
      subject,
      html,
    });
    return { success: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`[NewsletterSender] Failed to send to ${to}:`, message);
    return { success: false, error: message };
  }
}

// ─── Send Campaign ─────────────────────────────────────────────────────────────

export async function sendCampaign(
  campaignId: number,
  testEmail?: string
): Promise<{
  sent: number;
  failed: number;
  skipped: number;
  errors: string[];
}> {
  const db = await getDb();
  if (!db) return { sent: 0, failed: 0, skipped: 0, errors: ["DB not available"] };

  const errors: string[] = [];
  let sent = 0;
  let failed = 0;
  let skipped = 0;

  // Load campaign
  const [campaign] = await db
    .select()
    .from(newsletterCampaigns)
    .where(eq(newsletterCampaigns.id, campaignId))
    .limit(1);

  if (!campaign) {
    return { sent: 0, failed: 0, skipped: 0, errors: [`Campaign ${campaignId} not found`] };
  }

  // parsedData may be null for placeholder campaigns — template handles null gracefully
  const metrics = (campaign.parsedData ?? null) as unknown as PerformanceMetrics | null;

  // Determine recipients
  let recipients: Array<{ id: number; email: string; unsubscribeToken: string }>;

  if (testEmail) {
    // Test mode: send only to the test email (no DB log, no tracking)
    recipients = [{ id: 0, email: testEmail, unsubscribeToken: "test" }];
  } else {
    // Production mode: all active subscribers
    recipients = await db
      .select({
        id: newsletterSubscribers.id,
        email: newsletterSubscribers.email,
        unsubscribeToken: newsletterSubscribers.unsubscribeToken,
      })
      .from(newsletterSubscribers)
      .where(eq(newsletterSubscribers.isActive, true));
  }

  if (recipients.length === 0) {
    return { sent: 0, failed: 0, skipped: 0, errors: ["No active subscribers found"] };
  }

  // Fetch the next platform highlight (least-recently-used rotation)
  let platformHighlight: PlatformHighlightData | null = null;
  try {
    const h = await getNextHighlight();
    if (h) {
      platformHighlight = {
        title: h.title,
        subtitle: h.subtitle,
        description: h.description,
        imageUrl: h.imageUrl,
        ctaText: h.ctaText,
        ctaUrl: h.ctaUrl,
      };
      // Mark as used only for production sends (not test)
      if (!testEmail) await markHighlightUsed(h.id);
    }
  } catch (e) {
    console.warn("[NewsletterSender] Could not load platform highlight:", e);
  }

  // Mark campaign as sending
  if (!testEmail) {
    await db
      .update(newsletterCampaigns)
      .set({ status: "sending", recipientCount: recipients.length })
      .where(eq(newsletterCampaigns.id, campaignId));
  }

  // Send to each recipient
  for (const recipient of recipients) {
    const unsubscribeUrl = `${SITE_URL}/unsubscribe?token=${recipient.unsubscribeToken}`;

    // Check if already sent (skip duplicates in production)
    if (!testEmail && recipient.id > 0) {
      const alreadySent = await db
        .select({ id: newsletterSendLog.id })
        .from(newsletterSendLog)
        .where(
          and(
            eq(newsletterSendLog.campaignId, campaignId),
            eq(newsletterSendLog.subscriberId, recipient.id)
          )
        )
        .limit(1);

      if (alreadySent.length > 0) {
        skipped++;
        continue;
      }
    }

    // Generate a unique tracking token per recipient (production only)
    const token = !testEmail && recipient.id > 0 ? generateTrackingToken() : undefined;
    const pixelUrl = token ? trackingPixelUrl(token) : undefined;

    // Generate personalised HTML with tracking pixel and platform highlight
    const html = generateNewsletterHtml(
      metrics,
      campaign.subject,
      unsubscribeUrl,
      SITE_URL,
      pixelUrl,
      platformHighlight
    );

    const result = await sendNewsletterEmail(recipient.email, campaign.subject, html);

    if (result.success) {
      sent++;
      if (!testEmail && recipient.id > 0) {
        await db.insert(newsletterSendLog).values({
          campaignId,
          subscriberId: recipient.id,
          email: recipient.email,
          status: "sent",
          trackingToken: token,
        });
      }
    } else {
      failed++;
      errors.push(`${recipient.email}: ${result.error}`);
      if (!testEmail && recipient.id > 0) {
        await db.insert(newsletterSendLog).values({
          campaignId,
          subscriberId: recipient.id,
          email: recipient.email,
          status: "failed",
          errorMessage: result.error,
          trackingToken: token,
        });
      }
    }

    // Small delay between sends to avoid rate limits
    await new Promise((r) => setTimeout(r, 200));
  }

  // Update campaign status
  if (!testEmail) {
    await db
      .update(newsletterCampaigns)
      .set({
        status: failed === recipients.length ? "failed" : "sent",
        sentCount: sent,
        failedCount: failed,
        sentAt: new Date(),
        // Store preview HTML (no tracking pixel) for admin preview
        htmlContent: generateNewsletterHtml(
          metrics as PerformanceMetrics | null,
          campaign.subject,
          `${SITE_URL}/unsubscribe?token=preview`,
          SITE_URL
        ),
      })
      .where(eq(newsletterCampaigns.id, campaignId));
  }

  console.log(
    `[NewsletterSender] Campaign ${campaignId}: sent=${sent}, failed=${failed}, skipped=${skipped}`
  );

  return { sent, failed, skipped, errors };
}

// ─── Render Preview HTML ───────────────────────────────────────────────────────

export async function renderCampaignPreview(campaignId: number): Promise<string | null> {
  const db = await getDb();
  if (!db) return null;

  const [campaign] = await db
    .select()
    .from(newsletterCampaigns)
    .where(eq(newsletterCampaigns.id, campaignId))
    .limit(1);

  if (!campaign) return null;

  const metrics = (campaign.parsedData ?? null) as unknown as PerformanceMetrics | null;
  return generateNewsletterHtml(
    metrics,
    campaign.subject,
    `${SITE_URL}/unsubscribe?token=preview`,
    SITE_URL
    // No tracking pixel in preview
  );
}
