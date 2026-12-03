import { z } from "@medusajs/framework/zod"
import { LOT_STATUSES } from "../../../modules/auction/models/lot"

export const AdminGetLotsParams = z.object({
  status: z.enum(LOT_STATUSES).optional().default("won"),
  overdue: z.enum(["true", "false"]).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  offset: z.coerce.number().int().min(0).optional().default(0),
})

export type AdminGetLotsParamsType = z.infer<typeof AdminGetLotsParams>

export const AdminCancelReason = z
  .object({ reason: z.unknown().optional() })
  .transform((body) => ({
    reason: typeof body.reason === "string" ? body.reason.trim() : "",
  }))
  .refine((body) => body.reason.length > 0, {
    message: "Alasan pembatalan wajib diisi.",
    path: ["reason"],
  })

export type AdminCancelReasonType = z.infer<typeof AdminCancelReason>

export const AdminRejectPaymentProofReason = z
  .object({ reason: z.unknown().optional() })
  .transform((body) => ({
    reason: typeof body.reason === "string" ? body.reason.trim() : "",
  }))
  .refine((body) => body.reason.length > 0, {
    message: "Alasan penolakan wajib diisi.",
    path: ["reason"],
  })

export type AdminRejectPaymentProofReasonType = z.infer<
  typeof AdminRejectPaymentProofReason
>
