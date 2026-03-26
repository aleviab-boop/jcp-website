import { router, protectedProcedure, adminProcedure } from "../_core/trpc";
import { z } from "zod";
import {
  initiateWorkflow,
  advanceWorkflow,
  publishApprovedChange,
  bulkApprove,
  bulkReject,
  addComment,
  getComments,
  getWorkflowDetail,
  listWorkflows,
  getAuditTrailForChange,
  getWorkflowStats,
} from "../services/approvalWorkflow";

export const approvalRouter = router({
  /**
   * Get workflow statistics for the dashboard
   */
  stats: protectedProcedure.query(async () => {
    return getWorkflowStats();
  }),

  /**
   * List workflows with optional filters
   */
  list: protectedProcedure
    .input(
      z.object({
        status: z
          .enum(["pending", "in_review", "approved", "rejected", "escalated", "auto_approved"])
          .optional(),
        stage: z.enum(["quality_check", "content_review", "final_approval"]).optional(),
        limit: z.number().min(1).max(100).default(50),
        offset: z.number().min(0).default(0),
      })
    )
    .query(async ({ input }) => {
      return listWorkflows(input);
    }),

  /**
   * Get detailed workflow information including change, page, audit trail, and comments
   */
  detail: protectedProcedure
    .input(z.object({ workflowId: z.number() }))
    .query(async ({ input }) => {
      return getWorkflowDetail(input.workflowId);
    }),

  /**
   * Initiate an approval workflow for a detected change
   */
  initiate: adminProcedure
    .input(z.object({ changeId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      return initiateWorkflow(input.changeId, ctx.user.id);
    }),

  /**
   * Advance a workflow (approve, reject, or escalate)
   */
  advance: adminProcedure
    .input(
      z.object({
        workflowId: z.number(),
        action: z.enum(["approve", "reject", "escalate"]),
        notes: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return advanceWorkflow(input.workflowId, input.action, ctx.user.id, input.notes);
    }),

  /**
   * Publish an approved change to the live content
   */
  publish: adminProcedure
    .input(z.object({ workflowId: z.number() }))
    .mutation(async ({ input, ctx }) => {
      return publishApprovedChange(input.workflowId, ctx.user.id);
    }),

  /**
   * Bulk approve multiple workflows
   */
  bulkApprove: adminProcedure
    .input(
      z.object({
        workflowIds: z.array(z.number()).min(1).max(50),
        notes: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return bulkApprove(input.workflowIds, ctx.user.id, input.notes);
    }),

  /**
   * Bulk reject multiple workflows
   */
  bulkReject: adminProcedure
    .input(
      z.object({
        workflowIds: z.array(z.number()).min(1).max(50),
        notes: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return bulkReject(input.workflowIds, ctx.user.id, input.notes);
    }),

  /**
   * Add a comment to a workflow
   */
  addComment: protectedProcedure
    .input(
      z.object({
        workflowId: z.number(),
        content: z.string().min(1).max(5000),
        parentId: z.number().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const commentId = await addComment(
        input.workflowId,
        ctx.user.id,
        input.content,
        input.parentId
      );
      return { commentId };
    }),

  /**
   * Get comments for a workflow
   */
  comments: protectedProcedure
    .input(z.object({ workflowId: z.number() }))
    .query(async ({ input }) => {
      return getComments(input.workflowId);
    }),

  /**
   * Get audit trail for a specific change
   */
  auditTrail: protectedProcedure
    .input(z.object({ changeId: z.number() }))
    .query(async ({ input }) => {
      return getAuditTrailForChange(input.changeId);
    }),
});
