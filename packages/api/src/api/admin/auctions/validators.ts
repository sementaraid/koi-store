import { z } from "@medusajs/framework/zod"

export const AdminGetAuctionsParams = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  offset: z.coerce.number().int().min(0).optional().default(0),
})

export type AdminGetAuctionsParamsType = z.infer<typeof AdminGetAuctionsParams>

const fee = z.number().int().min(0).max(2_147_483_647)

export const AdminApproveAuction = z
  .object({
    listing_fee: fee.optional(),
    join_fee: fee.optional(),
    reason: z.string().trim().min(1).optional(),
  })
  .strict()
  .refine(
    (body) =>
      (body.listing_fee === undefined && body.join_fee === undefined) ===
      (body.reason === undefined),
    { message: "A fee override needs a written reason, and a reason needs a fee override" }
  )

export type AdminApproveAuctionType = z.infer<typeof AdminApproveAuction>

export const AdminRejectAuction = z
  .object({ reason: z.string().trim().min(1) })
  .strict()

export type AdminRejectAuctionType = z.infer<typeof AdminRejectAuction>
