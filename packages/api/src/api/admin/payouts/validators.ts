import { z } from "@medusajs/framework/zod"
import { LOT_PAYOUT_STATUSES } from "../../../modules/payout/models/lot-payout"

export const AdminGetPayoutsParams = z.object({
  status: z.enum(LOT_PAYOUT_STATUSES).optional().default("due"),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  offset: z.coerce.number().int().min(0).optional().default(0),
})

export type AdminGetPayoutsParamsType = z.infer<typeof AdminGetPayoutsParams>

export const AdminPayPayout = z.object({
  bank_fee: z.number().int().min(0),
  transfer_reference: z.string().trim().max(200).optional(),
  note: z.string().trim().max(500).optional(),
})

export type AdminPayPayoutType = z.infer<typeof AdminPayPayout>

export const AdminRefundPayout = z.object({
  transfer_reference: z.string().trim().min(1).max(200),
  note: z.string().trim().max(500).optional(),
})

export type AdminRefundPayoutType = z.infer<typeof AdminRefundPayout>
