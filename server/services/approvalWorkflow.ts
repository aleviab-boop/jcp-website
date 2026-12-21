import { getDb } from "../db";
import {
  approvalWorkflows,
  auditTrail,
  approvalComments,
  detectedChanges,
  contentPages,
  users,
} from "../../drizzle/schema";
import { eq, desc, and, sql, inArray } from "drizzle-orm";
import { invokeLLM } from "../_core/llm";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface ValidationResult {
  rule: string;
  passed: boolean;
  message: string;
  severity: "error" | "warning" | "info";
}

export interface QualityReport {
  score: number;
  validationResults: ValidationResult[];
  aiSummary: string;
  recommendation: "approve" | "review" | "reject";
}

export type WorkflowStage = "quality_check" | "content_review" | "final_approval";
export type WorkflowStatus = "pending" | "in_review" | "approved" | "rejected" | "escalated" | "auto_approved";

const STAGE_ORDER: WorkflowStage[] = ["quality_check", "content_review", "final_approval"];
const AUTO_APPROVE_THRESHOLD = 85;

// ─── Workflow Lifecycle ──────────────────────────────────────────────────────

/**
 * Initiate an approval workflow for a detected change.
 * Creates the workflow record, runs automated quality checks, and logs the audit entry.
 */
export async function initiateWorkflow(
  changeId: number,
  initiatedBy?: number
): Promise<{ workflowId: number; qualityReport: QualityReport }> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Fetch the change
  const change = await db
    .select()
    .from(detectedChanges)
    .where(eq(detectedChanges.id, changeId))
    .limit(1);

  if (change.length === 0) throw new Error(`Change #${changeId} not found`);

  // Run automated quality checks
  const qualityReport = await runQualityChecks(
    change[0].oldContent || "",
    change[0].newContent || "",
    String(change[0].changeType)
  );

  // Determine initial stage based on quality score
  const initialStage: WorkflowStage =
    qualityReport.score >= AUTO_APPROVE_THRESHOLD ? "final_approval" : "quality_check";
  const initialStatus: WorkflowStatus =
    qualityReport.score >= AUTO_APPROVE_THRESHOLD ? "auto_approved" : "pending";

  // Create workflow record
  const result = await db.insert(approvalWorkflows).values({
    changeId,
    stage: initialStage,
    status: initialStatus,
    qualityScore: qualityReport.score,
    reviewNotes: null,
    aiSummary: qualityReport.aiSummary,
    validationResults: qualityReport.validationResults,
    startedAt: new Date(),
    completedAt: initialStatus === "auto_approved" ? new Date() : null,
  }).returning({ id: approvalWorkflows.id });

  const workflowId = Number(result[0].id);

  // Log audit entry
  await db.insert(auditTrail).values({
    workflowId,
    changeId,
    action: initialStatus === "auto_approved" ? "auto_approved" : "submitted",
    performedBy: initiatedBy || null,
    previousStage: null,
    newStage: initialStage,
    previousStatus: null,
    newStatus: initialStatus,
    notes:
      initialStatus === "auto_approved"
        ? `Auto-approved with quality score ${qualityReport.score}/100`
        : `Workflow initiated. Quality score: ${qualityReport.score}/100`,
    metadata: { qualityScore: qualityReport.score, recommendation: qualityReport.recommendation },
  });

  // If auto-approved, also publish the change
  if (initialStatus === "auto_approved") {
    await db
      .update(detectedChanges)
      .set({ status: "approved", reviewedAt: new Date(), reviewedBy: initiatedBy || null })
      .where(eq(detectedChanges.id, changeId));
  }

  return { workflowId, qualityReport };
}

/**
 * Advance a workflow to the next stage or complete it.
 */
export async function advanceWorkflow(
  workflowId: number,
  action: "approve" | "reject" | "escalate",
  userId: number,
  notes?: string
): Promise<{ success: boolean; newStage?: string; newStatus?: string }> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const workflow = await db
    .select()
    .from(approvalWorkflows)
    .where(eq(approvalWorkflows.id, workflowId))
    .limit(1);

  if (workflow.length === 0) throw new Error(`Workflow #${workflowId} not found`);

  const current = workflow[0];
  const currentStageIndex = STAGE_ORDER.indexOf(current.stage as WorkflowStage);

  let newStage: WorkflowStage = current.stage as WorkflowStage;
  let newStatus: WorkflowStatus;

  if (action === "reject") {
    newStatus = "rejected";
  } else if (action === "escalate") {
    newStatus = "escalated";
  } else {
    // approve → advance to next stage or complete
    const nextIndex = currentStageIndex + 1;
    if (nextIndex < STAGE_ORDER.length) {
      newStage = STAGE_ORDER[nextIndex];
      newStatus = "pending";
    } else {
      newStatus = "approved";
    }
  }

  // Update workflow
  await db
    .update(approvalWorkflows)
    .set({
      stage: newStage,
      status: newStatus,
      reviewNotes: notes || current.reviewNotes,
      completedAt: newStatus === "approved" || newStatus === "rejected" ? new Date() : null,
    })
    .where(eq(approvalWorkflows.id, workflowId));

  // Map action to audit action
  const auditAction =
    action === "approve" && newStatus === "approved"
      ? "approved"
      : action === "approve"
        ? "reviewed"
        : action === "reject"
          ? "rejected"
          : "escalated";

  // Log audit entry
  await db.insert(auditTrail).values({
    workflowId,
    changeId: current.changeId,
    action: auditAction as any,
    performedBy: userId,
    previousStage: current.stage,
    newStage,
    previousStatus: current.status,
    newStatus,
    notes: notes || null,
  });

  // If fully approved, update the detected change status
  if (newStatus === "approved") {
    await db
      .update(detectedChanges)
      .set({ status: "approved", reviewedBy: userId, reviewedAt: new Date() })
      .where(eq(detectedChanges.id, current.changeId));
  } else if (newStatus === "rejected") {
    await db
      .update(detectedChanges)
      .set({ status: "rejected", reviewedBy: userId, reviewedAt: new Date() })
      .where(eq(detectedChanges.id, current.changeId));
  }

  return { success: true, newStage, newStatus };
}

/**
 * Publish an approved change: copy newContent into the content page and create a version record.
 */
export async function publishApprovedChange(
  workflowId: number,
  userId: number
): Promise<{ success: boolean }> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const workflow = await db
    .select()
    .from(approvalWorkflows)
    .where(eq(approvalWorkflows.id, workflowId))
    .limit(1);

  if (workflow.length === 0) throw new Error(`Workflow #${workflowId} not found`);
  if (workflow[0].status !== "approved" && workflow[0].status !== "auto_approved") {
    throw new Error("Only approved workflows can be published");
  }

  const change = await db
    .select()
    .from(detectedChanges)
    .where(eq(detectedChanges.id, workflow[0].changeId))
    .limit(1);

  if (change.length === 0) throw new Error("Associated change not found");

  // Update the content page
  await db
    .update(contentPages)
    .set({
      content: change[0].newContent,
      publishedAt: new Date(),
    })
    .where(eq(contentPages.id, change[0].pageId));

  // Mark change as published
  await db
    .update(detectedChanges)
    .set({ status: "published", publishedAt: new Date() })
    .where(eq(detectedChanges.id, change[0].pageId));

  // Log audit
  await db.insert(auditTrail).values({
    workflowId,
    changeId: workflow[0].changeId,
    action: "published",
    performedBy: userId,
    previousStage: workflow[0].stage,
    newStage: workflow[0].stage,
    previousStatus: workflow[0].status,
    newStatus: "approved",
    notes: `Published via approval workflow #${workflowId}`,
  });

  return { success: true };
}

// ─── Bulk Operations ─────────────────────────────────────────────────────────

/**
 * Bulk approve multiple workflows at once.
 */
export async function bulkApprove(
  workflowIds: number[],
  userId: number,
  notes?: string
): Promise<{ succeeded: number; failed: number; errors: string[] }> {
  let succeeded = 0;
  let failed = 0;
  const errors: string[] = [];

  for (const id of workflowIds) {
    try {
      await advanceWorkflow(id, "approve", userId, notes);
      succeeded++;
    } catch (err) {
      failed++;
      errors.push(`Workflow #${id}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  return { succeeded, failed, errors };
}

/**
 * Bulk reject multiple workflows at once.
 */
export async function bulkReject(
  workflowIds: number[],
  userId: number,
  notes?: string
): Promise<{ succeeded: number; failed: number; errors: string[] }> {
  let succeeded = 0;
  let failed = 0;
  const errors: string[] = [];

  for (const id of workflowIds) {
    try {
      await advanceWorkflow(id, "reject", userId, notes);
      succeeded++;
    } catch (err) {
      failed++;
      errors.push(`Workflow #${id}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  return { succeeded, failed, errors };
}

// ─── Comments ────────────────────────────────────────────────────────────────

/**
 * Add a comment to a workflow.
 */
export async function addComment(
  workflowId: number,
  authorId: number,
  content: string,
  parentId?: number
): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const workflow = await db
    .select()
    .from(approvalWorkflows)
    .where(eq(approvalWorkflows.id, workflowId))
    .limit(1);

  if (workflow.length === 0) throw new Error(`Workflow #${workflowId} not found`);

  const result = await db.insert(approvalComments).values({
    workflowId,
    authorId,
    content,
    parentId: parentId || null,
  }).returning({ id: approvalComments.id });

  // Log audit
  await db.insert(auditTrail).values({
    workflowId,
    changeId: workflow[0].changeId,
    action: "comment_added",
    performedBy: authorId,
    previousStage: workflow[0].stage,
    newStage: workflow[0].stage,
    previousStatus: workflow[0].status,
    newStatus: workflow[0].status,
    notes: content.substring(0, 200),
  });

  return Number(result[0].id);
}

/**
 * Get comments for a workflow.
 */
export async function getComments(workflowId: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select({
      id: approvalComments.id,
      content: approvalComments.content,
      parentId: approvalComments.parentId,
      createdAt: approvalComments.createdAt,
      authorId: approvalComments.authorId,
      authorName: users.name,
    })
    .from(approvalComments)
    .leftJoin(users, eq(approvalComments.authorId, users.id))
    .where(eq(approvalComments.workflowId, workflowId))
    .orderBy(approvalComments.createdAt);
}

// ─── Queries ─────────────────────────────────────────────────────────────────

/**
 * Get a workflow with its full context (change, page, audit trail).
 */
export async function getWorkflowDetail(workflowId: number) {
  const db = await getDb();
  if (!db) return null;

  const workflow = await db
    .select()
    .from(approvalWorkflows)
    .where(eq(approvalWorkflows.id, workflowId))
    .limit(1);

  if (workflow.length === 0) return null;

  const change = await db
    .select()
    .from(detectedChanges)
    .where(eq(detectedChanges.id, workflow[0].changeId))
    .limit(1);

  const page = change.length > 0
    ? await db
        .select()
        .from(contentPages)
        .where(eq(contentPages.id, change[0].pageId))
        .limit(1)
    : [];

  const trail = await db
    .select({
      id: auditTrail.id,
      action: auditTrail.action,
      previousStage: auditTrail.previousStage,
      newStage: auditTrail.newStage,
      previousStatus: auditTrail.previousStatus,
      newStatus: auditTrail.newStatus,
      notes: auditTrail.notes,
      createdAt: auditTrail.createdAt,
      performedBy: auditTrail.performedBy,
      performerName: users.name,
    })
    .from(auditTrail)
    .leftJoin(users, eq(auditTrail.performedBy, users.id))
    .where(eq(auditTrail.workflowId, workflowId))
    .orderBy(desc(auditTrail.createdAt));

  const comments = await getComments(workflowId);

  return {
    workflow: workflow[0],
    change: change[0] || null,
    page: page[0] || null,
    auditTrail: trail,
    comments,
  };
}

/**
 * List workflows with filters.
 */
export async function listWorkflows(filters: {
  status?: string;
  stage?: string;
  limit?: number;
  offset?: number;
}) {
  const db = await getDb();
  if (!db) return { items: [], total: 0 };

  const conditions = [];
  if (filters.status) {
    conditions.push(eq(approvalWorkflows.status, filters.status as any));
  }
  if (filters.stage) {
    conditions.push(eq(approvalWorkflows.stage, filters.stage as any));
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  const items = await db
    .select({
      id: approvalWorkflows.id,
      changeId: approvalWorkflows.changeId,
      stage: approvalWorkflows.stage,
      status: approvalWorkflows.status,
      qualityScore: approvalWorkflows.qualityScore,
      aiSummary: approvalWorkflows.aiSummary,
      startedAt: approvalWorkflows.startedAt,
      completedAt: approvalWorkflows.completedAt,
      createdAt: approvalWorkflows.createdAt,
      changeType: detectedChanges.changeType,
      changePercentage: detectedChanges.changePercentage,
      pageTitle: contentPages.title,
      pageSlug: contentPages.slug,
    })
    .from(approvalWorkflows)
    .leftJoin(detectedChanges, eq(approvalWorkflows.changeId, detectedChanges.id))
    .leftJoin(contentPages, eq(detectedChanges.pageId, contentPages.id))
    .where(whereClause)
    .orderBy(desc(approvalWorkflows.createdAt))
    .limit(filters.limit || 50)
    .offset(filters.offset || 0);

  const countResult = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(approvalWorkflows)
    .where(whereClause);

  return { items, total: countResult[0]?.count ?? 0 };
}

/**
 * Get audit trail for a specific change (across all workflows).
 */
export async function getAuditTrailForChange(changeId: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select({
      id: auditTrail.id,
      workflowId: auditTrail.workflowId,
      action: auditTrail.action,
      previousStage: auditTrail.previousStage,
      newStage: auditTrail.newStage,
      previousStatus: auditTrail.previousStatus,
      newStatus: auditTrail.newStatus,
      notes: auditTrail.notes,
      metadata: auditTrail.metadata,
      createdAt: auditTrail.createdAt,
      performedBy: auditTrail.performedBy,
      performerName: users.name,
    })
    .from(auditTrail)
    .leftJoin(users, eq(auditTrail.performedBy, users.id))
    .where(eq(auditTrail.changeId, changeId))
    .orderBy(desc(auditTrail.createdAt));
}

/**
 * Get workflow statistics for the dashboard.
 */
export async function getWorkflowStats() {
  const db = await getDb();
  if (!db) {
    return {
      total: 0,
      pending: 0,
      inReview: 0,
      approved: 0,
      rejected: 0,
      escalated: 0,
      autoApproved: 0,
      avgQualityScore: 0,
    };
  }

  const all = await db.select().from(approvalWorkflows);

  const stats = {
    total: all.length,
    pending: all.filter((w) => w.status === "pending").length,
    inReview: all.filter((w) => w.status === "in_review").length,
    approved: all.filter((w) => w.status === "approved").length,
    rejected: all.filter((w) => w.status === "rejected").length,
    escalated: all.filter((w) => w.status === "escalated").length,
    autoApproved: all.filter((w) => w.status === "auto_approved").length,
    avgQualityScore:
      all.length > 0
        ? Math.round(all.reduce((sum, w) => sum + (w.qualityScore || 0), 0) / all.length)
        : 0,
  };

  return stats;
}

// ─── Quality Checks ──────────────────────────────────────────────────────────

/**
 * Run automated quality checks on content.
 */
async function runQualityChecks(
  oldContent: string,
  newContent: string,
  changeType: string
): Promise<QualityReport> {
  const validationResults: ValidationResult[] = [];
  let score = 100;

  // Rule 1: Content length check
  if (newContent.length < 50) {
    validationResults.push({
      rule: "minimum_content_length",
      passed: false,
      message: "New content is too short (less than 50 characters)",
      severity: "error",
    });
    score -= 30;
  } else {
    validationResults.push({
      rule: "minimum_content_length",
      passed: true,
      message: "Content meets minimum length requirement",
      severity: "info",
    });
  }

  // Rule 2: No empty content
  if (newContent.trim().length === 0) {
    validationResults.push({
      rule: "non_empty_content",
      passed: false,
      message: "New content is empty",
      severity: "error",
    });
    score -= 50;
  } else {
    validationResults.push({
      rule: "non_empty_content",
      passed: true,
      message: "Content is non-empty",
      severity: "info",
    });
  }

  // Rule 3: Check for potential PII (emails, phone numbers)
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g;
  const emails = newContent.match(emailRegex) || [];
  const phones = newContent.match(phoneRegex) || [];

  if (emails.length > 0 || phones.length > 0) {
    validationResults.push({
      rule: "pii_detection",
      passed: false,
      message: `Potential PII detected: ${emails.length} email(s), ${phones.length} phone number(s)`,
      severity: "warning",
    });
    score -= 10;
  } else {
    validationResults.push({
      rule: "pii_detection",
      passed: true,
      message: "No PII detected",
      severity: "info",
    });
  }

  // Rule 4: Check for broken HTML tags
  const openTags = (newContent.match(/<[a-z][^/]*?>/gi) || []).length;
  const closeTags = (newContent.match(/<\/[a-z][^>]*?>/gi) || []).length;
  if (Math.abs(openTags - closeTags) > 5) {
    validationResults.push({
      rule: "html_integrity",
      passed: false,
      message: `Unbalanced HTML tags detected (${openTags} open, ${closeTags} close)`,
      severity: "warning",
    });
    score -= 10;
  } else {
    validationResults.push({
      rule: "html_integrity",
      passed: true,
      message: "HTML structure appears balanced",
      severity: "info",
    });
  }

  // Rule 5: Check for broken URLs
  const urlRegex = /https?:\/\/[^\s<>"]+/g;
  const urls = newContent.match(urlRegex) || [];
  const brokenUrlPatterns = urls.filter(
    (u) => u.includes("undefined") || u.includes("null") || u.endsWith(".")
  );
  if (brokenUrlPatterns.length > 0) {
    validationResults.push({
      rule: "url_integrity",
      passed: false,
      message: `${brokenUrlPatterns.length} potentially broken URL(s) detected`,
      severity: "warning",
    });
    score -= 5;
  } else {
    validationResults.push({
      rule: "url_integrity",
      passed: true,
      message: "All URLs appear valid",
      severity: "info",
    });
  }

  // Rule 6: Excessive change check (>80% different might be suspicious)
  if (oldContent && oldContent.length > 0) {
    const lengthRatio = newContent.length / oldContent.length;
    if (lengthRatio < 0.2 || lengthRatio > 5) {
      validationResults.push({
        rule: "change_magnitude",
        passed: false,
        message: `Content size changed dramatically (ratio: ${lengthRatio.toFixed(2)}x)`,
        severity: "warning",
      });
      score -= 15;
    } else {
      validationResults.push({
        rule: "change_magnitude",
        passed: true,
        message: "Content size change is within normal range",
        severity: "info",
      });
    }
  }

  // Rule 7: Profanity / spam check (basic)
  const spamPatterns = /\b(buy now|click here|free money|act now|limited time)\b/gi;
  const spamMatches = newContent.match(spamPatterns) || [];
  if (spamMatches.length > 3) {
    validationResults.push({
      rule: "spam_detection",
      passed: false,
      message: `Potential spam content detected (${spamMatches.length} patterns)`,
      severity: "warning",
    });
    score -= 10;
  } else {
    validationResults.push({
      rule: "spam_detection",
      passed: true,
      message: "No spam patterns detected",
      severity: "info",
    });
  }

  // Clamp score
  score = Math.max(0, Math.min(100, score));

  // Generate AI summary
  let aiSummary = "";
  try {
    const resp = await invokeLLM({
      messages: [
        {
          role: "system",
          content:
            "You are a content quality reviewer. Provide a brief 2-3 sentence summary of the content change, noting any quality concerns. Be concise.",
        },
        {
          role: "user",
          content: `Change type: ${changeType}\n\nOld content (first 500 chars):\n${oldContent.substring(0, 500)}\n\nNew content (first 500 chars):\n${newContent.substring(0, 500)}`,
        },
      ],
    });
    const msg = resp?.choices?.[0]?.message?.content;
    aiSummary = typeof msg === "string" ? msg : "AI summary unavailable.";
  } catch {
    aiSummary = "AI summary generation failed.";
  }

  // Determine recommendation
  const recommendation: "approve" | "review" | "reject" =
    score >= AUTO_APPROVE_THRESHOLD
      ? "approve"
      : score >= 50
        ? "review"
        : "reject";

  return { score, validationResults, aiSummary, recommendation };
}
