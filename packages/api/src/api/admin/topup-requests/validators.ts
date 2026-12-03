import { z } from "@medusajs/framework/zod"
import { TOPUP_REQUEST_STATUSES } from "../../../modules/wallet/models/topup-request"

export const AdminGetTopupRequestsParams = z.object({
  status: z.enum(TOPUP_REQUEST_STATUSES).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  offset: z.coerce.number().int().min(0).optional().default(0),
})

export type AdminGetTopupRequestsParamsType = z.infer<
  typeof AdminGetTopupRequestsParams
>

export const AdminApproveTopupRequest = z.object({
  bank_reference: z.string().trim().min(1),
})

export type AdminApproveTopupRequestType = z.infer<
  typeof AdminApproveTopupRequest
>

export const AdminRejectTopupRequest = z.object({
  reason: z.string().trim().min(1),
})

export type AdminRejectTopupRequestType = z.infer<
  typeof AdminRejectTopupRequest
>
