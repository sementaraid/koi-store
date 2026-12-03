import { z } from "@medusajs/framework/zod"
import { LOT_REPORT_STATUSES } from "../../../modules/moderation/models/lot-report"

export const AdminGetReportsParams = z.object({
  status: z.enum(LOT_REPORT_STATUSES).optional().default("open"),
  winner_id: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  offset: z.coerce.number().int().min(0).optional().default(0),
})

export type AdminGetReportsParamsType = z.infer<typeof AdminGetReportsParams>
