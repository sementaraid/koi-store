import { z } from "@medusajs/framework/zod"
import { CLAIM_STATUSES } from "../../../modules/moderation/models/claim"

export const AdminGetClaimsParams = z.object({
  status: z.enum(CLAIM_STATUSES).optional().default("open"),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  offset: z.coerce.number().int().min(0).optional().default(0),
})

export type AdminGetClaimsParamsType = z.infer<typeof AdminGetClaimsParams>

export const AdminDecideClaimBody = z
  .object({ reason: z.unknown().optional() })
  .transform((body) => ({
    reason: typeof body.reason === "string" ? body.reason.trim() : "",
  }))
  .refine((body) => body.reason.length > 0, {
    message: "Alasan wajib diisi.",
    path: ["reason"],
  })

export type AdminDecideClaimBodyType = z.infer<typeof AdminDecideClaimBody>
