import { z } from "@medusajs/framework/zod"

export const AdminGetLiveAuctionsParams = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  offset: z.coerce.number().int().min(0).optional().default(0),
})

export type AdminGetLiveAuctionsParamsType = z.infer<
  typeof AdminGetLiveAuctionsParams
>
